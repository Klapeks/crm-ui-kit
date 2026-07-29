<template>
    <p class="money">{{ Number(money) < 0 ? '-' : '' }}{{ Math.abs(money) | 0 }}<small
    >.{{ (Math.round(Math.abs(money) * 100) % 100).toString()
    .padStart(2, '0') }} {{ useUiKitLocalization('money.short') }}</small></p>
</template>

<script setup lang="ts">
import { useUiKitLocalization } from '../../../../js';
import { vueRequired } from '../../../utils';

const props = defineProps({
    money: vueRequired(Number),
});

</script>

<style scoped lang="scss">
.money {
    small {
        font-size: var(--small-font-size, 13px);
    }
}
</style>