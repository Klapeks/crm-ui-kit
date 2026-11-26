<template>
    <div class="question-hover">
        <i class="question-icon fa-regular fa-circle-question"
        :style="{ fontSize: size ? sizeIt(size) : undefined }"></i>
        <div class="hoverable-element component"
        :style="[contentStyle, contentWidth ? {
            '--content-width': sizeIt(contentWidth)
        } : undefined]">
            <p v-if="text">{{ text }}</p>
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">

const props = defineProps({
    text: String,
    size: [String, Number],
    contentStyle: String,
    contentWidth: [String, Number]
});

const sizeIt = (size: number | string) => {
    size = size.toString();
    if (+size) return size + 'px';
    return size;
}

</script>

<style scoped lang="scss">
</style>