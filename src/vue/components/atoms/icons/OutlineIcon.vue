<template>
    <div class="outline-icon" 
    :style="'width: ' + (size || 38) + 'px'">
        <slot />
    </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';

const props = defineProps({
    size: [Number, String] as PropType<number | string>
})
</script>

<style scoped lang="scss">

.outline-icon {
    position: relative;
    aspect-ratio: 1 / 1;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    border-radius: var(--border-radius);
    color: var(--current-color);
    overflow: hidden;
    border: 0.5px solid var(--current-color);
    &::after {
        content: '';
        position: absolute;
        top: 0; left: 0;
        width: 100%;
        height: 100%;
        background-color: var(--current-color);
        opacity: 0.1;
        border-radius: var(--border-radius);
        z-index: 0;
    }
}
</style>