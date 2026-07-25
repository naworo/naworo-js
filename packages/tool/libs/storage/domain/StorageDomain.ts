
export interface StorageDomain {

    /**
     * 存储的值
     */
    value: any;

    /**
     * 存储的类型
     */
    type: string;

    /**
     * 存储的时间戳
     */
    timeOfStore: number;

    /**
     * 过期时间
     */
    timeOfExpire?: number | null;

    /**
     * 是否会过期
     */
    expired: boolean;

}