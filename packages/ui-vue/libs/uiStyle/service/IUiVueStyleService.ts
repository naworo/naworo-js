import type {FontScaleEnum} from "../enums/FontScaleEnum";

export interface IUiVueStyleService{

    changeEmit(functionName: string, ...args: any[]):void;

    changeOn(functionName: string, handler: (...args: any[]) => void):void;

    getFontScale(): FontScaleEnum;

    setFontScale(fontScale: FontScaleEnum):void;

}