import type { IToolDateService } from "./service/IToolDateService";
import { ToolDateServiceImpl } from "./service/impl/ToolDateServiceImpl";

class DateManager implements IToolDateService {
    impl: IToolDateService = new ToolDateServiceImpl();

    setImpl(impl: IToolDateService): void {
        this.impl = impl;
    }

    toCommonFormat(time: string | number | Date): string {
        return this.impl.toCommonFormat(time);
    }

    format(
        time: string | number | Date,
        formatStr: string
    ): string {
        return this.impl.format(time, formatStr);
    }

    parse(
        timeStr: string,
        formatStr: string
    ): number {
        return this.impl.parse(timeStr, formatStr);
    }

    toReadable(dateTime: string | number | Date): string {
        return this.impl.toReadable(dateTime);
    }

    getAge(
        gmtBirthday: string | number | Date,
        assumingNow?: string | number | Date
    ): number {
        return this.impl.getAge(gmtBirthday, assumingNow);
    }
}

const dateManager = new DateManager();

export default dateManager;
