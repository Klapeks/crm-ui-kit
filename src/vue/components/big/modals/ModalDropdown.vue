<template>
    <div class="modal-dropdown" :class="{open: isOpen}"
    :style="minWidth ? `min-width: ${minWidth}px` : undefined">
        <button class="dropdown-toggle button" 
        :style="buttonStyle" @click="toggleDropdown">
            <p>{{ text(selected) }}</p>
            <i class="fa-regular fa-chevron-down arrow"/>
        </button>
        <div class="dropdown-menu" v-if="values"
        :style="maxHeight ? `max-height: ${maxHeight}px` : undefined">
            <div v-if="nullValue" @click="$emit('select', null)"
            class="dropdown-option">{{ text(null) }}</div>

            <div v-for="value in values" class="dropdown-option"
            @click="$emit('select', value)">{{ text(value) }}</div>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { onFirstRandomClick } from '../../../../js';

export default defineComponent({
    props: {
        selected: {
            type: [Object, String, Number, Array] as PropType<any>
        },
        values: [Array] as PropType<any[]>,
        nullValue: Boolean,
        textParser: Function as PropType<(value: any) => string>,
        hideArrow: Boolean,
        minWidth: [String, Number],
        maxHeight: [String, Number],
        buttonStyle: String
    },
    data: () => ({
        isOpen: false,
    }),
    methods: {
        text(value: any) {
            if (!this.textParser) return value; 
            return this.textParser(value);
        },
        toggleDropdown() {
            if (this.isOpen) {
                this.isOpen = false;
                return;
            }
            this.isOpen = true;
            onFirstRandomClick(() => {
                this.isOpen = false;
            }, 50)
        },
    },
    emits: {
        select: (value: any) => true
    }
});
</script>

<style scoped lang="scss">
@import '../../../../../functions.scss';

.modal-dropdown {
    position: relative;
    .dropdown-toggle {
        display: block;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        width: 100%;
        background-color: rgba(130, 130, 130, 0.15);
        color: var(--text-color);
        @include hoverable(100ms, 0.1, var(--text-color));
        transition: 150ms;

        > p { 
            white-space: pre;
            text-align: left;
        }
        
//   background-image: linear-gradient(0deg, #0001, #0000 99%);
        .arrow {
            transition: 150ms;
            font-size: 12px;
        }
    }
    &.open .dropdown-toggle {
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
        
        .arrow {
            transform: rotateZ(-180deg);
        }
    }

    .dropdown-menu {
        position: absolute;
        display: none;
        text-align: start;
        width: 100%;
        z-index: 2;
        background-color: var(--component-color);
        border-bottom-left-radius: var(--border-radius);
        border-bottom-right-radius: var(--border-radius);
        overflow-x: hidden;
        overflow-y: auto;
        @include scrollable(4px);
        // background-color: rgba(85, 85, 85, 0.2);
        // backdrop-filter: blur(5px);
        box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.2);
        .dropdown-option {
            padding: 5px 10px;
            cursor: pointer;
            white-space: pre;
            // text-shadow: 0 0 5px rgba(0, 0, 0, 1);

            background-color: rgba(130, 130, 130, 0.15);
            border-top: 1px solid rgba(130, 130, 130, 0.2);

            @include hoverable(0, 0.1, var(--text-color));
            @include unselectable();
        }
    }
    &.open .dropdown-menu {
        display: block;
    }
}


</style>