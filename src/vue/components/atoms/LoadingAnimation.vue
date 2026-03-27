<template>
    <div class="loading-animation">
        <div class="circle"></div>
        <div class="circle"></div>
        <div class="circle"></div>
    </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.loading-animation {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    .circle {
        width: 7px;
        height: 7px;
        background-color: var(--main-oriented-text-color);
        border-radius: 50%;
        animation: circle .5s alternate infinite ease;
        animation-delay: -.3s;
    }
    .circle:nth-child(2) {
        left:45%;
        animation-delay: -.15s;
    }
    .circle:nth-child(3) {
        left:auto;
        right:15%;
        animation-delay: 0s;
    }
}
@keyframes circle {
    0% { margin-top: 20px; }
    100% { margin-top: -10px; }
}
</style>