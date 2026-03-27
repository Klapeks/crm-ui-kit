<template>
    <div class="icon-wrapper flex-center"
    :style="{ '--icon-box-size': boxSize ? (boxSize + 'px') : undefined }">
        <div v-if="icon" class="box-icon opacity" >
            <IconImage :icon="icon" :size="iconSize || 20" 
            :color="iconColor" :style="iconStyle"/>
        </div>
        <slot name="icon" v-else></slot>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import IconImage from '../icons/IconImage.vue';

export default defineComponent({
    components: { IconImage },
    props: {
        icon: String,
        iconSize: [ String, Number ],
        boxSize: [ String, Number ],
        iconColor: String,
        iconStyle: [String, Object],
    },
});
</script>

<style scoped lang="scss">
@import '../../../../../functions.scss';

.icon-wrapper .box-icon, .icon-wrapper::v-deep(> img) {
    min-width: var(--icon-box-size, 40px);
    min-height: var(--icon-box-size, 40px);
    max-width: var(--icon-box-size, 40px);
    max-height: var(--icon-box-size, 40px);
    border-radius: var(--border-radius);
    pointer-events: none;
    @include unselectable();
}
</style>