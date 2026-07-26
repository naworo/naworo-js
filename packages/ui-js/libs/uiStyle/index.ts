import type { FontScaleEnum } from "./enums/FontScaleEnum";
import type { IUiStyleService } from "./service/IUiStyleService";
import { UiJsServiceImpl } from "./service/impl/UiJsServiceImpl";

export type { FontScaleEnum, IUiStyleService };

export { FontScaleValues } from "./enums/FontScaleEnum";

export class UiJsStyleManager implements IUiStyleService {
    impl: IUiStyleService = new UiJsServiceImpl();

    setImpl(impl: IUiStyleService): void {
        this.impl = impl;
    }

    changeEmit(...args: any[]): void {
        this.impl.changeEmit(...args);
    }

    changeOn(handler: (...args: any[]) => void): void {
        this.impl.changeOn(handler);
    }

    getFontScale(): FontScaleEnum {
        return this.impl.getFontScale();
    }

    setFontScale(fontScale: FontScaleEnum): void {
        this.impl.setFontScale(fontScale);
    }
}

const uiStyleManager: IUiStyleService = new UiJsStyleManager();

export default uiStyleManager;
