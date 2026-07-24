import type { StorageDomain } from "../../../../domain/StorageDomain";
import type { IStorageService } from "../IStorageService";

function ensureLocalStorage(): void {
    if (typeof localStorage !== "undefined") {
        return;
    }

    const uniApi = (globalThis as any).uni;

    if (uniApi) {
        (globalThis as any).localStorage = {
            getItem(key: string): string | null {
                const value = uniApi.getStorageSync(key);
                return value === undefined || value === null || value === ""
                    ? null
                    : String(value);
            },

            setItem(key: string, value: string): void {
                uniApi.setStorageSync(key, value);
            },

            removeItem(key: string): void {
                uniApi.removeStorageSync(key);
            },

            clear(): void {
                uniApi.clearStorageSync();
            },

            key(index: number): string | null {
                const keys: string[] =
                    uniApi.getStorageInfoSync().keys || [];

                return keys[index] ?? null;
            },

            get length(): number {
                const keys: string[] =
                    uniApi.getStorageInfoSync().keys || [];

                return keys.length;
            }
        };
        return;
    }

    const storageData = new Map<string, string>();

    (globalThis as any).localStorage = {
        getItem(key: string): string | null {
            return storageData.get(key) ?? null;
        },

        setItem(key: string, value: string): void {
            storageData.set(key, String(value));
        },

        removeItem(key: string): void {
            storageData.delete(key);
        },

        clear(): void {
            storageData.clear();
        },

        key(index: number): string | null {
            return Array.from(storageData.keys())[index] ?? null;
        },

        get length(): number {
            return storageData.size;
        }
    };
}

export class StorageServiceImpl implements IStorageService {
    constructor() {
        ensureLocalStorage();
    }

    getKeyName(key: string): string {
        return `APP_STORAGE:${key}`;
    }

    getType(value: any): string {
        if (value === null) {
            return "null";
        }
        if (value === undefined) {
            return "undefined";
        }
        if (value === "") {
            return "string";
        }
        if (value instanceof Array) {
            return "array";
        }
        if (value instanceof Object) {
            return "object";
        }
        if (value instanceof Function) {
            return "function";
        }
        if (!isNaN(value)) {
            return "number";
        }
        return typeof value;
    }

    set(key: string, value: any, expireInMs?: number): void {
        if (expireInMs) {
            this.setEx(key, value, expireInMs);
            return;
        }

        const keyName = this.getKeyName(key);
        const timeOfStore = Date.now();
        const storage: StorageDomain = {
            value,
            type: this.getType(value),
            timeOfStore,
            expired: false
        };

        localStorage.setItem(keyName, JSON.stringify(storage));
    }

    setEx(key: string, value: any, expireInMs: number): void {
        const keyName = this.getKeyName(key);
        const timeOfStore = Date.now();
        const timeOfExpire = timeOfStore + expireInMs;
        const storage: StorageDomain = {
            value,
            type: this.getType(value),
            timeOfStore,
            timeOfExpire,
            expired: true
        };

        localStorage.setItem(keyName, JSON.stringify(storage));
    }

    remove(key: string): void {
        const keyName = this.getKeyName(key);
        localStorage.removeItem(keyName);
    }

    getDomain(key: string): StorageDomain | null {
        const keyName = this.getKeyName(key);
        const storageStr = localStorage.getItem(keyName);
        if (!storageStr) {
            return null;
        }

        const storage: StorageDomain = JSON.parse(storageStr);
        if (
            storage.expired &&
            storage.timeOfExpire &&
            Date.now() > storage.timeOfExpire
        ) {
            this.remove(key);
            return null;
        }

        return storage;
    }

    get(key: string): any | null {
        const storage = this.getDomain(key);
        if (!storage) {
            return null;
        }

        return storage.value;
    }

    clearExpired(): void {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith("APP_STORAGE:")) {
                const storage = this.getDomain(
                    key.replace("APP_STORAGE:", "")
                );
                if (!storage) {
                    localStorage.removeItem(key);
                }
            }
        }
    }

    addLock(key: string, expireInMs: number): void {
        if (!expireInMs) {
            expireInMs = 1000 * 60 * 5;
        }

        const lockKey = `LOCK:${key}`;
        this.setEx(lockKey, true, expireInMs);
    }

    isLocked(key: string): boolean {
        const lockKey = `LOCK:${key}`;
        const storage = this.getDomain(lockKey);
        return !!storage;
    }

    lock(key: string, expireInMs: number): boolean {
        if (this.isLocked(key)) {
            return false;
        }

        this.addLock(key, expireInMs);
        return true;
    }

    unlock(key: string): void {
        const lockKey = `LOCK:${key}`;
        this.remove(lockKey);
    }

    getKeysByPrefix(prefix: string): string[] {
        const keys: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(`APP_STORAGE:${prefix}`)) {
                keys.push(key.replace("APP_STORAGE:", ""));
            }
        }
        return keys;
    }

    getByPrefix(prefix: string): Record<string, StorageDomain> {
        const result: Record<string, StorageDomain> = {};
        const keys = this.getKeysByPrefix(prefix);
        for (const key of keys) {
            const storage = this.getDomain(key);
            if (storage) {
                result[key] = storage;
            }
        }
        return result;
    }

    removeByPrefix(prefix: string): void {
        const keys = this.getKeysByPrefix(prefix);
        for (const key of keys) {
            this.remove(key);
        }
    }

    getAll(): Record<string, StorageDomain> {
        const result: Record<string, StorageDomain> = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith("APP_STORAGE:")) {
                const storage = this.getDomain(
                    key.replace("APP_STORAGE:", "")
                );
                if (storage) {
                    result[key.replace("APP_STORAGE:", "")] = storage;
                }
            }
        }
        return result;
    }

    getKeys(): string[] {
        const keys: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith("APP_STORAGE:")) {
                keys.push(key.replace("APP_STORAGE:", ""));
            }
        }
        return keys;
    }
}
