<template>
    <div class="modal-input-block"
    :style="style" :class="$props.class"
    @click="$emit('click', $event)">
        <label :for="input">{{ label }}<slot name="label"/><span 
            v-if="markAsImportant" class="red-text-color">*</span>:
            <span v-if="markAsNotImportant" class="not-important">({{ 
            useUiKitLocalization('modal.edit-not-important') }})</span>
        </label>
        <template v-if="input">
            <input :type="inputType || 'text'" :id="input"
            :name="input" :placeholder="placeholder"
            :autocomplete="autocomplete"
            @input="$emit('input', $event as any)">
        </template>
        <template v-else>
            <p v-if="info">{{ info }}</p>
            <slot/>
        </template>
    </div>
    <p class="error-label">{{ error }}</p>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { useUiKitLocalization } from '../../../../js';

export default defineComponent({
    name: "ModalInputBlock",
    setup: () => ({}),
    props: {
        label: { type: String, required: true },
        class: String,
        input: String,
        inputType: String as PropType<"text" | "number">, 
        info: String,
        error: String,
        style: [String, Object],
        placeholder: String,
        markAsImportant: Boolean,
        markAsNotImportant: Boolean,
        autocomplete: String,
    },
    data: () => ({}),
    mounted() {},
    computed: {},
    methods: {
        useUiKitLocalization
    },
    emits: {
        input: (event: InputEvent) => true,
        click: (event: MouseEvent) => true
    }
});
</script>

<style scoped lang="scss">
@import './ModalInputBlock.scss';
</style>