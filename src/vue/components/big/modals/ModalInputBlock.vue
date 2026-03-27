<template>
    <div class="modal-input-block" v-if="input" 
    :style="style" :class="$props.class"
    @click="$emit('click', $event)">
        <label :for="input">{{ label }}:</label>
        <input :type="inputType || 'text'" :id="input"
        :name="input" :placeholder="placeholder"
        @input="$emit('input', $event as any)">
    </div>
    <div class="modal-input-block" v-else 
    :style="style" :class="$props.class"
    @click="$emit('click', $event)">
        <p class="label">{{ label }}:</p>
        <p v-if="info">{{ info }}</p>
        <slot/>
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