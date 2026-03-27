import { PropType, StyleValue } from "vue";

export const modalProps = {
    id: String,
    style: [String, Object] as PropType<StyleValue>,
    modalClass: [String, Object] as PropType<any>
} as const;

export interface ModalProps {
    id?: string,
    style?: StyleValue,
    modalClass?: any
}