import {storage} from "@naworo-js/tool";
import type {Icon} from "../../types/Icon";
import type {IUiIconService} from "../IUiIconService";


export class UiIconServiceImpl implements IUiIconService{

    icons: Record<string, Icon> = {};

    constructor() {
        this.icons = storage.get("uiIcons") || {};
    }

    addIcon(icon:Icon): void {
        this.icons[icon.code] = icon;
        let uiIcons = storage.get("uiIcons");
        if (uiIcons) {
            uiIcons.push(icon);
            storage.set("uiIcons", uiIcons);
        } else {
            storage.set("uiIcons", [icon]);
        }
    }

    addIcons(icons:Icon[]): void {
        icons.forEach(icon => {
            this.addIcon(icon);
        });
    }

    getIconSVG(code: string): string {
        return this.icons[code]?.svg || "";
    }

    getIconUrl(code: string, obj: any): string {
        return this.icons[code]?.url || "";
    }

    getIcon(code: string, obj: any): string | null {
        return this.getIconSVG(code);
    }

}
