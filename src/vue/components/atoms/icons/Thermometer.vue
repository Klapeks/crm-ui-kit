<template>
    <div class="thermometer" :style="style()">
        <div class="thin"><div class="temperature"/></div>
        <div class="big">
            <p class="temperature">{{ temperature }}<span>&deg;C</span></p>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: "Thermometer",
    props: {
        temperature: { type: [String, Number], required: true },
        maximum: { type: [String, Number], default: 40 },
        height: { type: [String, Number], default: 300 },
        bigsize: { type: [String, Number], default: 80 },
        fontSize: { type: [String, Number], default: 16 },
    },
    methods: {
        style(): string {
            let str = '';
            const thinHeight = (+this.height) - (+this.bigsize);
            let temperatureRatio = (+this.temperature) / (+this.maximum);
            if (temperatureRatio > 1) temperatureRatio = 1;
            if (temperatureRatio < 0.01) temperatureRatio = 0.01;
            if (temperatureRatio > 0.9) {
                str += '--temperature-border: 15px;';
            }
            temperatureRatio *= thinHeight;
            str += `--font-size: ${this.fontSize}px;`;
            str += `--thin-height: ${thinHeight}px;`;
            str += `--big-size: ${this.bigsize}px;`;
            str += `--temperature-margin: ${thinHeight-temperatureRatio}px;`;
            str += `--temperature-height: ${temperatureRatio+10}px;`;
            return str;
        }
    }
})
</script>

<style scoped lang="scss">
.thermometer {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-size: var(--font-size);
    .thin {
        background-color: rgba(0, 0, 0, 0.2);
        height: var(--thin-height);
        width: 25px;
        border-top-left-radius: 15px;
        border-top-right-radius: 15px;
        .temperature {
            position: absolute;
            width: 25px;
            height: var(--temperature-height);
            margin-top: var(--temperature-margin);
            background-color: var(--red-color);
            border-top-left-radius: var(--temperature-border, 5px);
            border-top-right-radius: var(--temperature-border, 5px);
            span { white-space: nowrap; }
        }
    }
    .big {
        background-color: var(--red-color);
        width: var(--big-size);
        height: var(--big-size);
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: default;
        border-radius: 100%;
        color: white;
        p { z-index: 2; }
        span {
            margin-left: 3px;
            font-size: calc(var(--font-size) / 1.2);
            white-space: nowrap;
        }
        &::before {
            position: absolute;
            content: '';
            width: var(--big-size);
            height: var(--big-size);
            padding: 3px;
            border: 2px solid var(--red-color);
            border-radius: 50%;
            clip-path: polygon(50% 50%, 80% 0, 100% 0, 100% 100%, 0 100%, 0 0, 20% 0);
        }
    }
}
</style>