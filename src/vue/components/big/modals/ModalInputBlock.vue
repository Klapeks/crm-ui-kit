<template>
    <div class="modal-input-block"
    :style="style" :class="$props.class"
    @click="$emit('click', $event)">
        <label :for="input">{{ label }}<span v-if="markAsImportant" class="red-text-color">*</span>:
            <span v-if="markAsNotImportant" class="not-important">(не обовʼязково)</span>
            <slot name="label"/>
        </label>
        <template v-if="input">
            <input :type="inputType || 'text'" :id="input"
            :name="input" :placeholder="placeholder"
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
    },
    data: () => ({}),
    mounted() {},
    computed: {},
    methods: {},
    emits: {
        input: (event: InputEvent) => true,
        click: (event: MouseEvent) => true
    }
});
</script>

<style scoped lang="scss">
@import './ModalInputBlock.scss';
</style>