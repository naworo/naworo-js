import type { RequestSendDomain } from "../../../../domain/RequestSendDomain";
import type { RequestConfigDomain } from "../../../../domain/RequestConfigDomain";
import type { ResponseData } from "../../../../domain/ResponseData";
import type { UploadRequestDomain } from "../../../../domain/UploadRequestDomain";
import i18n from "../../../i18n";
import type { IRequestService } from "../IRequestService";

type RequestError = {
    stateCode: string;
    errMsg: string;
    data?: unknown;
};

type UniRequestResult = {
    data: unknown;
    statusCode: number;
    header?: Record<string, unknown>;
    errMsg?: string;
};

type UniRequestApi = {
    request(options: {
        url: string;
        method?: string;
        header?: Record<string, string>;
        data?: unknown;
        success(result: UniRequestResult): void;
        fail(error: {
            errMsg?: string;
            errno?: number | string;
        }): void;
    }): unknown;

    uploadFile?(options: {
        url: string;
        filePath: string;
        name: string;
        header?: Record<string, string>;
        formData?: Record<string, string>;
        success(result: {
            data: string;
            statusCode: number;
            errMsg?: string;
        }): void;
        fail(error: {
            errMsg?: string;
            errno?: number | string;
        }): void;
    }): unknown;
};

export class RequestServiceImpl implements IRequestService {
    config: RequestConfigDomain;

    constructor(config: RequestConfigDomain) {
        this.config = config;
    }

    getUniApi(): UniRequestApi | undefined {
        const globalObject = globalThis as typeof globalThis & {
            uni?: UniRequestApi;
        };

        if (typeof globalObject.uni?.request === "function") {
            return globalObject.uni;
        }

        return undefined;
    }

    isUniApp(): boolean {
        return this.getUniApi() !== undefined;
    }

    async sendCustom<T>(request: RequestSendDomain): Promise<T> {
        const {
            useCustomRootAddress,
            url,
            method,
            headers,
            data
        } = request;

        const fullUrl = useCustomRootAddress
            ? url
            : `${this.config.rootAddress}${url}`;
        let headersOfOut = {
            ...headers
        };

        if (!useCustomRootAddress) {
            headersOfOut = {
                ...this.config.getDefaultHeader(),
                ...headers
            };
        }

        if (this.isUniApp()) {
            return this.sendByUniApp<T>(
                fullUrl,
                method,
                headersOfOut,
                data
            );
        }

        return this.sendByFetch<T>(
            fullUrl,
            method,
            headersOfOut,
            data
        );
    }

    sendByUniApp<T>(
        url: string,
        method?: string,
        headers?: Record<string, string>,
        body?: unknown
    ): Promise<T> {
        const uniApi = this.getUniApi();

        if (!uniApi) {
            return Promise.reject({
                stateCode: "unsupportedEnvironment",
                errMsg: i18n.zhToGlobal("当前环境不支持网络请求")
            } satisfies RequestError);
        }

        return new Promise<T>((resolve, reject) => {
            uniApi.request({
                url,
                method: method?.toUpperCase() || "GET",
                header: headers,
                data: method?.toUpperCase() === "GET"
                    ? undefined
                    : body,
                success: result => {
                    if (
                        result.statusCode < 200 ||
                        result.statusCode >= 300
                    ) {
                        reject({
                            stateCode: this.getHttpStateCode(
                                result.statusCode
                            ),
                            errMsg: this.getHttpErrMsg(
                                result.statusCode
                            ),
                            data: result.data
                        } satisfies RequestError);

                        return;
                    }

                    if (typeof result.data === "string") {
                        try {
                            resolve(JSON.parse(result.data) as T);
                        } catch {
                            resolve(result.data as T);
                        }

                        return;
                    }

                    resolve(result.data as T);
                },
                fail: error => {
                    reject(this.parseUniRequestError(error));
                }
            });
        });
    }

    async sendByFetch<T>(
        url: string,
        method?: string,
        headers?: Record<string, string>,
        body?: unknown
    ): Promise<T> {
        let response: Response;

        try {
            response = await fetch(url, {
                method,
                headers,
                body: method?.toUpperCase() === "GET"
                    ? undefined
                    : JSON.stringify(body)
            });
        } catch (error: unknown) {
            throw this.parseFetchError(error);
        }

        let responseData: unknown;

        try {
            responseData = await response.json();
        } catch {
            throw {
                stateCode: "invalidResponse",
                errMsg: i18n.zhToGlobal("服务器返回的数据格式错误")
            } satisfies RequestError;
        }

        if (!response.ok) {
            throw {
                stateCode: this.getHttpStateCode(response.status),
                errMsg: this.getHttpErrMsg(response.status),
                data: responseData
            } satisfies RequestError;
        }

        return responseData as T;
    }

    async send<T>(
        request: RequestSendDomain
    ): Promise<ResponseData<T>> {
        const responseData: ResponseData<T> = {
            errMsg: "",
            msg: "",
            stateCode: "",
            success: false
        };

        try {
            const response = await this.sendCustom<unknown>(request);

            responseData.success = this.config.isSuccess(response);
            responseData.data = this.config.getData(response) as T;
            responseData.stateCode = this.config.getStateCode(response);

            if (responseData.success) {
                responseData.msg = this.config.getMsg(response);
                return responseData;
            }

            responseData.errMsg = this.config.getErrMsg(response);
            throw responseData;
        } catch (error: unknown) {
            if (this.isResponseData<T>(error)) {
                throw error;
            }

            const requestError = this.parseRequestError(error);
            responseData.success = false;
            responseData.stateCode = requestError.stateCode;
            responseData.errMsg = requestError.errMsg;

            throw responseData;
        }
    }

    async upload<T>(
        request: UploadRequestDomain
    ): Promise<ResponseData<T>> {
        const responseData: ResponseData<T> = {
            errMsg: "",
            msg: "",
            stateCode: "",
            success: false
        };

        try {
            const response = await this.uploadCustom<unknown>(request);

            responseData.success = this.config.isSuccess(response);
            responseData.data = this.config.getData(response) as T;
            responseData.stateCode = this.config.getStateCode(response);

            if (responseData.success) {
                responseData.msg = this.config.getMsg(response);
                return responseData;
            }

            responseData.errMsg = this.config.getErrMsg(response);
            throw responseData;
        } catch (error: unknown) {
            if (this.isResponseData<T>(error)) {
                throw error;
            }

            const requestError = this.parseRequestError(error);
            responseData.success = false;
            responseData.stateCode = requestError.stateCode;
            responseData.errMsg = requestError.errMsg;
            throw responseData;
        }
    }

    async uploadCustom<T>(
        request: UploadRequestDomain
    ): Promise<T> {
        const {
            useCustomAddress,
            url,
            file,
            name,
            formData,
            headers
        } = request;

        const fullUrl = useCustomAddress
            ? url
            : this.config.fileUploadAddress;

        if (!fullUrl) {
            throw {
                stateCode: "invalidUrl",
                errMsg: i18n.zhToGlobal("无效的URL")
            } satisfies RequestError;
        }

        let headersOfOut = {
            ...headers
        };

        if (!useCustomAddress) {
            headersOfOut = {
                ...headers,
                ...this.config.getDefaultHeader()
            };
        }

        const uniApi = this.getUniApi();

        if (
            typeof file === "string" &&
            typeof uniApi?.uploadFile === "function"
        ) {
            return this.uploadByUniApp<T>(
                fullUrl,
                file,
                name || "file",
                formData,
                headersOfOut
            );
        }

        if (typeof file !== "string") {
            return this.uploadByFetch<T>(
                fullUrl,
                file,
                name || "file",
                formData,
                headersOfOut
            );
        }

        throw {
            stateCode: "unsupportedFileType",
            errMsg: i18n.zhToGlobal("当前环境不支持该文件类型")
        } satisfies RequestError;
    }

    uploadByUniApp<T>(
        url: string,
        filePath: string,
        name: string,
        formData?: Record<string, unknown>,
        headers?: Record<string, string>
    ): Promise<T> {
        const uniApi = this.getUniApi();

        if (typeof uniApi?.uploadFile !== "function") {
            return Promise.reject({
                stateCode: "unsupportedEnvironment",
                errMsg: i18n.zhToGlobal("当前环境不支持文件上传")
            } satisfies RequestError);
        }

        const formDataOfString: Record<string, string> = {};
        Object.entries(formData || {}).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formDataOfString[key] = typeof value === "object"
                    ? JSON.stringify(value)
                    : String(value);
            }
        });

        return new Promise<T>((resolve, reject) => {
            uniApi.uploadFile!({
                url,
                filePath,
                name,
                header: headers,
                formData: formDataOfString,
                success: result => {
                    let data: unknown = result.data;

                    try {
                        data = JSON.parse(result.data);
                    } catch {
                        // 非 JSON 响应保持原字符串
                    }

                    if (
                        result.statusCode < 200 ||
                        result.statusCode >= 300
                    ) {
                        reject({
                            stateCode: this.getHttpStateCode(result.statusCode),
                            errMsg: this.getHttpErrMsg(result.statusCode),
                            data
                        } satisfies RequestError);
                        return;
                    }

                    resolve(data as T);
                },
                fail: error => {
                    reject(this.parseUniRequestError(error));
                }
            });
        });
    }

    async uploadByFetch<T>(
        url: string,
        file: Blob,
        name: string,
        formData?: Record<string, unknown>,
        headers?: Record<string, string>
    ): Promise<T> {
        const body = new FormData();
        body.append(name, file);

        Object.entries(formData || {}).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                body.append(
                    key,
                    typeof value === "object"
                        ? JSON.stringify(value)
                        : String(value)
                );
            }
        });

        const headersOfOut = {
            ...headers
        };

        delete headersOfOut["Content-Type"];
        delete headersOfOut["content-type"];

        let response: Response;

        try {
            response = await fetch(url, {
                method: "POST",
                headers: headersOfOut,
                body
            });
        } catch (error: unknown) {
            throw this.parseFetchError(error);
        }

        let responseData: unknown;

        try {
            responseData = await response.json();
        } catch {
            throw {
                stateCode: "invalidResponse",
                errMsg: i18n.zhToGlobal("服务器返回的数据格式错误")
            } satisfies RequestError;
        }

        if (!response.ok) {
            throw {
                stateCode: this.getHttpStateCode(response.status),
                errMsg: this.getHttpErrMsg(response.status),
                data: responseData
            } satisfies RequestError;
        }

        return responseData as T;
    }

    get<T>(
        url: string,
        params?: Record<string, unknown>,
        headers?: Record<string, string>,
        useCustomRootAddress: boolean = false
    ): Promise<ResponseData<T>> {
        const fullUrl = this.appendQueryParams(url, params);

        return this.send<T>({
            url: fullUrl,
            method: "GET",
            headers,
            useCustomRootAddress
        });
    }

    post<T>(
        url: string,
        data?: Record<string, unknown>,
        headers?: Record<string, string>,
        useCustomRootAddress: boolean = false
    ): Promise<ResponseData<T>> {
        return this.send<T>({
            url,
            method: "POST",
            headers: {
                ...headers
            },
            data,
            useCustomRootAddress
        });
    }

    appendQueryParams(
        url: string,
        params?: Record<string, unknown>
    ): string {
        if (!params) {
            return url;
        }

        const queryString = Object.entries(params)
            .filter(([, value]) =>
                value !== undefined &&
                value !== null
            )
            .flatMap(([key, value]) => {
                if (Array.isArray(value)) {
                    return value.map(item =>
                        `${encodeURIComponent(key)}=${encodeURIComponent(
                            String(item)
                        )}`
                    );
                }

                if (typeof value === "object") {
                    return [
                        `${encodeURIComponent(key)}=${encodeURIComponent(
                            JSON.stringify(value)
                        )}`
                    ];
                }

                return [
                    `${encodeURIComponent(key)}=${encodeURIComponent(
                        String(value)
                    )}`
                ];
            })
            .join("&");

        if (!queryString) {
            return url;
        }

        return `${url}${url.includes("?") ? "&" : "?"}${queryString}`;
    }

    parseUniRequestError(error: {
        errMsg?: string;
        errno?: number | string;
    }): RequestError {
        const originalErrMsg = error.errMsg || "";

        if (
            originalErrMsg.includes("timeout") ||
            originalErrMsg.includes("超时")
        ) {
            return {
                stateCode: "requestTimeout",
                errMsg: i18n.zhToGlobal("请求超时")
            };
        }

        if (
            originalErrMsg.includes("abort") ||
            originalErrMsg.includes("cancel")
        ) {
            return {
                stateCode: "requestCanceled",
                errMsg: i18n.zhToGlobal("请求已被取消")
            };
        }

        return {
            stateCode: "networkError",
            errMsg: i18n.zhToGlobal("网络连接失败"),
            data: {
                originalErrMsg,
                errno: error.errno
            }
        };
    }

    parseFetchError(error: unknown): RequestError {
        if (
            error instanceof Error &&
            error.name === "AbortError"
        ) {
            return {
                stateCode: "requestTimeout",
                errMsg: i18n.zhToGlobal("请求超时或已被取消")
            };
        }

        if (error instanceof TypeError) {
            return {
                stateCode: "networkError",
                errMsg: i18n.zhToGlobal("网络连接失败")
            };
        }

        if (error instanceof Error) {
            return {
                stateCode: "requestError",
                errMsg: error.message || i18n.zhToGlobal("网络请求失败")
            };
        }

        return {
            stateCode: "unknownError",
            errMsg: i18n.zhToGlobal("发生未知网络错误")
        };
    }

    parseRequestError(error: unknown): RequestError {
        if (this.isRequestError(error)) {
            return {
                stateCode: error.stateCode || "requestError",
                errMsg: error.errMsg || i18n.zhToGlobal("请求失败"),
                data: error.data
            };
        }

        if (
            error instanceof Error &&
            error.name === "AbortError"
        ) {
            return {
                stateCode: "requestTimeout",
                errMsg: i18n.zhToGlobal("请求超时或已被取消")
            };
        }

        if (error instanceof TypeError) {
            return {
                stateCode: "networkError",
                errMsg: i18n.zhToGlobal("网络连接失败")
            };
        }

        if (error instanceof Error) {
            return {
                stateCode: "requestError",
                errMsg: error.message || i18n.zhToGlobal("请求发生异常")
            };
        }

        if (typeof error === "string") {
            return {
                stateCode: "requestError",
                errMsg: error
            };
        }

        return {
            stateCode: "unknownError",
            errMsg: i18n.zhToGlobal("发生未知请求错误")
        };
    }

    getHttpStateCode(status: number): string {
        switch (status) {
            case 400:
                return "badRequest";
            case 401:
                return "unauthorized";
            case 403:
                return "forbidden";
            case 404:
                return "notFound";
            case 405:
                return "methodNotAllowed";
            case 408:
                return "requestTimeout";
            case 409:
                return "conflict";
            case 413:
                return "payloadTooLarge";
            case 415:
                return "unsupportedMediaType";
            case 422:
                return "unprocessableEntity";
            case 429:
                return "tooManyRequests";
            case 500:
                return "internalServerError";
            case 501:
                return "notImplemented";
            case 502:
                return "badGateway";
            case 503:
                return "serviceUnavailable";
            case 504:
                return "gatewayTimeout";
            default:
                return "httpError";
        }
    }

    getHttpErrMsg(status: number): string {
        switch (status) {
            case 400:
                return i18n.zhToGlobal("请求参数错误");
            case 401:
                return i18n.zhToGlobal("登录状态已失效");
            case 403:
                return i18n.zhToGlobal("没有访问权限");
            case 404:
                return i18n.zhToGlobal("请求地址不存在");
            case 405:
                return i18n.zhToGlobal("请求方法不被允许");
            case 408:
                return i18n.zhToGlobal("请求超时");
            case 409:
                return i18n.zhToGlobal("请求发生冲突");
            case 413:
                return i18n.zhToGlobal("请求数据过大");
            case 415:
                return i18n.zhToGlobal("不支持的请求数据类型");
            case 422:
                return i18n.zhToGlobal("请求数据无法处理");
            case 429:
                return i18n.zhToGlobal("请求过于频繁，请稍后再试");
            case 500:
                return i18n.zhToGlobal("服务器内部错误");
            case 501:
                return i18n.zhToGlobal("服务器暂不支持该功能");
            case 502:
                return i18n.zhToGlobal("网关错误");
            case 503:
                return i18n.zhToGlobal("服务器暂时不可用");
            case 504:
                return i18n.zhToGlobal("网关响应超时");
            default:
                return `${i18n.zhToGlobal("请求失败，HTTP状态码")}：${status}`;
        }
    }

    isRequestError(error: unknown): error is RequestError {
        return (
            typeof error === "object" &&
            error !== null &&
            "stateCode" in error &&
            "errMsg" in error
        );
    }

    isResponseData<T>(
        error: unknown
    ): error is ResponseData<T> {
        return (
            typeof error === "object" &&
            error !== null &&
            "success" in error &&
            "stateCode" in error &&
            "errMsg" in error &&
            "msg" in error &&
            "data" in error
        );
    }
}
