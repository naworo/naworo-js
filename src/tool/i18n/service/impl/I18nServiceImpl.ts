import type { BaseEntity } from "../../../../domain/BaseEntity";
import type { Dictionary } from "../../../../domain/Dictionary";
import type { I18nDomain } from "../../../../domain/I18nDomain";
import type {II18nService} from "../II18nService"

export class I18nServiceImpl implements II18nService {

    /**
     * 字典
     */
    dictionaries:Dictionary[] = [];

    /**
     * 获取当前语言
     */
    getCurrentLanguageCode(): string {
        const uniApi = (globalThis as {
            uni?: {
                getSystemInfoSync?: () => {
                    language?: string;
                };
            };
        }).uni;

        // uni-app 环境
        if (typeof uniApi?.getSystemInfoSync === "function") {
            try {
                const systemInfo = uniApi.getSystemInfoSync();

                if (systemInfo.language) {
                    return systemInfo.language;
                }
            } catch (error) {
                console.warn("获取 uni-app 系统语言失败", error);
            }
        }

        // 普通浏览器环境
        if (typeof navigator !== "undefined") {
            const browserNavigator = navigator as Navigator & {
                userLanguage?: string;
            };

            return (
                browserNavigator.language ||
                browserNavigator.userLanguage ||
                "en"
            );
        }

        return "en";
    }

    /**
     * 设置字典
     * @param dictionaries
     */
    setDictionaries(dictionaries: Array<Partial<Dictionary>>): void {
        this.dictionaries = dictionaries as Dictionary[];
    }

    /**
     * 根据编码获取字典
     */
    getDictionaryByCode(code:string):Dictionary{
        const dictionary = this.dictionaries.find(d => d.code === code);
        if(!dictionary){
            throw new Error(`字典不存在，code: ${code}`);
        }
        return dictionary;
    }

    /**
     * 根据编码获取字典名称
     * @param code 字典编码
     * @param languageCode 语言编码
     * @returns 字典名称
     */
    getDictionaryValueByCode(code:string, languageCode?:string):string{

        let dictionary:Dictionary;
        try {
            dictionary = this.getDictionaryByCode(code);
        }catch (e) {
            return "";
        }

        if(!languageCode){
            // // 获取浏览器默认语言
            languageCode = this.getCurrentLanguageCode();
        }
        const i18n = <I18nDomain>dictionary.i18n;
        return  i18n.data[languageCode]["value"]+"" || dictionary.value || "";
    }

    getI18nOfEntity(entity:BaseEntity,languageCode?:string):I18nDomain {
        return <I18nDomain>entity.i18n;
    }

    getI18nValueOfEntity(entity:any,arr?:string,languageCode?:string):any {
        if(!languageCode){
            languageCode = this.getCurrentLanguageCode();
        }
        if(!arr){
            return entity;
        }
        return entity.i18n.data[languageCode]?.[arr] || entity[arr] || "";
    }

    get(arg1:string | BaseEntity,
        arg2?:string,
        arg3?:string):string{
        if (typeof arg1 === "string") {
            return this.getDictionaryValueByCode(arg1, arg2);
        }
        return this.getI18nValueOfEntity(arg1, arg2, arg3);
    }

    /**
     * 通过中文转全局
     * @param valueOfZhCN 中文内容
     * @return 对应的全局内容
     */
    zhToGlobal(valueOfZhCN: string): string {
        // 获取当前语言编码
        const currentLanguageCode = this.getCurrentLanguageCode();

        // 遍历字典，查找对应的全局内容
        for (const dictionary of this.dictionaries) {
            const i18n = <I18nDomain>dictionary.i18n;
            if (i18n && i18n.data["zh-CN"] && i18n.data["zh-CN"]["value"] === valueOfZhCN) {
                return i18n.data[currentLanguageCode]?.["value"]+"" || dictionary.value || "";
            }
        }
        // 如果没有找到对应的全局内容，返回原始中文内容
        return valueOfZhCN;
    }

    /**
     * 通过英文转全局
     * @param valueOfEnUS 英文内容
     * @return 对应的全局内容
     */
    enToGlobal(valueOfEnUS: string): string {
        // 获取当前语言编码
        const currentLanguageCode = this.getCurrentLanguageCode();

        // 遍历字典，查找对应的全局内容
        for (const dictionary of this.dictionaries) {
            const i18n = <I18nDomain>dictionary.i18n;
            if (i18n && i18n.data["en-US"] && i18n.data["en-US"]["value"] === valueOfEnUS) {
                return i18n.data[currentLanguageCode]?.["value"]+"" || dictionary.value || "";
            }
        }
        // 如果没有找到对应的全局内容，返回原始英文内容
        return valueOfEnUS;
    }

}