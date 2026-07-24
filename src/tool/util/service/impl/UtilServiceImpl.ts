import math from "../../../math";
import type {IUtilService} from "../IUtilService";

export class UtilServiceImpl implements IUtilService {
    generateUUID(): string {
        const bytes = new Uint8Array(16);
        const cryptoApi = (globalThis as any).crypto;

        if (typeof cryptoApi?.getRandomValues === "function") {
            cryptoApi.getRandomValues(bytes);
        } else {
            for (let i = 0; i < bytes.length; i++) {
                bytes[i] = Math.floor(Math.random() * 256);
            }
        }

        const timestamp = Date.now();

        bytes[0] = Math.floor(timestamp / 2 ** 40) & 0xff;
        bytes[1] = Math.floor(timestamp / 2 ** 32) & 0xff;
        bytes[2] = Math.floor(timestamp / 2 ** 24) & 0xff;
        bytes[3] = Math.floor(timestamp / 2 ** 16) & 0xff;
        bytes[4] = Math.floor(timestamp / 2 ** 8) & 0xff;
        bytes[5] = timestamp & 0xff;
        bytes[6] = (bytes[6] & 0x0f) | 0x70;
        bytes[8] = (bytes[8] & 0x3f) | 0x80;

        const hex = Array.from(
            bytes,
            byte => byte.toString(16).padStart(2, "0")
        );

        return [
            hex.slice(0, 4).join(""),
            hex.slice(4, 6).join(""),
            hex.slice(6, 8).join(""),
            hex.slice(8, 10).join(""),
            hex.slice(10, 16).join("")
        ].join("-");
    }

    isEmpty(value: any): boolean {
        if (value === 0) {
            return false;
        }
        if (value === null || value === undefined) {
            return true;
        }
        if (typeof value === "string" && value.trim() === "") {
            return true;
        }
        if (Array.isArray(value) && value.length === 0) {
            return true;
        }
        if (typeof value === "object" && Object.keys(value).length === 0) {
            return true;
        }
        return false;
    }

    getInnerWidth(): number {
        if (
            typeof window !== "undefined" &&
            typeof window.innerWidth === "number"
        ) {
            return window.innerWidth;
        }

        const uniApi = (globalThis as {
            uni?: {
                getSystemInfoSync?: () => {
                    windowWidth?: number;
                };
            };
        }).uni;

        if (typeof uniApi?.getSystemInfoSync === "function") {
            const systemInfo = uniApi.getSystemInfoSync();
            return systemInfo.windowWidth ?? 375;
        }

        return 375;
    }

    pxToRpx(px: number): number {
        const windowWidth = this.getInnerWidth();
        return math.calculate(`${px} * 750 / ${windowWidth}`);
    }

    rpxToPx(rpx: number): number {
        const windowWidth = this.getInnerWidth();
        return math.calculate(`${rpx} * ${windowWidth} / 750`);
    }

    sortJsonByKey(
        json: Record<string, unknown>
    ): Record<string, unknown> {
        const arr: string[] = [];
        for (const key in json) {
            arr.push(key);
        }
        arr.sort();
        const newJson: Record<string, unknown> = {};
        for (let i = 0; i < arr.length; i++) {
            newJson[arr[i]] = json[arr[i]];
        }
        return newJson;
    }

    firstLetterUpper(str: string): string {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    readableDistance(m: number): { unit: string; num: string } {
        let m2 = m + "";
        m2 = m2.substring(m2.indexOf(".") + 1);

        let result = {
            unit: "m",
            num: m2
        };

        if (m >= 1000) {
            const km = m / 1000;
            let km2 = km.toFixed(2) + "";
            const aa = km2.substring(km2.indexOf(".") + 1);
            if (parseInt(aa) <= 10) {
                km2 = km2.substring(0, km2.indexOf("."));
            }
            result = {
                unit: "km",
                num: km2
            };
        }
        return result;
    }

    readableDistanceReadMode(m: number): string {
        const distance = this.readableDistance(m);
        return distance.num + distance.unit;
    }

    readableStorage(
        storage: number
    ): { unit: string; num: string } {
        let storage2 = storage + "";
        storage2 = storage2.substring(storage2.indexOf(".") + 1);

        const result = {
            unit: "B",
            num: storage2
        };

        if (storage >= 1024 * 1024 * 1024 * 1024) {
            const tb = storage / (1024 * 1024 * 1024 * 1024);
            let tb2 = tb.toFixed(2) + "";
            const aa = tb2.substring(tb2.indexOf(".") + 1);
            if (parseInt(aa) <= 10) {
                tb2 = tb2.substring(0, tb2.indexOf("."));
            }
            return {
                unit: "TB",
                num: tb2
            };
        }

        if (storage >= 1024 * 1024 * 1024) {
            const gb = storage / (1024 * 1024 * 1024);
            let gb2 = gb.toFixed(2) + "";
            const aa = gb2.substring(gb2.indexOf(".") + 1);
            if (parseInt(aa) <= 10) {
                gb2 = gb2.substring(0, gb2.indexOf("."));
            }
            return {
                unit: "GB",
                num: gb2
            };
        }

        if (storage >= 1024 * 1024) {
            const mb = storage / (1024 * 1024);
            let mb2 = mb.toFixed(2) + "";
            const aa = mb2.substring(mb2.indexOf(".") + 1);
            if (parseInt(aa) <= 10) {
                mb2 = mb2.substring(0, mb2.indexOf("."));
            }
            return {
                unit: "MB",
                num: mb2
            };
        }

        if (storage >= 1024) {
            const kb = storage / 1024;
            let kb2 = kb.toFixed(2) + "";
            const aa = kb2.substring(kb2.indexOf(".") + 1);
            if (parseInt(aa) <= 10) {
                kb2 = kb2.substring(0, kb2.indexOf("."));
            }
            return {
                unit: "KB",
                num: kb2
            };
        }

        return result;
    }

    readableStorageReadMode(storage: number): string {
        const readable = this.readableStorage(storage);
        return readable.num + readable.unit;
    }

    deepCopy(json: any): any {
        return JSON.parse(JSON.stringify(json));
    }

    async copyText(text: string): Promise<boolean> {
        const globalObject = globalThis as typeof globalThis & {
            uni?: {
                setClipboardData?: (options: {
                    data: string;
                    success?: () => void;
                    fail?: () => void;
                }) => void;
                hideToast?: () => void;
            };
        };

        const uniApi:any = globalObject.uni;

        if (typeof uniApi?.setClipboardData === "function") {
            return new Promise<boolean>(resolve => {
                uniApi.setClipboardData({
                    data: text,
                    success: () => {
                        uniApi.hideToast?.();
                        resolve(true)
                    },
                    fail: () => {
                        uniApi.hideToast?.();
                        resolve(false)
                    }
                });
            });
        }

        if (
            typeof navigator !== "undefined" &&
            typeof navigator.clipboard?.writeText === "function"
        ) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch {
                return false;
            }
        }

        if (
            typeof document !== "undefined" &&
            typeof document.createElement === "function"
        ) {
            const textarea = document.createElement("textarea");

            textarea.value = text;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";

            document.body.appendChild(textarea);
            textarea.select();

            try {
                return document.execCommand("copy");
            } catch {
                return false;
            } finally {
                document.body.removeChild(textarea);
            }
        }

        return false;
    }
}
