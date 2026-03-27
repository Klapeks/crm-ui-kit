import { ShallowRef } from "vue";

export function useInputs<T extends Element>(
    root: ShallowRef<T | null, T | null> 
    | Readonly<ShallowRef<T | null, T | null>>
) {
    const getInput = (id: string): HTMLInputElement | null => {
        return root?.value?.querySelector("#" + id) as any;
    }
    const setInputValue = (id: string, value: any) => {
        const input = getInput(id);
        if (input) input.value = value ?? '';
    }
    const getInputValue = (id: string) => {
        return getInput(id)?.value;
    }
    const isChecked = (id: string): boolean | null => {
        return getInput(id)?.checked ?? null;
    }

    return { 
        getInput, 
        getInputValue, 
        setInputValue, 
        isChecked 
    };
}