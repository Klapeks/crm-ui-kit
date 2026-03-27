import { PropType, Ref, ref } from "vue";


export function vueRequired<T extends PropType<any>>(type: T) {
    return { type, required: true } as { type: T, required: true };
}
export function vueRequiredObject<T>() {
    return vueRequired(Object as PropType<T>);
}
export function vuePromised<T>(promise: Promise<T> | (() => Promise<T>)) {
    const _result: Ref<T | undefined> = ref();
    if (typeof promise == 'function') promise = promise();
    if (!promise.then) _result.value = promise as any;
    else promise.then((data) => _result.value = data);
    return _result;
}
export function quietAssertNever<T>(never: never, defaultValue: T): T {
    console.error(new Error("Never assered: " + JSON.stringify(never)));
    return defaultValue;
}

// export const utils = {
// }