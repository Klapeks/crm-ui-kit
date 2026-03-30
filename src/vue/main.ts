import { swalUtils } from "../js";
import { useSonner } from "./components/big/sonner";
import { directives } from "./hooks/directives/directives";
import { BigWashUiKitOptions, setBigWashUiKitOptions } from "./options";

export const vueBigWashKit = {
    init(vueApp: any, options: BigWashUiKitOptions) {
        setBigWashUiKitOptions(options);
        directives.enableAll(vueApp);

        swalUtils.toast = (title, type, args) => {
            // if (!timeMs) timeMs = notificationsUtils.timeMs({ type }); // TODO
            useSonner().addToast({
                title, type,
                description: args?.description,
                duration: args?.timeMs || 4000,
            });
        }
    }
}