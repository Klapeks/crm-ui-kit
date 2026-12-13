import { notificationsUtils, swalUtils } from "../js";
import { useSonner } from "./components/big/sonner";
import { directives } from "./hooks/directives/directives";

export const vueCrmUiKit = {
    init(vueApp: any) {
        directives.enableAll(vueApp);

        swalUtils.toast = (title, type, args) => {
            useSonner().addToast({
                title, type,
                description: args?.description,
                duration: args?.timeMs || notificationsUtils.timeMs({ type }) || 4000,
            });
        }
        (globalThis as any).swalToast = swalUtils.toast;
    }
}