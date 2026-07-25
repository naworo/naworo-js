import type { StorageDomain } from "../../domain/StorageDomain";
import type { IToolStorageService } from "../IToolStorageService";
import adaptation from "../../../adaptation";

let storageMap: Record<string, any> = {};
let isUniapp = adaptation.isUniapp();
let naworoStorage = {
    setItem(key: string, value: string): void {
        if (isUniapp) {
            uni.setStorageSync(key, value);
            return;
        }
        if(typeof localStorage !== "undefined" && localStorage){
            localStorage.setItem(key, value);
            return;
        }
        storageMap[key] = value;
    },
    getItem(key: string): string | null {
        if (isUniapp) {
            return uni.getStorageSync(key);
        }
        if(typeof localStorage !== "undefined" && localStorage){
            return localStorage.getItem(key);
        }
        return storageMap[key] || null;
    },
    removeItem(key: string): void {
        if (isUniapp) {
            uni.removeStorageSync(key);
            return;
        }
        if(typeof localStorage !== "undefined" && localStorage){
            localStorage.removeItem(key);
            return;
        }
        delete storageMap[key];
    },
    length(): number {
        if (isUniapp) {
            return uni.getStorageInfoSync().keys.length;
        }
        if(typeof localStorage !== "undefined" && localStorage){
            return localStorage.length;
        }
        return storageMap.length;
    },
    key(index: number): string | null {
        if (isUniapp) {
            return uni.getStorageInfoSync().keys[index];
        }
        if(typeof localStorage !== "undefined" && localStorage){
            return localStorage.key(index);
        }
        return storageMap.key(index);
    }
}


export class StorageServiceImpl implements IToolStorageService {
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

        naworoStorage.setItem(keyName, JSON.stringify(storage));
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

        naworoStorage.setItem(keyName, JSON.stringify(storage));
    }

    remove(key: string): void {
        const keyName = this.getKeyName(key);
        naworoStorage.removeItem(keyName);
    }

    getDomain(key: string): StorageDomain | null {
        const keyName = this.getKeyName(key);
        const storageStr = naworoStorage.getItem(keyName);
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
        for (let i = 0; i < naworoStorage.length(); i++) {
            const key = naworoStorage.key(i);
            if (key && key.startsWith("APP_STORAGE:")) {
                const storage = this.getDomain(
                    key.replace("APP_STORAGE:", "")
                );
                if (!storage) {
                    naworoStorage.removeItem(key);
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
        for (let i = 0; i < naworoStorage.length(); i++) {
            const key = naworoStorage.key(i);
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
        for (let i = 0; i < naworoStorage.length(); i++) {
            const key = naworoStorage.key(i);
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
        for (let i = 0; i < naworoStorage.length(); i++) {
            const key = naworoStorage.key(i);
            if (key && key.startsWith("APP_STORAGE:")) {
                keys.push(key.replace("APP_STORAGE:", ""));
            }
        }
        return keys;
    }
}
