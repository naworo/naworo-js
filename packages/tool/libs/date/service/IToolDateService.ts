export interface IToolDateService {
    /**
     * 转换为常用时间格式。
     */
    toCommonFormat(time: string | number | Date): string;

    /**
     * 格式化时间。
     */
    format(
        time: string | number | Date,
        formatStr: string
    ): string;

    /**
     * 解析时间字符串为时间戳。
     */
    parse(
        timeStr: string,
        formatStr: string
    ): number;

    /**
     * 转换为可读时间文本。
     */
    toReadable(dateTime: string | number | Date): string;

    /**
     * 根据生日计算年龄。
     */
    getAge(
        gmtBirthday: string | number | Date,
        assumingNow?: string | number | Date
    ): number;
}
