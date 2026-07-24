import type {FontScaleEnum} from "./enums/FontScaleEnum";
import type {IUiVueStyleService} from "./service/IUiVueStyleService";
import {UiVueStyleServiceImpl} from "./service/impl/UiVueStyleServiceImpl";

export class UiVueStyleManager implements IUiVueStyleService {
    impl: IUiVueStyleService = new UiVueStyleServiceImpl();

    setImpl(impl: IUiVueStyleService): void {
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