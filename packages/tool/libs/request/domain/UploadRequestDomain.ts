/**
 * 上传请求参数领域模型
 */
export interface UploadRequestDomain {

    /**
     * 是否不使用配置路径
     */
    useCustomAddress?: boolean;

    /**
     * 请求地址
     */
    url?: string;

    /**
     * 上传文件
     *
     * uni-app App/小程序传文件路径字符串；
     * 浏览器/H5 传 File 或 Blob。
     */
    file: string | Blob;

    /**
     * 文件字段名
     */
    name?: string;

    /**
     * 附加表单数据
     */
    formData?: Record<string, unknown>;

    /**
     * 请求头
     */
    headers?: Record<string, string>;
}
