export interface ResponseDataDomain<T>{
    /**
     * 状态码字段
     */
    stateCode: string;

    success: boolean;

    /**
     * 状态为“成功”时的字段
     */
    msg: string;

    /**
     * 状态为“失败”时的字段
     */
    errMsg: string;

    /**
     * 主体数据字段
     */
    data?: T | null;
}