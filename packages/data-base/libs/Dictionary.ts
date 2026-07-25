import type { BaseEntity } from "./BaseEntity";
import type { I18nDomain } from "./I18nDomain";

export interface Dictionary extends BaseEntity {

    /** 字典编码 */
    code: string | null;

    /** 字典值 */
    value: string | null;

    /** 国际化数据 */
    i18n?: I18nDomain | null;
}
