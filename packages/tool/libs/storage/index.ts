import type { StorageDomain } from "./domain/StorageDomain";
import type { IToolStorageService } from "./service/IToolStorageService";
import { StorageServiceImpl } from "./service/impl/ToolStorageServiceImpl";

class StorageManager implements IToolStorageService {
    impl: IToolStorageService = new StorageServiceImpl();

    setImpl(impl: IToolStorageService): void {
        this.impl = impl;
    }

    getKeyName(key: string): string {
        return this.impl.getKeyName(key);
    }

    getType(value: any): string {
        return this.impl.getType(value);
    }

    set(key: string, value: any, expireInMs?: number): void {
        this.impl.set(key, value, expireInMs);
    }

    setEx(key: string, value: any, expireInMs: number): void {
        this.impl.setEx(key, value, expireInMs);
    }

    remove(key: string): void {
        this.impl.remove(key);
    }

    getDomain(key: string): StorageDomain | null {
        return this.impl.getDomain(key);
    }

    get(key: string): any | null {
        return this.impl.get(key);
    }

    clearExpired(): void {
        this.impl.clearExpired();
    }

    addLock(key: string, expireInMs: number): void {
        this.impl.addLock(key, expireInMs);
    }

    isLocked(key: string): boolean {
        return this.impl.isLocked(key);
    }

    lock(key: string, expireInMs: number): boolean {
        return this.impl.lock(key, expireInMs);
    }

    unlock(key: string): void {
        this.impl.unlock(key);
    }

    getKeysByPrefix(prefix: string): string[] {
        return this.impl.getKeysByPrefix(prefix);
    }

    getByPrefix(prefix: string): Record<string, StorageDomain> {
        return this.impl.getByPrefix(prefix);
    }

    removeByPrefix(prefix: string): void {
        this.impl.removeByPrefix(prefix);
    }

    getAll(): Record<string, StorageDomain> {
        return this.impl.getAll();
    }

    getKeys(): string[] {
        return this.impl.getKeys();
    }
}

const storageManager: IToolStorageService = new StorageManager();

export default storageManager;
