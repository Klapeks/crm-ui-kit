<template>
    <Teleport to="body">
        <div style="display: none;">
            <div class="modal-container" :id="props.id" ref="container"
            :style="[props.style || {}, style || {}]" :class="props.modalClass">
                <slot/>
            </div>
        </div>
    </Teleport>
</template>

<script lang="ts">
import { defineComponent, PropType, StyleValue } from 'vue';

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
export default defineComponent({
    name: "Modal",
    props: {
        props: {
            type: Object as PropType<ModalProps>,
            required: true
        },
        style: [String, Object] as PropType<StyleValue>
    },
});
</script>

<style scoped lang="scss">

</style>