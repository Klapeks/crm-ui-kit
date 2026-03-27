<template>
    <div class="context-menu component" 
    :class="content" :style="style">
        <slot/>
    </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';

export default defineComponent({
    components: {},
    setup: () => ({}),
    props: {
        element: Object as PropType<any>,
        position: {
            type: String as PropType<"bottom" | "right">,
            default: "bottom"
        },
        content: {
            type: String as PropType<"buttons" | "info">,
            default: "buttons"
        }
    },
    data: () => ({
        style: 'opacity: 0;'
    }),
    computed: {},
    mounted() {
        if (!this.element) return;
        const rect1 = (this.element as HTMLElement).getBoundingClientRect();
        const rect2 = (this.$el as HTMLElement).getBoundingClientRect();
        if (this.position == 'bottom') {
            let left = rect1.x;
            // console.log(rect1.x, '+',rect2.width,'>=?', document.body.clientWidth)
            if (rect1.x + rect2.width >= document.body.clientWidth) {
                left = document.body.clientWidth - rect2.width;
            }
            this.style = `left: ${left}px; top: ${rect1.y+rect1.height}px;`;
        } else if (this.position == 'right') {
            let left = rect1.x + rect1.width;
            this.style = `left: ${left}px; top: ${rect1.y}px;`;
        }
    },
    methods: {},
    emits: {}
});
</script>

<style scoped lang="scss">
.context-menu {
    position: fixed;
    display: flex;
    flex-direction: column;
    align-items: unset;
    justify-content: flex-start;
    text-align: start;

    padding: 5px;
    opacity: 1;
    cursor: default;
    white-space: nowrap;
    background-color: #EFEFEF;
    color: #000;

    &.info { padding: 10px; }
    &.buttons::v-deep(button) {
        background-color: transparent;
        color: #000;
        text-align: start;
        display: flex;
        flex-direction: row;
        align-items: center;
        &.has-sub-menu {
            padding-right: 30px;
        }
        &.has-sub-menu::after {
            content: '>';
            position: absolute;
            right: 10px;
        }
    }
    &::v-deep(hr) { margin: 4px 0; }
}
</style>