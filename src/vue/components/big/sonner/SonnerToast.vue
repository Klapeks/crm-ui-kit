<template>
    <div ref="toast" 
    class="sonner-toast opacity inline no-wrap center-align" 
    :class="[{
        collapsed: (!sonner.isHovering && index),
        overflowed: index > 5,
        animation: isAnimation,
    }, toast.colorClass]"
    :style="{
        '--shown-toast-y': toast.calcY() + 'px', 
        '--hidden-toast-y': toast.hiddenY(index) + 'px',
        '--toast-index': index
    }" 
    @mouseenter="sonner.onMouseHover()" 
    @mouseleave="sonner.onMouseLeave()">
        <div class="icon">
            <i class="fa-solid" :class="toast.icon"></i>
        </div>
        <div class="sonner-content flex">
            <div class="sonner-title">{{ toast.title }}</div>
            <div class="sonner-description">{{ toast.description }}</div>
        </div>
        <button @click="toast.destroy()"
        class="sonner-close button solid flex-center">
            <i class="fa-light fa-xmark"></i>
        </button>
    </div>
</template>

<script setup lang="ts">
import { vueRequired, vueRequiredObject } from '../../../utils';
import { Toast, useSonner } from './sonner.store';
import { onMounted, ref, useTemplateRef } from 'vue';

const sonner = useSonner();
const props = defineProps({
    toast: vueRequiredObject<Toast>(),
    index: vueRequired(Number)
});

const toastElement = useTemplateRef('toast');
const isAnimation = ref(true);

onMounted(() => {
    if (!toastElement.value) return;
    const height = toastElement.value.getBoundingClientRect().height;
    props.toast.height = height;
    props.toast.htmlElement = toastElement.value;
    setTimeout(() => {
        isAnimation.value = false;
    }, 100);
});

</script>

<style scoped lang="scss">

</style>