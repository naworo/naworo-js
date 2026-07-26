import type {Icon} from "../types/Icon";

export interface IUiIconService {

    /**
     * 添加参数识别
     */
    addIcon(icon: Icon): void;

    /**
     * 批量添加参数识别
     */
    addIcons(icons: Icon[]): void;

    /**
     * 根据编码获取SVG
     */
    getIconSVG(code: string): string;

    /**
     * 根据编码获取URL
     */
    getIconUrl(code: string, obj: any): string;

    getIcon(code: string, obj: any): string | null;

}