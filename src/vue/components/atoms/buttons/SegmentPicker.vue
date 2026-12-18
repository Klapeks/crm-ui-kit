<template>
    <div :style="styles()" 
    :class="{ 
        'segment-picker': !justInlineButtons,
        'segment-picker-just-buttons': !justInlineButtons,
        'comp': type == 'component', 
        'input-like': type == 'input', 
        'column-icon': buttonColumnDirection,
        'inline gap-10': justInlineButtons
    }">
        <div v-for="(value, index) of values" 
        :key="'segment-' + index" 
        @click="$emit('select', index)"
        :class="{
            'segment-value': !justInlineButtons,
            'button opacity text-color': justInlineButtons  && index != selected,
            'button solid': justInlineButtons && index == selected,
        }">
            <IconImage v-if="icons?.[index]" 
            :icon="icons[index]" :size="iconSizes?.[index]"/>
            <i v-if="value.startsWith('fa')" :class="value"/>
            <p v-else>{{ value }}</p>
        </div>
        <div v-if="!justInlineButtons" class="active"><div/></div>
    </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import IconImage from '../icons/IconImage.vue';

export default defineComponent({
    name: "SegmentPicker",
    components: { IconImage },
    setup: () => ({}),
    props: {
        selected: { type: Number, required: true },
        values: {
            type: Array as PropType<string[] | readonly string[]>,
            required: true
        },
        icons: Array as PropType<string[]>,
        iconSizes: Array as PropType<(number | undefined)[]>,
        xPadding: {
            type: [Number, String],
            default: 15
        },
        type: String as PropType<"default" | "component" | "input">,
        buttonColumnDirection: Boolean,
        justInlineButtons: Boolean
    },
    data: () => ({}),
    mounted() {
    },
    computed: {},
    methods: {
        styles() {
            return `
            --amount: ${this.values.length};
            --x-padding: ${this.xPadding}px;
            --selected: ${this.selected}
            `;
        }
    },
    emits: {
        select: (index: number) => true
    }
});
</script>

<style scoped lang="scss">
@import '../../../../../functions.scss';

.segment-picker-just-buttons {
    .button {
        min-height: 35px;
    }
}

.segment-picker {
    position: relative;
    display: grid;
    grid-template-columns: repeat(var(--amount), 1fr);
    grid-template-rows: 1fr;
    background-color: rgba(125,125,125,0.3);
    // background-color: var(--background-color);
    border-radius: var(--border-radius);
    box-shadow: inset 0 2px 3px 0 rgba(0, 0, 0, 0.1);
    @include unselectable();
    @include noblink();
    overflow: hidden;
    
    .active {
        position: absolute;
        width: calc(100% / var(--amount));
        height: 100%;
        // background-color: var(--component-color);
        margin-left: calc(var(--selected) * 100% / var(--amount));
        transition: margin-left 150ms ease-in-out;
        pointer-events: none;
        > div {
            margin: var(--active-margin, 2px);
            border-radius: calc(var(--border-radius) - 1px);
            background-color: var(--none-color);
            width: calc(100% - (var(--active-margin, 2px) * 2));
            height: calc(100% - (var(--active-margin, 2px) * 2));
        }
    }
    .segment-value {
        position: relative;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: var(--segment-picker-text-gap, 10px);
        padding: 5px var(--x-padding);
        text-align: center;
        > * { z-index: 1; }
        cursor: pointer;
        &:not(:first-child)::before {
            content: '';
            position: absolute;
            height: var(--pimpa-height, 15px);
            width: var(--pimpa-width, 2px);
            background-color: var(--pimpa-color, rgba(100, 100, 100, 0.1));
            left: calc(var(--pimpa-width, 2px) / -2);
            border-radius: var(--pimpa-width, 2px);
        }
    }

    &.comp {
        background-color: var(--component-color);
        box-shadow: var(--component-shadow);
        border-radius: var(--component-border-radius);
        .active > div {
            background-color: rgba(150,150,150,0.2);
        }
        // background-color: var(--dark-background-color);
    }
    &.input-like {
        background-color: var(--background-color);
        .active > div {
            background-color: var(--component-color)
        }
    }

    &.column-icon {
        .segment-value {
            flex-direction: column;
            gap: 5px;
        }
    }
}
</style>