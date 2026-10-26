
type Callback = (...args: any[]) => any;
export class EventEmitter {
    private handlers = new Map<string, Callback[]>();

    emit(event: string, ...args: any[]) {
        const events = this.handlers.get(event);
        if (!events) return;
        events.forEach(e => e(...args));
    }
    on(event: string, cb: Callback) {
        return this.addListener(event,cb);
    }
    addListener(event: string, cb: Callback) {
        let events = this.handlers.get(event) || [];
        if (events.includes(cb)) return;
        events.push(cb);
        this.handlers.set(event, events);
    }
    removeListener(event: string, cb: Callback) {
        let events = this.handlers.get(event);
        if (!events) return;
        events = events.filter(c => c != cb);
        if (!events?.length) this.handlers.delete(event);
        else this.handlers.set(event, events);
    }
    removeAllListeners(event: string) {
        this.handlers.delete(event);
    }
}

export const globalEmitter = new EventEmitter();
export const globalEmmitter = globalEmitter;