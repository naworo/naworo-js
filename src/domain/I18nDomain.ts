/**
 * 单个语言下的结构化字段。
 *
 * 例如：
 * {
 *   title: '标题',
 *   desc: '描述'
 * }
 */
export type I18nContent = Record<string, unknown>;

/**
 * 多语言字段的通用模型。
 *
 * data 示例：
 * {
 *   zh_CN: { title: '标题', desc: '描述' },
 *   en_US: { title: 'Title', desc: 'Description' }
 * }
 */
export interface I18nDomain {
    /** 按语言编码保存的结构化数据 */
    data: Record<string, I18nContent>;

    /** 源语言编码，例如 zh-CN、en-US */
    sourceLanguageCode?: string | null;
}
