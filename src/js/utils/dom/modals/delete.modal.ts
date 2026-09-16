import Swal from "sweetalert2"
import { swalUtils, useUiKitLocalization } from "../../../../js"

const YES_LIST = [ 
    "так", "да", "yes",
    "tak", "da", "йес",
    "nfr", "lf", "нус",
 ];

export interface DeleteModalOptions {
    titleAsk: string,
    titleAction: string,
    buttonText?: string,
    buttonColor?: string,
    warnMessage?: string
    confirmText: `i-understand-that-i-${string}` | 'no' | 'yes',
    confirmTextIgnoreCase?: boolean,
    confirmInputPlaceholder?: string
    delete(): Promise<any>,
    cancel?: () => any
}

export function fireAskModal(options: {
    titleAsk: string,
    warnMessage?: string
    buttonText?: string,
    run: () => any
}) {
    fireDeleteModal({
        titleAsk: options.titleAsk,
        titleAction: "----",
        buttonText: options.buttonText || 
            useUiKitLocalization('modal.ask-confirm'),
        buttonColor: "var(--main-color)",
        warnMessage: options.warnMessage,
        confirmText: 'no',
        async delete() {
            await options.run();
        },
    })
}

export function fireDeleteModal(options: DeleteModalOptions) {
    let inDeletion = false;
    let error = '';

    function renderHtmlContainer() {
        const container = Swal.getHtmlContainer() as HTMLDivElement;
        if (!inDeletion) {
            container.innerHTML = `
                <div>
                    <h2>${options.titleAsk}</h2>
                </div>
            `;
            return;
        }
        let orConfirmText = '';
        if (options.confirmText == 'yes') {
            orConfirmText = 'так';
        }
        let placeholder = '';
        if (!placeholder) placeholder = 'i-understa...';
        if (options.confirmText === 'yes') placeholder = '';
        if (typeof options.confirmInputPlaceholder === 'string') {
            placeholder = options.confirmInputPlaceholder || '';
        }

        const enterPrefix = options.confirmText === 'yes'
            ? useUiKitLocalization('modal.delete-enter.full')
            : useUiKitLocalization('modal.delete-enter.short');

        container.innerHTML = `
            <div class="flex-center">
                <h2 class="red-text-color">${options.titleAction}</h2>
                <div class="inline center-align" style="flex-wrap: nowrap;" v-gap="5">
                    <p>${enterPrefix}:</p>
                    ${ orConfirmText ? (
                        `<span class="badge-pill opacity red-color">${orConfirmText}</span> або `
                    ) : ''}
                    <span class="badge-pill opacity red-color">${options.confirmText}</span>
                </div>
                <input id="delete-input-confirm" autocomplete="off" 
                type="text" placeholder="${placeholder}" style="
                    width: 80%;
                    padding: 5px 10px; 
                    font-size: 16px;
                    outline: none;
                    border: none;
                    border-radius: var(--border-radius);
                    background-color: rgba(0,0,0,0.2);
                ">
                ${error ? `<p class="error red-text-color"
                style="margin-top: -5px; font-size: 14px">${error}</p>` : ''}
            </div>
        `;
        (container.querySelector("#delete-input-confirm") as HTMLInputElement)?.focus?.();
    }
    Swal.fire({
        icon: "question",
        html: ``,
        width: 'auto',
        customClass: {
            popup: "show-overflow"
        },
        allowOutsideClick: false,
        
        showCancelButton: true,
        showConfirmButton: false,
        showDenyButton: true,
        denyButtonColor: options.buttonColor,
        denyButtonText: options.buttonText 
            || useUiKitLocalization('modal.delete'),
        cancelButtonText: useUiKitLocalization('modal.cancel'),
        focusCancel: true,

        didOpen() {
            if (options.warnMessage) {
                Swal.showValidationMessage(options.warnMessage);
            }
            renderHtmlContainer();
        },
        preDeny: () => {
            error = '';
            if (options.confirmText == 'no') return;
            if (!inDeletion) {
                inDeletion = true;
                Swal.resetValidationMessage();
                renderHtmlContainer();
                return false;
            }
            const container = Swal.getHtmlContainer() as HTMLDivElement;
            const input = container.querySelector("#delete-input-confirm") as HTMLInputElement;

            let isCorrect = input.value.trim() == options.confirmText;
            if (!isCorrect && options.confirmText === 'yes') {
                if (YES_LIST.includes(input.value.trim().toLowerCase())) isCorrect = true
            }
            if (!isCorrect && options.confirmTextIgnoreCase) {
                isCorrect = input.value.trim().toLowerCase() == options.confirmText.toLowerCase();
            }

            if (!isCorrect) {
                error = useUiKitLocalization('modal.delete-incorrect');
                renderHtmlContainer();
                return false;
            }
        },
    }).then(async (result) => {
        if (result.isDenied) {
            await options.delete();
            return;
        }
        if (options.cancel) options.cancel();
    }).catch(err => {
        swalUtils.swalError(err);
    })
}