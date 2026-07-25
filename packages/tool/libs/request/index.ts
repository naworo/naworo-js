import requestConfig from "./config/requestConfig";
import type { RequestSendDomain } from "./domain/RequestSendDomain";
import type { RequestConfigDomain } from "./domain/RequestConfigDomain";
import type { ResponseDataDomain } from "./domain/ResponseDataDomain";
import type { UploadRequestDomain } from "./domain/UploadRequestDomain";
import type { IToolRequestService } from "./service/IToolRequestService";
import { ToolRequestServiceImpl } from "./service/impl/ToolRequestServiceImpl";

class RequestManager implements IToolRequestService {
    config: RequestConfigDomain = requestConfig;

    impl: IToolRequestService = new ToolRequestServiceImpl(this.config);

    setImpl(impl: IToolRequestService): void {
        impl.config = this.config;
        this.impl = impl;
    }

    sendCustom<T>(request: RequestSendDomain): Promise<T> {
        return this.impl.sendCustom(request);
    }

    send<T>(request: RequestSendDomain): Promise<ResponseDataDomain<T>> {
        return this.impl.send(request);
    }

    uploadCustom<T>(request: UploadRequestDomain): Promise<T> {
        return this.impl.uploadCustom(request);
    }

    upload<T>(request: UploadRequestDomain): Promise<ResponseDataDomain<T>> {
        return this.impl.upload(request);
    }

    get<T>(
        url: string,
        params?: Record<string, unknown>,
        headers?: Record<string, string>,
        useCustomRootAddress?: boolean
    ): Promise<ResponseDataDomain<T>> {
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
    ): Promise<ResponseDataDomain<T>> {
        return this.impl.post(
            url,
            data,
            headers,
            useCustomRootAddress
        );
    }
}

const requestManager: IToolRequestService = new RequestManager();

export default requestManager;
