
// function writeText(input: HTMLInputElement) {
//     if (!input) return;
//     if (!input.parentElement?.classList.contains('label-input')) return;
//     const label = input.parentElement.querySelector('p.label');
//     if (!label) return;
//     if (input.value) label.classList.add("top")
//     else label.classList.remove("top");
// }
// document.addEventListener('input', (event) => {
//     writeText(event.target as any);
// })

export type ModalErrorStr<T extends string> = { 
    [key in T]?: string 
};

export type ModalErrorObj<T extends {
    [key: string]: any
}> = {
    [key in keyof T]?: string
};

export type Modaled<T> = (T & {$isNew?: boolean}) | undefined;

export const modalMethods = {
    modalHTML(): HTMLDivElement {
        return (this as any).$refs.modal.$refs.container;
    },
    getInput(id: string): HTMLInputElement {
        return this.modalHTML().querySelector(`#`+id)!;
    },
    getInputVal(id: string): string {
        return this.getInput(id)?.value;
    },
    setInput(id: string, text: string | number | undefined): void {
        const input = this.getInput(id);
        input.value = (text as any) || '';
        // writeText(input);
    },
    loadInputs<T extends {[key: string]: any}>(data: T | "new", keys: (keyof T)[]): void {
        if (data === 'new') return;
        for (let k of keys) {
            this.setInput(k as any, data[k]);
        }
    },
    hasError(): boolean {
        if (!(this as any).errors) return false;
        for (let v of Object.values((this as any).errors)) {
            if (v) return true;
        }
        return false;
    },
}
// export const modalMixin = {
//     methods: modalMethods
// }

export function openModal(this: any, id: any, ...args: any[]) {
    if (id && typeof id == 'object') {
        if ('value' in id) id = id.value;
        if ('open' in id) return id.open(...args);
        alert("Error while opening modal: invalid argumenet[0]: " + JSON.stringify(id));
        return;
    }
    return this.$refs[id].open(...args);
}