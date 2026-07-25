export interface IToolUtilService {
    /**
     * 生成 UUID v7 风格的唯一标识。
     *
     * <p>该方法用于生成兼顾时间有序性与唯一性的字符串 ID，
     * 适合前端本地对象标识、临时记录、事件追踪等场景。
     *
     * @returns 生成后的 UUID 字符串
     */
    generateUUID(): string;

    /**
     * 判断值是否为空。
     *
     * <p>这里的“空”是偏业务语义的判断，而不是单纯的 JavaScript 原生真假值判断。
     * 例如：{@code 0} 不视为空；空字符串、空数组、空对象通常视为空。
     *
     * @param value 待判断的值
     * @returns 若值为空返回 {@code true}，否则返回 {@code false}
     */
    isEmpty(value: any): boolean;

    /**
     * 将像素值转换为 rpx。
     *
     * <p>通常用于 uni-app 或响应式布局场景，
     * 会根据当前窗口宽度按 750 设计稿宽度换算。
     *
     * @param px 像素值
     * @returns 转换后的 rpx 值
     */
    pxToRpx(px: number): number;

    /**
     * 将 rpx 转换为像素值。
     *
     * @param rpx rpx 值
     * @returns 转换后的像素值
     */
    rpxToPx(rpx: number): number;

    /**
     * 按键名字母顺序返回新的对象。
     *
     * <p>该方法不会修改原对象，
     * 适合做调试输出、签名准备、展示稳定排序等场景。
     *
     * @param json 原始对象
     * @returns 键已排序的新对象
     */
    sortJsonByKey(
        json: Record<string, unknown>
    ): Record<string, unknown>;

    /**
     * 将字符串首字母转为大写。
     *
     * @param str 原始字符串
     * @returns 首字母大写后的字符串
     */
    firstLetterUpper(str: string): string;

    /**
     * 获取距离的可读结构。
     *
     * <p>根据距离大小自动在米和千米之间切换，
     * 并返回结构化结果，方便调用方自行拼装展示样式。
     *
     * @param m 距离值，单位米
     * @returns 包含数值与单位的结构化结果
     */
    readableDistance(
        m: number
    ): { unit: string; num: string };

    /**
     * 获取距离的可读字符串。
     *
     * <p>这是 {@link readableDistance} 的简化封装，
     * 直接返回如 {@code 200m}、{@code 1.5km} 这样的展示文本。
     *
     * @param m 距离值，单位米
     * @returns 可直接展示的距离文本
     */
    readableDistanceReadMode(m: number): string;

    /**
     * 获取存储大小的可读结构。
     *
     * <p>会根据大小自动在 B、KB、MB、GB、TB 之间切换，
     * 并返回结构化结果。
     *
     * @param storage 存储大小，通常按字节传入
     * @returns 包含数值与单位的结构化结果
     */
    readableStorage(
        storage: number
    ): { unit: string; num: string };

    /**
     * 获取存储大小的可读字符串。
     *
     * <p>这是 {@link readableStorage} 的简化封装，
     * 直接返回如 {@code 512KB}、{@code 2GB} 这样的展示文本。
     *
     * @param storage 存储大小，通常按字节传入
     * @returns 可直接展示的存储文本
     */
    readableStorageReadMode(storage: number): string;

    /**
     * 深拷贝对象。
     *
     * <p>当前实现通常基于 JSON 序列化与反序列化，
     * 因此更适合普通 JSON 结构数据，不适合保留函数、原型链、Date、Map 等复杂对象语义。
     *
     * @param json 待拷贝对象
     * @returns 深拷贝后的新对象
     */
    deepCopy(json: any): any;

    /**
     * 复制文本到剪贴板。
     *
     * <p>会根据当前运行环境自动选择可用实现，
     * 例如 uni-app、浏览器 Clipboard API 或降级到传统 DOM 复制方案。
     *
     * @param text 要复制的文本内容
     * @returns 是否复制成功
     */
    copyText(text: string): Promise<boolean>;
}
