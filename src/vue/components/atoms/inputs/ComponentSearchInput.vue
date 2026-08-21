<template>
    <div class="search-bar">
        <i class="fa-solid fa-magnifying-glass"/>
        <LazyInput class="search-input" type="text" 
        :placeholder="placeholder || useUiKitLocalization('inputs.search')" 
        @lazy-input="emits('lazyInput', $event)" />
    </div>
</template>

<script setup lang="ts">
import { useUiKitLocalization } from '../../../../js';
import LazyInput from './LazyInput.vue';

const props = defineProps({
    placeholder: String
});

const emits = defineEmits({
    lazyInput: (text: string) => true
});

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
    
    .search-input {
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