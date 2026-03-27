import { domFileUtils } from "./dom/file.utils";
import { bits } from "./numbers-and-strings/bits";
import { numbersUtils } from "./numbers-and-strings/numbers.utils";
import { stringUtils } from "./numbers-and-strings/string.utils";

export function inlineSwitch<T extends string | number, K = string>(
    object: T, cases: { [key in T]: K } & { _default: K }
): K {
    return cases[object] || cases['_default'] || (object as any as K);
}

export const bigFrontUtils = {
    bits,
    stringUtils,
    numbersUtils,
    fileUtils: domFileUtils,

    sleep(ms: number): Promise<void> {
        return new Promise(resolve => {
            setTimeout(resolve, ms);
        })
    },
    errorOf(err: any, defaultMsg?: string): string {
        if (err.networkError) {
            const msg = err.networkError?.result?.errors[0]?.message;
            console.log('network error', msg);
            if (msg) return msg;
        }
        if (err.response) {
            if (err.response.data) {
                err = err.response.data;
            } else if (err.response.statusText) {
                err = err.response.statusText;
            }
        }
        if (Array.isArray(err)) err = err[0];
        if (typeof err === "string") return err;
        if (err.message) return err.message;
        if (err.error) return err.error;
        if (defaultMsg) return defaultMsg;
        return JSON.stringify(err);
    },
}