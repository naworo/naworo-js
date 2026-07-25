export type EventHandler<T = unknown> = (payload: T) => void;

export interface IToolEventService {
    /**
     * 注册事件监听。
     *
     * @returns 取消当前监听的函数
     */
    on<T = unknown>(
        eventName: string,
        handler: EventHandler<T>
    ): () => void;

    /**
     * 注册只触发一次的事件监听。
     *
     * @returns 取消当前监听的函数
     */
    once<T = unknown>(
        eventName: string,
        handler: EventHandler<T>
    ): () => void;

    /**
     * 移除事件监听。
     *
     * 未传 handler 时，移除该事件下全部监听。
     */
    off<T = unknown>(
        eventName: string,
        handler?: EventHandler<T>
    ): void;

    /**
     * 发送事件。
     */
    emit<T = unknown>(
        eventName: string,
        payload?: T
    ): void;

    /**
     * 清空事件监听。
     *
     * 未传 eventName 时，清空全部监听。
     */
    clear(eventName?: string): void;

    /**
     * 判断事件是否存在监听器。
     */
    has(eventName: string): boolean;

    /**
     * 获取事件监听器数量。
     */
    listenerCount(eventName: string): number;
}
