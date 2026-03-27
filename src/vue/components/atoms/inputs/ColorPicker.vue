<template>
    <input type="color" class="color-picker" 
    :value="colorUtils.toHex(color)"
    @input="changeColor($event)">
</template>

<script setup lang="ts">
// :value="hex(selectedRole)"
import { defineComponent } from 'vue';
import { colorUtils, HexColor } from '../../../../js';
import { vueRequired } from '../../../utils';

const props = defineProps({
    color: vueRequired(Number),
});

function changeColor(event: any) {
    if (event?.target) event = event.target.value as HexColor;
    emits('setColor', colorUtils.toRGBInt(event));
}

const emits = defineEmits({
    setColor: (color: number) => true
});
</script>

<style scoped lang="scss">
.color-picker {
    width: 100px;
    height: 100px;
}
</style>