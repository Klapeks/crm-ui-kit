<template>
    <button @click="Swal.close()"
    class="delete-button component-button gray-color text-color">
        <i class="fa-light fa-xmark"></i>
    </button>
</template>

<script setup lang="ts">
import Swal from 'sweetalert2';
</script>

<style scoped lang="scss">
.delete-button {
    position: absolute;
    top: -20px;
    // left: -20px;
    right: -20px;
    aspect-ratio: 1 / 1;
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.5);

    font-size: 20px;
}
</style>