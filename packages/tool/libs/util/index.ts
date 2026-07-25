import type { IToolUtilService } from "./service/IToolUtilService";
import { ToolUtilServiceImpl } from "./service/impl/ToolUtilServiceImpl";

class UtilManager implements IToolUtilService {
    impl: IToolUtilService = new ToolUtilServiceImpl();

    setImpl(impl: IToolUtilService): void {
        this.impl = impl;
    }

    generateUUID(): string {
        return this.impl.generateUUID();
    }

    isEmpty(value: any): boolean {
        return this.impl.isEmpty(value);
    }

    pxToRpx(px: number): number {
        return this.impl.pxToRpx(px);
    }

    rpxToPx(rpx: number): number {
        return this.impl.rpxToPx(rpx);
    }

    sortJsonByKey(
        json: Record<string, unknown>
    ): Record<string, unknown> {
        return this.impl.sortJsonByKey(json);
    }

    firstLetterUpper(str: string): string {
        return this.impl.firstLetterUpper(str);
    }

    readableDistance(
        m: number
    ): { unit: string; num: string } {
        return this.impl.readableDistance(m);
    }

    readableDistanceReadMode(m: number): string {
        return this.impl.readableDistanceReadMode(m);
    }

    readableStorage(
        storage: number
    ): { unit: string; num: string } {
        return this.impl.readableStorage(storage);
    }

    readableStorageReadMode(storage: number): string {
        return this.impl.readableStorageReadMode(storage);
    }

    deepCopy(json:any):any {
        return this.impl.deepCopy(json);
    }

    copyText(text: string): Promise<boolean> {
        return this.impl.copyText(text);
    }
}

const utilManager = new UtilManager();
export default utilManager;
