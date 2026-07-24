import type { BaseEntity } from "../../domain/BaseEntity";
import type { Dictionary } from "../../domain/Dictionary";
import type { I18nDomain } from "../../domain/I18nDomain";
import type { II18nService } from "./service/II18nService";
import { I18nServiceImpl } from "./service/impl/I18nServiceImpl";

class I18nManager implements II18nService {

    impl: II18nService = new I18nServiceImpl();

    setImpl(impl: II18nService): void {
        this.impl = impl;
    }

    getCurrentLanguageCode(): string {
        return this.impl.getCurrentLanguageCode();
    }

    setDictionaries(dictionaries: Array<Partial<Dictionary>>): void {
        this.impl.setDictionaries(dictionaries);
    }

    getDictionaryByCode(code: string): Dictionary {
        return this.impl.getDictionaryByCode(code);
    }

    getDictionaryValueByCode(
        code: string,
        languageCode?: string
    ): string {
        return this.impl.getDictionaryValueByCode(
            code,
            languageCode
        );
    }

    getI18nOfEntity(
        entity: BaseEntity,
        languageCode?: string
    ): I18nDomain {
        return this.impl.getI18nOfEntity(
            entity,
            languageCode
        );
    }

    getI18nValueOfEntity(
        entity: any,
        arr?: string,
        languageCode?: string
    ): any {
        return this.impl.getI18nValueOfEntity(
            entity,
            arr,
            languageCode
        );
    }

    get(
        arg1: string | BaseEntity,
        arg2?: string,
        arg3?: string
    ): string {
        return this.impl.get(arg1, arg2, arg3);
    }

    zhToGlobal(valueOfZhCN: string): string {
        return this.impl.zhToGlobal(valueOfZhCN);
    }

    enToGlobal(valueOfEnUS: string): string {
        return this.impl.enToGlobal(valueOfEnUS);
    }
}

const i18nManager = new I18nManager();
export default i18nManager;
