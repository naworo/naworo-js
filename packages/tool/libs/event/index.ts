import type {
    EventHandler,
    IToolEventService
} from "./service/IToolEventService";
import { ToolEventServiceImpl } from "./service/impl/ToolEventServiceImpl";

export type { EventHandler };

class EventManager implements IToolEventService {
    impl: IToolEventService = new ToolEventServiceImpl();

    setImpl(impl: IToolEventService): void {
        this.impl = impl;
    }

    on<T = unknown>(
        eventName: string,
        handler: EventHandler<T>
    ): () => void {
        return this.impl.on(eventName, handler);
    }

    once<T = unknown>(
        eventName: string,
        handler: EventHandler<T>
    ): () => void {
        return this.impl.once(eventName, handler);
    }

    off<T = unknown>(
        eventName: string,
        handler?: EventHandler<T>
    ): void {
        this.impl.off(eventName, handler);
    }

    emit<T = unknown>(
        eventName: string,
        payload?: T
    ): void {
        this.impl.emit(eventName, payload);
    }

    clear(eventName?: string): void {
        this.impl.clear(eventName);
    }

    has(eventName: string): boolean {
        return this.impl.has(eventName);
    }

    listenerCount(eventName: string): number {
        return this.impl.listenerCount(eventName);
    }
}

const eventManager: IToolEventService = new EventManager();

export default eventManager;
