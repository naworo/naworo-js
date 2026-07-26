import type { BaseEntity } from "@naworo-js/data-base/domain/BaseEntity";
import type { Dictionary } from "@naworo-js/data-base/domain/Dictionary";
import type { I18nDomain } from "@naworo-js/data-base/domain/I18nDomain";
import type { IToolI18nService } from "./service/IToolI18nService";
import { ToolI18nServiceImpl } from "./service/impl/ToolI18nServiceImpl";

class I18nManager implements IToolI18nService {

    impl: IToolI18nService = new ToolI18nServiceImpl();

    setImpl(impl: IToolI18nService): void {
        this.impl = impl;
    }

    addLanguageCodeCompatibility(languageCode: string, languageCodeToBeAdded: string) {
        this.impl.addLanguageCodeCompatibility(languageCode,languageCodeToBeAdded);
    }

    getLanguageCodeCompatibility(languageCode: string): string {
        return this.impl.getLanguageCodeCompatibility(languageCode);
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
