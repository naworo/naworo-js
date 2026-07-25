import type {RequestSendDomain} from "../domain/RequestSendDomain";
import type {ResponseDataDomain} from "../domain/ResponseDataDomain";
import type {UploadRequestDomain} from "../domain/UploadRequestDomain";
import type {RequestConfigDomain} from "../domain/RequestConfigDomain";
import requestConfig from "../config/requestConfig";

export interface IToolRequestService {

    config: RequestConfigDomain;

    /**
     * 发送原始请求
     */
    sendCustom<T>(request: RequestSendDomain): Promise<T>;

    /**
     * 发送请求，完全使用配置
     */
    send<T>(request: RequestSendDomain): Promise<ResponseDataDomain<T>>;

    /**
     * 发送原始文件上传请求
     */
    uploadCustom<T>(request: UploadRequestDomain): Promise<T>;

    /**
     * 上传文件
     */
    upload<T>(request: UploadRequestDomain): Promise<ResponseDataDomain<T>>;

    /**
     * 发送 GET 请求
     *
     * @param url 请求地址
     * @param params 查询参数
     * @param headers 请求头
     * @param useCustomRootAddress 是否使用自定义完整地址
     */
    get<T>(
        url: string,
        params?: Record<string, unknown>,
        headers?: Record<string, string>,
        useCustomRootAddress?: boolean
    ): Promise<ResponseDataDomain<T>>;

    /**
     * 发送 POST 请求
     *
     * @param url 请求地址
     * @param data 请求体
     * @param headers 请求头
     * @param useCustomRootAddress 是否使用自定义完整地址
     */
    post<T>(
        url: string,
        data?: Record<string, unknown>,
        headers?: Record<string, string>,
        useCustomRootAddress?: boolean
    ): Promise<ResponseDataDomain<T>>;


}