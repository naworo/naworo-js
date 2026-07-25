import type {I18nDomain} from "./I18nDomain";
/**
 * 实体基类。
 *
 * 与后端 Java BaseEntity 保持字段结构一致，适合前端接收、创建和传递实体数据。
 */
export interface BaseEntity {
    /** 主键 ID（UUID 字符串） */
    id?: string;

    /** 创建时间（毫秒时间戳） */
    timeOfCreate?: number | null;

    /** 更新时间（毫秒时间戳） */
    timeOfUpdate?: number | null;

    /** 逻辑删除标记 */
    deleted?: boolean | null;

    /** 删除时间（毫秒时间戳） */
    timeOfDelete?: number | null;

    /** 国际化数据 */
    i18n?: I18nDomain | null;

    /** 扩展 JSON 数据 */
    extra?: Record<string, unknown> | null;
}