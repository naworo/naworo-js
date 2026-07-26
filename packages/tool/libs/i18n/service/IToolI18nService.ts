import type { Dictionary } from "@naworo-js/data-base/domain/Dictionary";
import type { BaseEntity } from "@naworo-js/data-base/domain/BaseEntity";
import type { I18nDomain } from "@naworo-js/data-base/domain/I18nDomain";

export interface IToolI18nService {

    /**
     * 添加语言编码兼容识别
     * 有时候有些编码会存在多个翻译，比如 zh 应当识别成 zh_CN、de_DE 应当识别成 de
     * 主要用来处理语言编码的兼容性
     * @param languageCode 语言编码
     * @param languageCodeToBeAdded 添加的编码
     * @description 添加语言编码兼容识别
     */
    addLanguageCodeCompatibility(languageCode: string, languageCodeToBeAdded: string): void;

    /**
     * 获取语言兼容后的语言编码
     */
    getLanguageCodeCompatibility(languageCode: string): string;

    /**
     * 获取当前语言编码
     */
    getCurrentLanguageCode(): string;

    /**
     * 设置字典
     * @param dictionaries 字典
     */
    setDictionaries(dictionaries: Array<Partial<Dictionary>>): void;

    /**
     * 根据编码获取字典
     */
    getDictionaryByCode(code:string):Dictionary;

    /**
     * 根据编码获取字典名称
     * @param code 字典编码
     * @param languageCode 语言编码
     * @returns 字典值
     */
    getDictionaryValueByCode(code:string, languageCode?:string):string;

    /**
     * 根据实体获取国际化数据
     * @param entity 实体
     * @param languageCode 语言编码
     * @returns 国际化数据
     */
    getI18nOfEntity(entity:BaseEntity,languageCode?:string):I18nDomain;

    /**
     * 根据实体获取国际化数据值
     * @param entity 实体
     * @param arr 字段
     * @param languageCode 语言编码
     * @returns 字段值
     */
    getI18nValueOfEntity(entity:any,arr?:string,languageCode?:string):any;

    /**
     * 获取国际化内容
     * @description 通过字典编码或实体获取国际化内容，根据参数类型对象进行识别
     * @param arg1 字典编码或实体
     * @param arg2 字段或语言编码
     * @param arg3 语言编码
     * @returns 国际化内容
     */
    get(arg1:string | BaseEntity,
        arg2?:string,
        arg3?:string):string;

    /**
     * 通过中文转全局
     * @param valueOfZhCN 中文内容
     * @return 对应的全局内容
     */
    zhToGlobal(valueOfZhCN: string): string;

    /**
     * 通过英文转全局
     * @param valueOfEnUS 英文内容
     * @return 对应的全局内容
     */
    enToGlobal(valueOfEnUS: string): string;


}
