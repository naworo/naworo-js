/**
 * 请求参数领域模型
 */
export interface RequestSendDomain {

    /**
     * 是否不使用配置路径
     */
    useCustomRootAddress?: boolean;

    /**
     * 请求地址
     */
    url: string;

    /**
     * 请求方法
     */
    method: "GET" | "POST" | "PUT" | "DELETE";

    /**
     * 请求头
     */
    headers?: Record<string, string>;

    /**
     * 请求体
     */
    data?: any;

}