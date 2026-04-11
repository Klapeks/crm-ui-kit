<template>
    <div v-if="customIcon" class="icon-image div-icon-image"
    :style="{
        '--size': (size || 28) + 'px',
        backgroundImage: `url('${customIcon.imageUrl}')`,
        backgroundPosition: customIcon.backgroundPosition,
        backgroundSize: customIcon.backgroundSizeMultiplier 
            ? `calc(var(--size) * ${customIcon.backgroundSizeMultiplier})`
            : undefined,
        borderRadius: customIcon.borderRadiusPercentage 
            ? `calc(var(--size) * ${customIcon.borderRadiusPercentage})`
            : undefined,
    }"/>

    <i v-else-if="icon.startsWith('fa')" class="icon-image"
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
import { CustomIconOptions, customIcons } from '../../../../js';

export default defineComponent({
    name: "IconImage",
    props: {
        icon: { type: String, required: true },
        size: [ Number, String ],
        color: String
    },
    components: { SvgIcon },
    computed: {
        customIcon(): CustomIconOptions | null {
            if (!this.icon.startsWith('custom:')) return null;
            return customIcons.getIcon(this.icon);
        }
    }
});
</script>

<style scoped lang="scss">
.div-icon-image {
    min-width: var(--size);
    min-height: var(--size);
    max-width: var(--size);
    max-height: var(--size);
}
</style>