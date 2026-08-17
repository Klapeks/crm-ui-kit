<template>
    <div class="search-bar">
        <i class="fa-solid fa-magnifying-glass"/>
        <input type="text" @input="onInput($event)"
        :placeholder="placeholder || useUiKitLocalization('inputs.search')" >
    </div>
</template>

<script setup lang="ts">
import { useUiKitLocalization } from '../../../../js';

const props = defineProps({
    placeholder: String
});

const emits = defineEmits({
    lazyInput: (text: string) => true
});

let _timeout = undefined as any;
const onInput = (event: any) => {
    clearTimeout(_timeout);
    _timeout = setTimeout(() => {
        emits('lazyInput', (event?.target as HTMLInputElement)?.value || '');
    }, 500);
}

</script>

<style scoped lang="scss">
.search-bar {
    position: relative;
    display: flex;
    align-items: center;
    gap: 5px;

    background-color: var(--component-color);
    border-radius: var(--border-radius);
    box-shadow: var(--component-shadow);

    i {
        position: absolute;
        left: 15px;
        opacity: 0.5;
    }
    
    input {
        outline: none;
        border: none;
        background-color: transparent;
        color: var(--text-color);
        font-size: 16px;
        margin: 0;
        padding: 8px 10px;
        padding-left: 40px;
        width: 100%;
    }
}
</style>