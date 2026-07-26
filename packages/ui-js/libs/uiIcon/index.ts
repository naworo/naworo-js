import type { Icon } from "./types/Icon";
import type { IUiIconService } from "./serivce/IUiIconService";
import { UiIconServiceImpl } from "./serivce/impl/UiIconServiceImpl";

export type { Icon, IUiIconService };

export class UiIconManager implements IUiIconService {
    impl: IUiIconService = new UiIconServiceImpl();

    setImpl(impl: IUiIconService): void {
        this.impl = impl;
    }

    addIcon(icon: Icon): void {
        this.impl.addIcon(icon);
    }

    addIcons(icons: Icon[]): void {
        this.impl.addIcons(icons);
    }

    getIconSVG(code: string): string {
        return this.impl.getIconSVG(code);
    }

    getIcon(code: string, obj: any): string | null {
        return this.impl.getIconSVG(code);
    }

    getIconUrl(code: string, obj: any): string {
        return this.impl.getIconUrl(code,obj);
    }
}

const uiIconManager: IUiIconService = new UiIconManager();

export default uiIconManager;
