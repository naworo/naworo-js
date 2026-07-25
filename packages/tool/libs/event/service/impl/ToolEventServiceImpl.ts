import type {
    EventHandler,
    IToolEventService
} from "../IToolEventService";
import adaptation from "../../../adaptation";

type UniEventApi = {
    $on(eventName: string, handler: EventHandler): void;
    $once?(eventName: string, handler: EventHandler): void;
    $off(eventName: string, handler?: EventHandler): void;
    $emit(eventName: string, payload?: unknown): void;
};

type HandlerRecord = {
    original: EventHandler;
    wrapped: EventHandler;
};

let isUniapp = adaptation.isUniapp();

export class ToolEventServiceImpl implements IToolEventService {
    private listeners = new Map<string, Set<HandlerRecord>>();

    on<T = unknown>(
        eventName: string,
        handler: EventHandler<T>
    ): () => void {
        const normalizedEventName =
            this.normalizeEventName(eventName);

        const existingHandlers =
            this.listeners.get(normalizedEventName);
        const duplicatedHandler = [...(existingHandlers || [])]
            .find(record => record.original === handler);

        if (duplicatedHandler) {
            return () => {
                this.off(normalizedEventName, handler);
            };
        }

        const wrappedHandler: EventHandler = payload => {
            handler(payload as T);
        };

        const handlerRecord: HandlerRecord = {
            original: handler as EventHandler,
            wrapped: wrappedHandler
        };

        const handlers =
            existingHandlers || new Set<HandlerRecord>();
        handlers.add(handlerRecord);
        this.listeners.set(normalizedEventName, handlers);

        if (isUniapp) {
            uni.$on(normalizedEventName, wrappedHandler);
        }

        return () => {
            this.off(normalizedEventName, handler);
        };
    }

    once<T = unknown>(
        eventName: string,
        handler: EventHandler<T>
    ): () => void {
        const normalizedEventName =
            this.normalizeEventName(eventName);

        const wrappedHandler: EventHandler<T> = payload => {
            this.off(normalizedEventName, wrappedHandler);
            handler(payload);
        };

        return this.on(normalizedEventName, wrappedHandler);
    }

    off<T = unknown>(
        eventName: string,
        handler?: EventHandler<T>
    ): void {
        const normalizedEventName =
            this.normalizeEventName(eventName);
        const handlers = this.listeners.get(normalizedEventName);

        if (!handlers) {
            return;
        }


        if (!handler) {
            if (isUniapp) {
                handlers.forEach(record => {
                    uni.$off(normalizedEventName, record.wrapped);
                });
            }
            this.listeners.delete(normalizedEventName);
            return;
        }

        const handlerRecord = [...handlers].find(
            record => record.original === handler
        );

        if (!handlerRecord) {
            return;
        }

        if (isUniapp && uni) {
            uni.$off(normalizedEventName, handlerRecord.wrapped);
        }

        handlers.delete(handlerRecord);

        if (handlers.size === 0) {
            this.listeners.delete(normalizedEventName);
        }
    }

    emit<T = unknown>(
        eventName: string,
        payload?: T
    ): void {
        const normalizedEventName =
            this.normalizeEventName(eventName);

        if (isUniapp) {
            uni.$emit(normalizedEventName, payload);
            return;
        }

        const handlers = this.listeners.get(normalizedEventName);
        if (!handlers || handlers.size === 0) {
            return;
        }

        [...handlers].forEach(record => {
            record.wrapped(payload);
        });
    }

    clear(eventName?: string): void {
        if (eventName === undefined) {
            [...this.listeners.keys()].forEach(name => {
                this.off(name);
            });
            return;
        }

        this.off(eventName);
    }

    has(eventName: string): boolean {
        return this.listenerCount(eventName) > 0;
    }

    listenerCount(eventName: string): number {
        const handlers = this.listeners.get(
            this.normalizeEventName(eventName)
        );

        return handlers?.size || 0;
    }


    private normalizeEventName(eventName: string): string {
        const normalizedEventName = eventName.trim();

        if (!normalizedEventName) {
            throw new Error("eventName must not be blank");
        }

        return normalizedEventName;
    }
}
