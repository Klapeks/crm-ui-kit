<template>
    <input :type="type || 'text'" ref="input"
    :placeholder="placeholder" @input="onInput($event)">
</template>

<script setup lang="ts">
import { PropType, useTemplateRef } from 'vue';


const props = defineProps({
    type: String as PropType<"text" | "number" | "email" | "password">,
    placeholder: String,
    lazyTimeout: Number
});

const htmlInput = useTemplateRef('input');

let _timeout = undefined as any;
const onInput = (event: any) => {
    clearTimeout(_timeout);
    _timeout = setTimeout(() => {
        emits('lazyInput', (event?.target as HTMLInputElement)?.value || '');
    }, props.lazyTimeout || 500);
}

defineExpose({ 
    getValue(): string | undefined {
        return htmlInput.value?.value;
    }
});

const emits = defineEmits({
    lazyInput: (text: string) => true
});

</script>

<style scoped lang="scss">

</style>