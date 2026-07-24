import tool from "@naworo-js/tool";
import type {IUiVueStyleService} from "../IUiVueStyleService";
import {type FontScaleEnum, FontScaleValues} from "../../enums/FontScaleEnum";

export class UiVueStyleServiceImpl implements IUiVueStyleService {

    private isFontScale(value: string): value is FontScaleEnum {
        return FontScaleValues.includes(value as FontScaleEnum);
    }

    private getStorage(key: string): string {
        return tool.storage.get("naworo-ui-" + key) || "";
    }

    private setStorage(key: string, value: string) {
        tool.storage.set("naworo-ui-" + key, value);
    }

    changeEmit(functionName: string, ...args: any[]) {
        tool.event.emit(functionName, ...args);
    }

    changeOn(functionName: string, handler: (...args: any[]) => void) {
        tool.event.on(functionName, handler);
    }

    getFontScale():
        FontScaleEnum {
        let storageValue = this.getStorage("font-scale");
        if (this.isFontScale(storageValue)) {
            return storageValue;
        }
        return "xs";
    }

    setFontScale(fontScale: FontScaleEnum): void {
        this.setStorage("font-scale", fontScale);
    }

}