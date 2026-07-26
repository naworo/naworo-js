import tool from "@naworo-js/tool";
import type { FontScaleEnum } from "../../enums/FontScaleEnum";
import { FontScaleValues } from "../../enums/FontScaleEnum";
import type { IUiStyleService } from "../IUiStyleService";

export class UiJsServiceImpl implements IUiStyleService {
    private isFontScale(value: string): value is FontScaleEnum {
        return FontScaleValues.includes(value as FontScaleEnum);
    }

    private getStorage(key: string): string {
        return tool.storage.get("naworo-ui-" + key) || "";
    }

    private setStorage(key: string, value: string): void {
        tool.storage.set("naworo-ui-" + key, value);
        this.changeEmit();
    }

    changeEmit(): void {
        tool.event.emit("styleChange");
    }

    changeOn(handler: (...args: any[]) => void): void {
        tool.event.on("styleChange", payload => {
            if (Array.isArray(payload)) {
                handler(...payload);
                return;
            }
            handler(payload);
        });
    }

    getFontScale(): FontScaleEnum {
        const storageValue = this.getStorage("font-scale");
        if (this.isFontScale(storageValue)) {
            return storageValue;
        }
        return "xs";
    }

    setFontScale(fontScale: FontScaleEnum): void {
        this.setStorage("font-scale", fontScale);
    }
}
