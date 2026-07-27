import { PropType, reactive, Ref, ref, UnwrapRef } from "vue";
import { bigFrontUtils } from "../../js";


export function quietAssertNever<T>(never: never, defaultValue: T): T {
    console.error(new Error("Never assered: " + JSON.stringify(never)));
    return defaultValue;
}

export function vueRequired<T extends PropType<any>>(type: T) {
    return { type, required: true } as { type: T, required: true };
}
export function vueRequiredObject<T>() {
    return vueRequired(Object as PropType<T>);
}

/** Automatically calls callback on mount and saves to ref that returns */
export function vuePromised<T>(promise: Promise<T> | (() => Promise<T>)) {
    const _result: Ref<T | undefined> = ref();
    if (typeof promise == 'function') promise = promise();
    if (!promise.then) _result.value = promise as any;
    else promise.then((data) => _result.value = data);
    return _result;
}

/** Automatically calls callback on mount and saves to ref with states: loading, error, result; 
 * with possibility to redo request with .reload() */
export function vuePromisedWithStates<T>(callback: () => Promise<T>) {
    const reactiveObject: {
        loading: boolean,
        error: string | null,
        result: T | null,
        reload: () => Promise<T>
    } = reactive({
        loading: true,
        error: null,
        result: null,
        reload: async (): Promise<T> => {
            reactiveObject.loading = true;
            try {
                const result: T = await callback();
                reactiveObject.result = result;
                reactiveObject.loading = false;
                return result;
            } catch (err) {
                reactiveObject.loading = false;
                reactiveObject.error = bigFrontUtils.errorOf(err);
                throw err;
            }
        }
    });
    reactiveObject.reload();
    return reactiveObject;
}

// export const utils = {
// }