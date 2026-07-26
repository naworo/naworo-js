import type { BaseEntity } from "@naworo-js/data-base/domain/BaseEntity";
import type { Dictionary } from "@naworo-js/data-base/domain/Dictionary";
import type { I18nDomain } from "@naworo-js/data-base/domain/I18nDomain";
import type {IToolI18nService} from "../IToolI18nService"
import adaptation from "../../../adaptation";
import storage from "../../../storage";

let isUniapp = adaptation.isUniapp();

const defaultLanguageCodeCompatibility: Record<string, string> = {
    "af_ZA": "af",
    "az_AZ": "az_AZ",
    "be_BY": "be_BY",
    "bg_BG": "bg_BG",
    "bs_BA": "bs_BA",
    "ca_ES": "ca_ES",
    "cs_CZ": "cs_CZ",
    "cy_GB": "cy_GB",
    "da_DK": "da_DK",
    "dv_MV": "dv_MV",
    "el_GR": "el_GR",
    "en_AU": "en",
    "en_BZ": "en",
    "en_CA": "en",
    "en_CB": "en",
    "en_GB": "en",
    "en_IE": "en",
    "en_JM": "en",
    "en_NZ": "en",
    "en_PH": "en",
    "en_TT": "en",
    "en_US": "en",
    "en_ZA": "en",
    "en_ZW": "en",
    "et_EE": "et",
    "eu_ES": "eu_ES",
    "fa_IR": "fa_IR",
    "fi_FI": "fi_FI",
    "fo_FO": "fo_FO",
    "gl_ES": "gl_ES",
    "gu_IN": "gu_IN",
    "he_IL": "he_IL",
    "hi_IN": "hi_IN",
    "hr_BA": "hr_BA",
    "hr_HR": "hr_HR",
    "hu_HU": "hu_HU",
    "hy_AM": "hy_AM",
    "id_ID": "id_ID",
    "is_IS": "is_IS",
    "it_CH": "it_CH",
    "it_IT": "it_IT",
    "ja_JP": "ja_JP",
    "ka_GE": "ka_GE",
    "kk_KZ": "kk_KZ",
    "kn_IN": "kn_IN",
    "ko_KR": "ko_KR",
    "kok_IN": "kok_IN",
    "ky_KG": "ky_KG",
    "lt_LT": "lt_LT",
    "lv_LV": "lv_LV",
    "mi_NZ": "mi_NZ",
    "mk_MK": "mk_MK",
    "mn_MN": "mn_MN",
    "mr_IN": "mr_IN",
    "ms_BN": "ms_BN",
    "ms_MY": "ms_MY",
    "mt_MT": "mt_MT",
    "nb_NO": "nb_NO",
    "nl_BE": "nl_BE",
    "fr_CA": "fr_FR",
    "fr_CH": "fr_FR",
    "fr_FR": "fr_FR",
    "fr_LU": "fr_FR",
    "fr_MC": "fr_FR",
    "de_AT": "de",
    "de_CH": "de",
    "de_LI": "de",
    "de_LU": "de",
    "de_MC": "de",
    "ar_AE": "ar",
    "ar_BH": "ar",
    "ar_DZ": "ar",
    "ar_EG": "ar",
    "ar_IQ": "ar",
    "ar_JO": "ar",
    "ar_KW": "ar",
    "ar_LB": "ar",
    "ar_LY": "ar",
    "ar_MA": "ar",
    "ar_OM": "ar",
    "ar_QA": "ar",
    "ar_SA": "ar",
    "ar_SY": "ar",
    "ar_TN": "ar",
    "ar_YE": "ar",
    "nl_NL": "nl_NL",
    "nn_NO": "nn_NO",
    "ns_ZA": "ns_ZA",
    "pa_IN": "pa_IN",
    "pl_PL": "pl_PL",
    "pt_BR": "pt_BR",
    "pt_PT": "pt_PT",
    "qu_BO": "qu_BO",
    "qu_EC": "qu_EC",
    "qu_PE": "qu_PE",
    "ro_RO": "ro_RO",
    "ru_RU": "ru_RU",
    "sa_IN": "sa_IN",
    "se_FI": "se_FI",
    "se_NO": "se_NO",
    "se_SE": "se_SE",
    "sk_SK": "sk_SK",
    "sl_SI": "sl_SI",
    "st_ZA": "st_ZA",
    "es_AR": "es_AR",
    "es_BO": "es_BO",
    "es_CL": "es_CL",
    "es_CO": "es_CO",
    "es_CR": "es_CR",
    "es_DO": "es_DO",
    "es_EC": "es_EC",
    "es_ES": "es_ES",
    "es_GT": "es_GT",
    "es_HN": "es_HN",
    "es_MX": "es_MX",
    "es_NI": "es_NI",
    "es_PA": "es_PA",
    "es_PE": "es_PE",
    "es_PR": "es_PR",
    "es_PY": "es_PY",
    "es_SV": "es_SV",
    "es_US": "es_US",
    "es_UY": "es_UY",
    "es_VE": "es_VE",
    "sw_KE": "sw_KE",
    "syr_SY": "syr_SY",
    "ta_IN": "ta_IN",
    "te_IN": "te_IN",
    "th_TH": "th_TH",
    "tn_ZA": "tn_ZA",
    "tr_TR": "tr_TR",
    "ts_ZA": "ts_ZA",
    "tt_RU": "tt_RU",
    "uk_UA": "uk_UA",
    "ur_PK": "ur_PK",
    "uz_UZ": "uz_UZ",
    "vi_VN": "vi_VN",
    "xh_ZA": "xh_ZA",
    "zh_CN": "zh_CN",
    "zh_HK": "zh_HK",
    "zh_MO": "zh_HK",
    "zh_SG": "zh_CN",
    "zh_TW": "zh_TW",
    "sq_AL": "sq_AL",
    "sr_BA": "sr_BA",
    "sr_SP": "sr_SP",
    "sv_FI": "sv_FI",
    "sv_SE": "sv_SE",
    "tl_PH": "tl_PH",
    "zu_ZA": "zu_ZA",
    "ar": "ar",
    "it": "it",
    "de": "de",
    "sv": "sv",
    "es": "es",
    "ug_CN": "ug_CN",
    "ug": "ug",
    "af": "af_ZA",
    "zh": "zh_CN",
    "fr_BE": "fr_FR",
    "fr": "fr_FR",
    "de_DE": "de"
};

export class ToolI18nServiceImpl implements IToolI18nService {

    /**
     * 字典
     */
    dictionaries:Dictionary[] = [];

    /**
     * 语言编码兼容
     */
    languageCodeCompatibility:Record<string,string> = {};

    constructor() {
        this.dictionaries = storage.get("dictionaries") || [];
        this.languageCodeCompatibility = {
            ...defaultLanguageCodeCompatibility,
            ...(storage.get("languageCodeCompatibility") || {})
        };
        storage.set(
            "languageCodeCompatibility",
            this.languageCodeCompatibility
        );
        // 添加一些默认的
        this.addLanguageCodeCompatibility("zh_CN", "zh");

    }

    /**
     * 添加语言编码兼容识别
     * 有时候有些编码会存在多个翻译，比如 zh 应当识别成 zh_CN、de_DE 应当识别成 de
     * 主要用来处理语言编码的兼容性
     * @param languageCode 语言编码
     * @param languageCodeToBeAdded 添加的编码
     * @description 添加语言编码兼容识别
     */
    addLanguageCodeCompatibility(languageCode: string, languageCodeToBeAdded: string): void {
        this.languageCodeCompatibility[languageCode] = languageCodeToBeAdded;
        storage.set("languageCodeCompatibility", this.languageCodeCompatibility);
    }

    getLanguageCodeCompatibility(languageCode: string): string {
        return this.languageCodeCompatibility[languageCode] || this.getCurrentLanguageCode();
    }

    /**
     * 获取当前语言
     */
    getCurrentLanguageCode(): string {

        let languageCode: string = "en";

        // uni-app 环境
        if (isUniapp) {
            try {
                const systemInfo = uni.getSystemInfoSync();

                if (systemInfo.language) {
                    languageCode = systemInfo.language;
                }
            } catch (error) {
                console.warn("获取 uni-app 系统语言失败", error);
            }
        }

        // 普通浏览器环境
        else if (typeof navigator !== "undefined") {
            const browserNavigator = navigator as Navigator & {
                userLanguage?: string;
            };

            languageCode = (
                browserNavigator.language ||
                browserNavigator.userLanguage ||
                "en"
            );
        }

        if(!languageCode){
            return "en";
        }

        if (this.languageCodeCompatibility[languageCode]) {
            // 将中划线转换成下划线
            languageCode = languageCode.replace(/-/g, "_");
            languageCode = this.languageCodeCompatibility[languageCode];
            return languageCode;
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
        languageCode = this.getLanguageCodeCompatibility(languageCode);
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
        languageCode = this.getLanguageCodeCompatibility(languageCode);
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
            if (i18n && i18n.data["zh_CN"] && i18n.data["zh_CN"]["value"] === valueOfZhCN) {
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
            if (i18n && i18n.data["en"] && i18n.data["en"]["value"] === valueOfEnUS) {
                return i18n.data[currentLanguageCode]?.["value"]+"" || dictionary.value || "";
            }
        }
        // 如果没有找到对应的全局内容，返回原始英文内容
        return valueOfEnUS;
    }

}
