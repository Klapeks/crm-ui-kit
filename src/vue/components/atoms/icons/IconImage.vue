<template>
    <i v-if="icon.startsWith('fa')" class="icon-image"
    :class="icon.includes(' ') ? icon : ('fa-regular '+icon)" 
    :style="{ fontSize: size && (size+'px'), color }"/>

    <SvgIcon class="icon-image"
    v-else-if="icon.endsWith('.svg') || !icon.includes('/')"
    :icon="icon" :size="size" :color="color"/>

    <img v-else :src="icon" class="icon-image" 
    :style="{ height: size && (size+'px') }">
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import SvgIcon from './SvgIcon.vue';

export default defineComponent({
    name: "IconImage",
    props: {
        icon: { type: String, required: true },
        size: [ Number, String ],
        color: String
    },
    components: { SvgIcon }
});
</script>