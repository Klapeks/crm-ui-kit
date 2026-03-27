import Swal from "sweetalert2";
import { bigFrontUtils } from "../../utils";


export const swalUtils = {
    swalAsk(options: {
        title: string,
        text: string,
        buttonType?: 'deny' | 'confirm'
        buttonText: string,
        confirm: () => any
        // focusCancel?:
    }) {
        if (!options.buttonType) options.buttonType = 'confirm';
        Swal.fire({
            icon: "question",
            title: options.title,
            html: options.text,
            showCancelButton: true,
            cancelButtonText: "Повернутися",
            showDenyButton: options.buttonType === 'deny',
            showConfirmButton: options.buttonType === 'confirm',
            confirmButtonText: options.buttonType === 'confirm' ? options.buttonText : undefined,
            denyButtonText: options.buttonType === 'deny' ? options.buttonText : undefined,
            focusCancel: options.buttonType == 'deny'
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
        return Swal.fire('Помилка', bigFrontUtils.errorOf(error), 'error');
    },
    toast(title: string, type: "success" | "error" | "warning" | "info", args?: {
        timeMs?: number, description?: string
    }) {
        // redefined in vue
    }
}