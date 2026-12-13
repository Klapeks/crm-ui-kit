import Swal from "sweetalert2";
import { bigFrontUtils } from "../../utils";
import { useUiKitLocalization } from "../../../options";


export const swalUtils = {
    swalEditText(options: {
        text: string,
        defaultValue?: string | number,
        confirm: (value: string) => Promise<void> | void
    }) {
        Swal.fire({
            title: options.text,
            input: "text",
            inputValue: options.defaultValue?.toString() || "",

            showConfirmButton: true,
            showCancelButton: true,
            cancelButtonText: useUiKitLocalization('modal.cancel'),
            confirmButtonText: useUiKitLocalization('modal.save-edit'),
        }).then(async (result) => {
            if (!result.isConfirmed) return;
            await options.confirm(result.value || '');
        }).catch(err => {
            swalUtils.swalError(err);
        });
    },
    swalAsk(options: {
        title: string,
        text?: string | null,
        buttonType?: 'deny' | 'confirm',
        width?: 'auto' | `${number}px` | null,
        buttonText: string,
        warnMessage?: string,
        confirm: () => any
        // focusCancel?:
    }) {
        if (!options.buttonType) options.buttonType = 'confirm';
        Swal.fire({
            icon: "question",
            title: options.title,
            html: options.text || undefined,
            showCancelButton: true,
            width: options.width || undefined,
            cancelButtonText: useUiKitLocalization('modal.cancel'),
            showDenyButton: options.buttonType === 'deny',
            showConfirmButton: options.buttonType === 'confirm',
            confirmButtonText: options.buttonType === 'confirm' ? options.buttonText : undefined,
            denyButtonText: options.buttonType === 'deny' ? options.buttonText : undefined,
            focusCancel: options.buttonType == 'deny',
            didOpen() {
                if (options.warnMessage) {
                    Swal.showValidationMessage(options.warnMessage);
                }
            },
        }).then(async (result) => {
            if (result.isConfirmed) {
                await options.confirm();
            }
            if (result.isDenied) {
                await options.confirm();
            }
        }).catch(err => {
            swalUtils.swalError(err);
        })
    },
    swalError(error: any) {
        return Swal.fire(useUiKitLocalization('modal.error'),
            bigFrontUtils.errorOf(error), 'error');
    },
    toast(title: string, type: "success" | "error" | "warning" | "info", args?: {
        timeMs?: number, description?: string
    }) {
        // redefined in vue
        if ((globalThis as any).swalToast) {
            (globalThis as any).swalToast(title, type, args);
            return;
        }
        console.warn("Toast message is not redefined :(");
    }
}