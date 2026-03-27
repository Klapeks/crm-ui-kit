import { directives } from "./hooks/directives/directives";

export const vueBigWashKit = {
    init(vueApp: any) {
        directives.enableAll(vueApp);
    }
}