<template>
    <div class="statistic-card component" :class="cardType"
    :style="{ '--icon-box-size': boxSize ? (boxSize + 'px') : undefined }">

        <template v-if="cardType == 'icon-right'">
            <div class="info flex">
                <h1>{{ amount }}</h1>
                <p class="text">{{ text }}</p>
            </div>
            <BoxIconWrapper :icon="icon" :icon-size="iconSize"
            :icon-color="iconColor" :icon-style="iconStyle">
                <template v-slot:icon>
                    <slot name="icon"></slot>
                </template>
            </BoxIconWrapper>
        </template>

        <template v-if="cardType == 'icon-start'">
            <div class="top-info inline">
                <BoxIconWrapper :icon="icon" :icon-size="iconSize"
                :icon-color="iconColor" :icon-style="iconStyle">
                    <template v-slot:icon>
                        <slot name="icon"></slot>
                    </template>
                </BoxIconWrapper>
                <h1>{{ amount }}</h1>
            </div>
            <div class="subinfo">
                <p class="text">{{ text }}</p>
            </div>
        </template>

        <div class="fullsize-beautiful-bottom-border"></div>
        <div class="fullsize-overlay-color" :class="{ disabled: !active }"></div>
    </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import BoxIconWrapper from '../icons/BoxIconWrapper.vue';
import IconImage from '../icons/IconImage.vue';
import { vueRequired } from '../../../utils';

export default defineComponent({
    components: { IconImage, BoxIconWrapper },
    props: {
        cardType: {
            type: String as PropType<"icon-right" | "icon-start">,
            default: "icon-right"
        },
        amount: vueRequired([String, Number]),
        text: vueRequired(String),
        active: Boolean,
        
        icon: String,
        iconSize: [ String, Number ],
        boxSize: [ String, Number ],
        iconColor: String,
        iconStyle: [String, Object],
    }
});
</script>

<style scoped lang="scss">
.statistic-card {
    position: relative;
    padding: 15px;
    align-items: center;
    
    &.icon-right {
        padding-top: 12px;
        display: grid;
        grid-template-columns: 1fr var(--icon-box-size, 40px);
        gap: var(--gap, 20px);
        min-width: 200px;
        .subinfo { gap: 5px; }
    }

    .info .text, .subinfo .text {
        opacity: 0.8;
        white-space: pre;
    }

}
</style>