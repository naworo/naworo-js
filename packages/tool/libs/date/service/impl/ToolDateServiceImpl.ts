import i18n from "../../../i18n";
import type { IToolDateService } from "../IToolDateService";

export class ToolDateServiceImpl implements IToolDateService {
    toCommonFormat(time: string | number | Date): string {
        const date = new Date(time);
        const year = date.getFullYear() + "-";
        const month = (
            date.getMonth() + 1 < 10
                ? "0" + (date.getMonth() + 1)
                : date.getMonth() + 1
        ) + "-";
        const day = (
            date.getDate() < 10
                ? "0" + date.getDate()
                : date.getDate()
        ) + " ";
        const hour = (
            date.getHours() < 10
                ? "0" + date.getHours()
                : date.getHours()
        ) + ":";
        const minute = (
            date.getMinutes() < 10
                ? "0" + date.getMinutes()
                : date.getMinutes()
        ) + ":";
        const second = date.getSeconds() < 10
            ? "0" + date.getSeconds()
            : String(date.getSeconds());

        return year + month + day + hour + minute + second;
    }

    format(
        time: string | number | Date,
        formatStr: string
    ): string {
        const date = new Date(Number(time));
        const year = date.getFullYear();
        const month = (
            date.getMonth() + 1 < 10
                ? "0" + (date.getMonth() + 1)
                : date.getMonth() + 1
        );
        const day = (
            date.getDate() < 10
                ? "0" + date.getDate()
                : date.getDate()
        );
        const hour = (
            date.getHours() < 10
                ? "0" + date.getHours()
                : date.getHours()
        );
        const minute = (
            date.getMinutes() < 10
                ? "0" + date.getMinutes()
                : date.getMinutes()
        );
        const second = (
            date.getSeconds() < 10
                ? "0" + date.getSeconds()
                : date.getSeconds()
        );
        const millisecond =
            date.getMilliseconds() < 10
                ? "00" + date.getMilliseconds()
                : date.getMilliseconds() < 100
                    ? "0" + date.getMilliseconds()
                    : String(date.getMilliseconds());

        return formatStr
            .replace(/[yY]+/, String(year))
            .replace(/M+/, String(month))
            .replace(/[Dd]+/, String(day))
            .replace(/[h]+/, String(hour))
            .replace(/[m]+/, String(minute))
            .replace(/[s]+/, String(second))
            .replace(/[S]+/, millisecond);
    }

    parse(
        timeStr: string,
        formatStr: string
    ): number {
        const formatMap: Record<string, string> = {
            yyyy: "(\\d{4})",
            MM: "(\\d{1,2})",
            dd: "(\\d{1,2})",
            hh: "(\\d{1,2})",
            mm: "(\\d{1,2})",
            ss: "(\\d{1,2})"
        };

        const dateParts: Record<string, number> = {};
        const regexPattern = formatStr.replace(
            /yyyy|MM|dd|hh|mm|ss/g,
            match => formatMap[match]
        );

        const regex = new RegExp(regexPattern);
        const matchResult = timeStr.match(regex);

        if (!matchResult) {
            throw new Error("时间字符串与格式不匹配");
        }

        const keys = Object.keys(formatMap);
        let index = 1;

        keys.forEach(key => {
            if (formatStr.includes(key)) {
                dateParts[key] = Number.parseInt(
                    matchResult[index++],
                    10
                );
            }
        });

        const year = dateParts.yyyy || 1970;
        const month = (dateParts.MM || 1) - 1;
        const day = dateParts.dd || 1;
        const hour = dateParts.hh || 0;
        const minute = dateParts.mm || 0;
        const second = dateParts.ss || 0;

        return new Date(
            year,
            month,
            day,
            hour,
            minute,
            second
        ).getTime();
    }

    toReadable(dateTime: string | number | Date): string {
        const time = new Date(dateTime).getTime();
        const now = Date.now();

        if (now - time < 60 * 1000) {
            return i18n.zhToGlobal("刚刚");
        }

        if (now - time < 60 * 60 * 1000) {
            const minutes = Math.floor(
                (now - time) / (60 * 1000)
            );
            return minutes + i18n.zhToGlobal("分钟之前");
        }

        const nowDate = new Date(now);
        const dateTimeDate = new Date(time);

        if (
            nowDate.getFullYear() === dateTimeDate.getFullYear() &&
            nowDate.getMonth() === dateTimeDate.getMonth() &&
            nowDate.getDate() === dateTimeDate.getDate()
        ) {
            return this.format(time, "hh:mm");
        }

        if (
            Math.floor(
                (now - time) / (1000 * 60 * 60 * 24)
            ) === 1
        ) {
            return (
                i18n.zhToGlobal("分钟之前") +
                " " +
                this.format(time, "hh:mm")
            );
        }

        if (
            nowDate.getFullYear() === dateTimeDate.getFullYear() &&
            nowDate.getMonth() === dateTimeDate.getMonth()
        ) {
            return this.format(time, "MM-dd hh:mm");
        }

        return this.format(time, "yyyy-MM-dd hh:mm");
    }

    getAge(
        gmtBirthday: string | number | Date,
        assumingNow?: string | number | Date
    ): number {
        const now = assumingNow !== undefined
            ? new Date(assumingNow)
            : new Date();

        const birth = new Date(gmtBirthday);

        if (
            Number.isNaN(now.getTime()) ||
            Number.isNaN(birth.getTime())
        ) {
            throw new Error("日期格式无效");
        }

        let age = now.getFullYear() - birth.getFullYear();

        const birthdayNotReached =
            now.getMonth() < birth.getMonth() ||
            (
                now.getMonth() === birth.getMonth() &&
                now.getDate() < birth.getDate()
            );

        if (birthdayNotReached) {
            age--;
        }

        return age;
    }
}
