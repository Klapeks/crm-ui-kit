<template>
    <div class="size-changer" :class="{ horizontal }"
    @mousedown="mousedown"></div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    components: {},
    setup: () => ({}),
    props: {
        horizontal: Boolean
    },
    data: () => ({
        lastPosition: [0,0]
    }),
    computed: {},
    mounted() {},
    methods: {
        mousemove(e: MouseEvent) {
            this.$emit('change', e.pageX - this.lastPosition[0], 
                    e.pageY - this.lastPosition[1]);
            this.lastPosition[0] = e.pageX;
            this.lastPosition[1] = e.pageY;
        },
        mouseup(e: MouseEvent) {
            console.log('mouse up')
            document.removeEventListener('mousemove', this.mousemove);
            document.removeEventListener('mouseup', this.mouseup);
            this.$emit('toggleOverlay', false);
        },
        mousedown(e: MouseEvent) {
            e.preventDefault();
            this.lastPosition = [e.pageX, e.pageY];
            document.addEventListener('mousemove', this.mousemove);
            document.addEventListener('mouseup', this.mouseup);
            this.$emit('toggleOverlay', true);
        },
    },
    emits: {
        change: (dx: number, dy: number) => true,
        toggleOverlay: (show: boolean) => true
    }
});
</script>

<style scoped lang="scss">
.size-changer {
    width: 5px;
    height: 30px;
    border-radius: 10px;
    background-color: rgba(150,150,150,0.5);
    cursor: col-resize;
    &.horizontal {
        width: 30px;
        height: 5px;
        cursor: row-resize;
    }
}
</style>