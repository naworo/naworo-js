import requestConfig from "./config/requestConfig";
import type { RequestSendDomain } from "../../domain/RequestSendDomain";
import type { RequestConfigDomain } from "../../domain/RequestConfigDomain";
import type { ResponseData } from "../../domain/ResponseData";
import type { UploadRequestDomain } from "../../domain/UploadRequestDomain";
import type { IRequestService } from "./service/IRequestService";
import { RequestServiceImpl } from "./service/impl/RequestServiceImpl";

class RequestManager implements IRequestService {
    config: RequestConfigDomain = requestConfig;

    impl: IRequestService = new RequestServiceImpl(this.config);

    setImpl(impl: IRequestService): void {
        impl.config = this.config;
        this.impl = impl;
    }

    sendCustom<T>(request: RequestSendDomain): Promise<T> {
        return this.impl.sendCustom(request);
    }

    send<T>(request: RequestSendDomain): Promise<ResponseData<T>> {
        return this.impl.send(request);
    }

    uploadCustom<T>(request: UploadRequestDomain): Promise<T> {
        return this.impl.uploadCustom(request);
    }

    upload<T>(request: UploadRequestDomain): Promise<ResponseData<T>> {
        return this.impl.upload(request);
    }

    get<T>(
        url: string,
        params?: Record<string, unknown>,
        headers?: Record<string, string>,
        useCustomRootAddress?: boolean
    ): Promise<ResponseData<T>> {
        return this.impl.get(
            url,
            params,
            headers,
            useCustomRootAddress
        );
    }

    post<T>(
        url: string,
        data?: Record<string, unknown>,
        headers?: Record<string, string>,
        useCustomRootAddress?: boolean
    ): Promise<ResponseData<T>> {
        return this.impl.post(
            url,
            data,
            headers,
            useCustomRootAddress
        );
    }
}

const requestManager: IRequestService = new RequestManager();

export default requestManager;
