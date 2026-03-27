<template>
    <div class="center-page">
        <div class="center-page-container component" :style="style">
            <p class="title" v-if="title">{{ title }}</p>
            <slot/>
            <!-- TODO -->
            <!-- <ThemeLang style="margin-top: 20px;"/> -->
        </div>
        <slot name="out"/>
    </div>
</template>

<script lang="ts">
import { defineComponent, PropType, StyleValue } from 'vue';

export default defineComponent({
    name: "CenterPage",
    props: { 
        title: String,
        style: [Object, String, Array] as PropType<StyleValue>
    },
});
</script>

<style lang="scss">
.center-page {
    position: absolute;
    left: 0;
    top: 0;
    width: 100vw;
    min-height: 100dvh;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
    padding: 15px 0;
    
    background-color: var(--background-color);
    // z-index: 100;

    .center-page-container {
        width: 450px;
        max-width: calc(100vw - 25px);
        padding: 20px;
        
        .title {
            font-size: 22px;
            text-align: center;
            margin-bottom: 20px;
        }
        button {
            min-height: 35px;
        }
        // input, button {
        //     padding: 7px 10px;
        //     font-size: 18px;
        //     min-height: 35px;
        // }
    }
}
</style>