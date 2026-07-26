import type { FontScaleEnum } from "../enums/FontScaleEnum";

/**
 * 定义 UI 样式状态的读取与变更能力。
 */
export interface IUiStyleService {
    /**
     * 触发一次 UI 样式变更事件。
     */
    changeEmit(...args: any[]): void;

    /**
     * 注册 UI 样式变更事件监听器。
     */
    changeOn(handler: (...args: any[]) => void): void;

    /**
     * 获取当前全局字体缩放级别。
     */
    getFontScale(): FontScaleEnum;

    /**
     * 设置并持久化全局字体缩放级别。
     */
    setFontScale(fontScale: FontScaleEnum): void;
}
