<template>
    <div class="file-uploader flex-center" :class="{ 'in-drag': inDrag }">
    <!-- @dragenter="dragenter" @dragleave="dragleave" @dragend="dragend"> -->
        <i class="fa-light" :class="[{
            'fa-bounce': inDrag
        }, icon || 'fa-file-arrow-up']"
        :style="iconSize ? 'font-size: ' + iconSize + 'px' : undefined"/>

        <div class="flex">
            <p class="text" v-if="inputFile?.name">{{ inputFile?.name }}</p>
            <template v-else>
                <p class="text" v-if="label.trim()">{{ label }}</p>
                <slot />
            </template>
        </div>

        <input type="file" class="file-input" ref="input"
        @dragenter="dragenter" @dragend="dragend"
        @dragleave="dragleave" @change="change">
    </div>
</template>

<script setup lang="ts">
import { defineComponent, ref } from 'vue';

const props = defineProps({
    label: {
        type: String,
        default: 'Upload file'
    },
    icon: String,
    iconSize: [Number, String]
})

const inDrag = ref(false);
const inputFile = ref<File>()

function dragenter() {
    inDrag.value = true;
}
function dragleave() {
    inDrag.value = false;
}
function dragend() {
    inDrag.value = false;
}
// input(event: any) {
//     this.inDrag = false;
//     console.log('event', event);
//     alert('sus');
// },
function change(event: any) {
    inDrag.value = false;
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];
    inputFile.value = file;
    console.log(file);
    emits('change', file);
}
defineExpose({
    getFile: () => inputFile.value
});

const emits = defineEmits({
    change: (file: File | undefined | null) => true
});
</script>

<style scoped lang="scss">
.file-uploader {
    // background-color: #fbb;
    padding: 20px 15px;
    position: relative;
    gap: 15px;
    
    border-radius: var(--component-border-radius);
    border: 4px dashed var(--text-color);
    overflow: hidden;

    cursor: pointer;
    background-color: transparent;
    transition: 100ms background-color;
    i { font-size: 64px; }

    &:hover, &.in-drag {
        background-color: rgba(120, 120, 120, 0.15);
    }

    input.file-input {
        outline: none;
        border: none;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        // opacity: 0;
        cursor: pointer;
        &::-webkit-file-upload-button, &::file-selector-button {
            display: none;
        }
        opacity: 0;
    }
}
</style>