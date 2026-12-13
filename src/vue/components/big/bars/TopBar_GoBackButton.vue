<template>
    <button class="button component flex-start inline center-align gray-color" 
    v-gap="10" v-ripple @click="goBack">
        <IconImage icon="fa-solid fa-arrow-left" size="16" />
        <p v-if="!withoutText">{{ text || useUiKitLocalization('top-bar.go-back') }}</p>
    </button>
</template>

<script setup lang="ts">
import { getCrmUiKitOptions, useUiKitLocalization } from '../../../../js';
import { vueRequired } from '../../../utils';
import { IconImage } from '../../atoms';


const props = defineProps({
    to: vueRequired(String),
    text: String,
    withoutText: Boolean
});

function goBack() {
    getCrmUiKitOptions()?.routes.openRoute(props.to);
}


</script>

<style scoped lang="scss">

</style>