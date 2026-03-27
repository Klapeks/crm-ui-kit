<template>
    <div class="svg-icon" :style="style()"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: "SvgIcon",
    props: {
        icon: { type: String, required: true },
        color: { type: String, default: 'var(--text-color)' },
        size: { type: [Number, String], default: 20 }
    },
    methods: {
        style() {
            let icon = this.icon;
            if (!icon.startsWith('/')) {
                icon = '/assets/icons/'+icon;
                if (!icon.includes('.')) icon += '.svg';
            }
            let size = this.size;
            if (typeof size == 'string') {
                if (+size) size += 'px';
            } else size = size + 'px'
            return `
                --icon: url(${icon});
                --color: ${this.color};
                --size: ${size};
            `;
            // if (this.icon.startsWith('/')) return this.icon;
            // let icon = '/assets/icons/'+this.icon;
            // if (!icon.includes('.')) icon += '.svg';
            // return icon;
        }
    }
});
</script>

<style scoped lang="scss">
.svg-icon {
    position: relative;
    background-color: var(--color);
    width: var(--size);
    height: var(--size);
    mask-image: var(--icon);
    mask-position: center;
    mask-repeat: no-repeat;
    mask-size: cover;
}
</style>