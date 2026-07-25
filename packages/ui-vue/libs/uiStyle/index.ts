import type {FontScaleEnum} from "./enums/FontScaleEnum";
import type {IUiStyleService} from "./service/IUiStyleService";
import {UiVueServiceImpl} from "./service/impl/UiVueServiceImpl";

export class UiVueStyleManager implements IUiStyleService {
    impl: IUiStyleService = new UiVueServiceImpl();

    setImpl(impl: IUiStyleService): void {
        this.impl = impl;
    }

    changeEmit(functionName: string, ...args: any[]): void {
        this.impl.changeEmit(functionName, ...args);
    }

    changeOn(functionName: string, handler: (...args: any[]) => void): void {
        this.impl.changeOn(functionName, handler);
    }

    getFontScale(): FontScaleEnum {
        return this.impl.getFontScale();
    }

    setFontScale(fontScale: FontScaleEnum): void {
        this.impl.setFontScale(fontScale);
    }

}

let instance = new UiVueStyleManager();
export default instance;