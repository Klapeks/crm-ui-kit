import { useUiKitLocalization } from "../options";

export interface INotification {
    id: string | number,
    title: string,
    type: "success" | "error" | "warning" | "info",
    content?: string | undefined | null,
    timeMs?: number | undefined | null,
    showComponentOnPage?: boolean | undefined | null,
    createdAt: Date | string | number
}

export const notificationsUtils = {
    timePassed(notification: INotification, timeNow?: number) {
        if (!timeNow) timeNow = Date.now();
        const notifTime = new Date(notification.createdAt);
        let time = Math.floor((timeNow - notifTime.getTime()) / 1000);
        if (time < 0) return useUiKitLocalization('time.future') + "??? " + time;
        if (time < 60) return useUiKitLocalization('time.now');
        time = Math.floor(time / 60);
        if (time < 60) return time + ' ' + useUiKitLocalization('time.minutes-ago');
        time = Math.floor(time / 60);
        if (time < 24) return time + ' ' + useUiKitLocalization('time.hours-ago');
        return notifTime.toLocaleString("uk-UA");
    },
    timeMs(notification: Pick<INotification, "type">): number {
        switch (notification.type) {
            case "info": return 3_000;
            case "success": return 3_000;
            case "warning": return 10_000;
            case "error": return 999_999_999;
            default: return 5_000;
        }
    },
    colorOf(notification: Pick<INotification, "type">) {
        switch (notification.type) {
            case "info": return 'info-color';
            case "success": return 'success-color';
            case "warning": return 'warning-color';
            case "error": return 'danger-color';
            default: return 'info-color';
        }
    },
    iconOf(notification: Pick<INotification, "type">) {
        switch (notification.type) {
            case "info": return 'fa-circle-info';
            case "success": return 'fa-circle-check';
            case "warning": return 'fa-triangle-exclamation';
            case "error": return 'fa-circle-exclamation';
            default: return 'fa-circle-info';
        }
    },
    name(notification: Pick<INotification, "type">) {
        switch (notification.type) {
            case "info": return useUiKitLocalization('notifications.info');
            case "success": return useUiKitLocalization('notifications.success');
            case "warning": return useUiKitLocalization('notifications.warning');
            case "error": return useUiKitLocalization('notifications.error');
            default: return notification.type;
        }
    },
}