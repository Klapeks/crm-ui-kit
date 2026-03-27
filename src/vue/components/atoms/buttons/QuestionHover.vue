<template>
    <div class="question-hover">
        <i class="question-icon fa-regular fa-circle-question"
        :style="{ fontSize: size ? sizeIt(size) : undefined }"></i>
        <div class="hoverable-element component">
            <p v-if="text">{{ text }}</p>
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">

const props = defineProps({
    text: String,
    size: [String, Number]
});

const sizeIt = (size: number | string) => {
    size = size.toString();
    if (+size) return size + 'px';
    return size;
}

</script>

<style scoped lang="scss">
@import '../../../../../functions.scss';

.question-hover {
    position: relative;
    cursor: pointer;
    .question-icon {
        opacity: 0.3;
    }
    .hoverable-element {
        position: absolute;
        width: 220px;
        top: 0;
        left: 0;
        pointer-events: none;
        @include unselectable();
        transform: translateX(calc(-50% + 8px)) translateY(calc(-100% - 10px));

        font-size: 14px;
        background-color: var(--current-color, var(--main-color));
        color: white;
        padding: 10px;
        > * { z-index: 1; }

        opacity: 0;
        transition: opacity 200ms;

        &::after {
            content: '';
            position: absolute;
            z-index: 0;
            // background-color: red;
            background-color: inherit;
            width: 20px;
            height: 20px;
            bottom: -4px;
            left: 50%;
            transform: translateX(-50%) rotateZ(45deg);
        }

        &::v-deep(ul) {
            padding-left: 15px; 
            margin-top: -8px;
        }
    }
    &:hover .hoverable-element {
        opacity: 1;
    }
}
</style>