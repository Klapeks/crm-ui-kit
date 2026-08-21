<template>
    <input :type="type || 'text'"
    :placeholder="placeholder"
    @input="onInput($event)">
</template>

<script setup lang="ts">
import { PropType } from 'vue';


const props = defineProps({
    type: String as PropType<"text" | "number" | "email" | "password">,
    placeholder: String,
});


let _timeout = undefined as any;
const onInput = (event: any) => {
    clearTimeout(_timeout);
    _timeout = setTimeout(() => {
        emits('lazyInput', (event?.target as HTMLInputElement)?.value || '');
    }, 500);
}

const emits = defineEmits({
    lazyInput: (text: string) => true
});

</script>

<style scoped lang="scss">

</style>