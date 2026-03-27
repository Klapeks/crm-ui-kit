import { defineStore } from "pinia";


export interface ToastOptions {
    title: string,
    type: "success" | "error" | "warning" | "info",
    description?: string,
    duration?: number,
}

export class Toast {

    static lastId = 0;

    readonly id: number;
    private options: ToastOptions;
    private _timeout: any = undefined;
    height: number = 0;
    htmlElement: HTMLElement | undefined;

    constructor(options: ToastOptions) {
        this.id = ++Toast.lastId;
        this.options = options;
    }
    get type() {
        return this.options.type;
    }
    get colorClass() {
        switch (this.options.type) {
            case "info": return 'info-color';
            case "success": return 'success-color';
            case "warning": return 'warning-color';
            case "error": return 'danger-color';
            default: return 'info-color';
        }
    }
    get icon() {
        switch (this.options.type) {
            case "info": return 'fa-circle-info';
            case "success": return 'fa-circle-check';
            case "warning": return 'fa-triangle-exclamation';
            case "error": return 'fa-circle-exclamation';
            default: return 'fa-circle-info';
        }
    }
    get title() {
        return this.options.title;
    }
    get description() {
        return this.options.description;
    }

    calcY() {
        const store = useSonner();
        let y = 0;
        for (let toast of store.reversedToasts) {
            if (toast.id == this.id) break;
            y += toast.height + store.gap;
        }
        return y;
    }
    hiddenY(index: number) {
        const store = useSonner();
        return store.firstBottom - this.height + (index * store.hiddenMargin * 0.95);
    }

    getOptions() {
        return this.options;
    }
    
    startTimeout() {
        this.stopTimeout();
        if (this.options.duration) {
            if (this.options.duration == Infinity) return;
            if (this.options.duration >= 999_999_999) return;
        }
        this._timeout = setTimeout(() => {
            this.destroy();
        }, this.options.duration || 3000);
    }
    stopTimeout() {
        clearTimeout(this._timeout);
    }
    hasTimeout() {
        return Boolean(this._timeout);
    }

    destroy() {
        this.stopTimeout();
        useSonner().toasts.delete(this);
    }
}


export const useSonner = defineStore('sonner', {
    state: () => ({
        toasts: new Set<Toast>(),
        isHovering: false,
        gap: 15,
        hiddenMargin: 10
    }),
    getters: {
        reversedToasts(state): Toast[] {
            return [...state.toasts].reverse() as Toast[];
        },
        firstBottom(state): number {
            const toast = this.reversedToasts[0];
            if (!toast) return 0;
            return toast.calcY() + toast.height;
        }
    },
    actions: {
        addToast(options: ToastOptions) {
            const toast = new Toast(options);
            this.toasts.add(toast);
            toast.startTimeout();
            return toast;
        },
        onMouseHover() {
            this.stopTimeouts();
            this.isHovering = true;
        },
        onMouseLeave() {
            this.startTimeouts();
            this.isHovering = false;
        },

        stopTimeouts() {
            for (let toast of this.toasts) {
                toast.stopTimeout();
            }
        },
        startTimeouts() {
            for (let toast of this.toasts) {
                toast.startTimeout();
            }
        }   
    }
});