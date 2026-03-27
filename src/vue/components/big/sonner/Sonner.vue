<template>
    <div class="sonner flex" :style="{ 
        gap: sonner.gap + 'px',
        '--start-y': px(props.marginTop ?? 10)
    }">
        <SonnerToast v-for="(toast, index) in sonner.toasts" 
        :key="toast.id" :toast="<any>toast" 
        :index="sonner.toasts.size - index - 1"/>
    </div>
</template>

<script setup lang="ts">
import { useSonner } from './sonner.store';
import SonnerToast from './SonnerToast.vue';

const sonner = useSonner();

const props = defineProps({
    marginTop: [Number, String]
})

const px = (value: number | string) => {
    if (typeof value === 'string') {
        if (value.endsWith('px')) return value;
    }
    return value + 'px';
}

</script>

<style scoped lang="scss">
</style>