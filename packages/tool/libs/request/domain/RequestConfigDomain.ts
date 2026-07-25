/**
 * 请求配置领域模型
 */
export interface RequestConfigDomain{

    /**
     * 根地址，用于配置请求的根地址，如：http://localhost:8889，
     * 注意：不要以“/”结尾，否则会导致请求地址错误
     */
    rootAddress:string;

    /**
     * 根WebSocket地址，用于配置WebSocket请求的根地址，如：ws://localhost:8889，
     */
    websocketAddress:string;

    /**
     * 文件地址，用于配置文件请求的根地址，如：http://localhost:8889/file/，
     * 注意：不要以“/”结尾，否则会导致请求地址错误
     */
    fileAddress:string;

    /**
     * 文件上传地址
     */
    fileUploadAddress:string;

    /**
     * 默认header
     */
    getDefaultHeader():Record<any, any>;

    /**
     * 判断是否成功的方法
     */
    isSuccess(response:any):boolean;

    /**
     * 获取状态码
     */
    getStateCode(response:any):string;

    /**
     * 获取成功时的文本消息
     */
    getMsg(response:any):string;

    /**
     * 获取失败时的文本消息
     */
    getErrMsg(response:any):string;

    /**
     * 获取主要数据
     */
    getData(response:any):any;


}
