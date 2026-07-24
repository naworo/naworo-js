import type { StorageDomain } from "../../../domain/StorageDomain";

export interface IStorageService {
    /**
     * 生成内部真实存储键名。
     *
     * <p>对外调用时传入的是业务层使用的逻辑键，
     * 这一层会统一补上框架级前缀，避免与宿主环境里其他存储项发生命名冲突。
     *
     * @param key 业务侧原始键名
     * @returns 带统一命名空间前缀的真实存储键名
     */
    getKeyName(key: string): string;

    /**
     * 推断值的存储类型。
     *
     * <p>该方法主要用于在写入存储时记录值的基础类型信息，
     * 便于后续调试、排查和扩展，而不是用于严格的运行时类型系统。
     *
     * @param value 待判断的值
     * @returns 值对应的类型标识字符串
     */
    getType(value: any): string;

    /**
     * 写入存储。
     *
     * <p>当传入 {@code expireInMs} 时，通常等价于调用带过期时间的存储写入逻辑；
     * 当未传过期时间时，表示写入一条默认不过期的存储记录。
     *
     * @param key 业务键名
     * @param value 要存储的值
     * @param expireInMs 可选的过期时长，单位毫秒
     */
    set(key: string, value: any, expireInMs?: number): void;

    /**
     * 写入带过期时间的存储。
     *
     * <p>该方法会记录存储时间与过期时间，
     * 后续读取时若发现已过期，应返回空结果并清理掉对应记录。
     *
     * @param key 业务键名
     * @param value 要存储的值
     * @param expireInMs 过期时长，单位毫秒
     */
    setEx(key: string, value: any, expireInMs: number): void;

    /**
     * 删除指定存储。
     *
     * @param key 业务键名
     */
    remove(key: string): void;

    /**
     * 获取完整存储域。
     *
     * <p>返回结果包含值本身、类型、存储时间、过期信息等完整元数据，
     * 适合调试、诊断或需要读元信息的场景。
     *
     * <p>如果记录不存在，或者记录已过期并已被清理，应返回 {@code null}。
     *
     * @param key 业务键名
     * @returns 完整存储域；不存在或已过期时返回 {@code null}
     */
    getDomain(key: string): StorageDomain | null;

    /**
     * 获取存储值。
     *
     * <p>这是最常用的读取入口，只返回实际存储值本身，
     * 不暴露底层元信息。
     *
     * <p>如果记录不存在，或者记录已过期并已被清理，应返回 {@code null}。
     *
     * @param key 业务键名
     * @returns 存储值；不存在或已过期时返回 {@code null}
     */
    get(key: string): any | null;

    /**
     * 清理所有已过期的存储项。
     *
     * <p>该方法通常用于定期维护本地存储环境，
     * 防止过期数据长期残留。
     */
    clearExpired(): void;

    /**
     * 添加存储锁。
     *
     * <p>锁本质上也是一条带过期时间的特殊存储记录，
     * 适合在跨页面、跨模块或异步竞争场景下做轻量级互斥控制。
     *
     * @param key 锁名
     * @param expireInMs 锁的过期时长，单位毫秒
     */
    addLock(key: string, expireInMs: number): void;

    /**
     * 判断某个锁是否处于锁定状态。
     *
     * @param key 锁名
     * @returns 若当前锁存在且未过期，返回 {@code true}；否则返回 {@code false}
     */
    isLocked(key: string): boolean;

    /**
     * 尝试加锁。
     *
     * <p>当锁已存在且未过期时，返回 {@code false}；
     * 当锁不存在时，创建锁并返回 {@code true}。
     *
     * @param key 锁名
     * @param expireInMs 锁的过期时长，单位毫秒
     * @returns 是否成功获取到锁
     */
    lock(key: string, expireInMs: number): boolean;

    /**
     * 主动释放锁。
     *
     * @param key 锁名
     */
    unlock(key: string): void;

    /**
     * 根据前缀获取所有匹配的业务键名。
     *
     * <p>返回的是去除内部统一前缀之后的逻辑键名，
     * 方便业务侧直接继续调用其他读取或删除方法。
     *
     * @param prefix 业务键名前缀
     * @returns 所有匹配前缀的键名列表
     */
    getKeysByPrefix(prefix: string): string[];

    /**
     * 根据前缀批量获取完整存储域。
     *
     * <p>返回结果的键为业务键名，值为对应完整存储域。
     *
     * @param prefix 业务键名前缀
     * @returns 以前缀匹配结果为范围的完整存储域映射
     */
    getByPrefix(prefix: string): Record<string, StorageDomain>;

    /**
     * 根据前缀批量删除存储。
     *
     * @param prefix 业务键名前缀
     */
    removeByPrefix(prefix: string): void;

    /**
     * 获取全部完整存储域。
     *
     * <p>仅返回当前框架命名空间下的存储内容，
     * 不应把宿主环境里的其他非框架存储项混入结果。
     *
     * @returns 当前全部可用存储的完整映射
     */
    getAll(): Record<string, StorageDomain>;

    /**
     * 获取全部业务键名。
     *
     * <p>仅返回当前框架命名空间下的逻辑键名列表。
     *
     * @returns 当前全部可用业务键名
     */
    getKeys(): string[];
}
