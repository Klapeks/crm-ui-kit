import Swal from "sweetalert2"
import { useUiKitLocalization } from "../../../options"



export const showJSONStateModal = (jsonState: any) => {
    if (typeof jsonState == 'object') {
        jsonState = JSON.stringify(jsonState, undefined, 4);
    }
    Swal.fire({
        title: "Dev State Viewer",
        html: `
            <div style="
                background-color: rgba(0,0,0,0.1); 
                border-radius: 8px;
                padding: 10px;
                text-align: left; 
                font-size: 12px;
            ">
                <pre>${jsonState}</pre>
            </div>
        `,
        customClass: {
            popup: "show-overflow"
        },
        width: 'auto',
        
        showCancelButton: true,
        showConfirmButton: false,
        cancelButtonText: useUiKitLocalization('modal.cancel'),
    });
}