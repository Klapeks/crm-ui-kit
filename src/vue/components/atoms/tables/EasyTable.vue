<template>
    <table class="easy-table"
    :class="{ 'white-bordered': whiteBordered }">
        <!-- Header -->
        <thead>
            <tr class="table-head">
                <th v-for="(header, i) of headers" :key="i">{{ header }}</th>
                <slot name="headers"></slot>
            </tr>
        </thead>
        <!-- Singles -->
        <tbody>
            <tr v-for="(d1, i1) of data" :key="i1">
                <td v-for="(d2, i2) of d1" :key="`${i1}-${i2}`">{{ d2 }}</td>
            </tr>
            <slot />
            <slot name="body" />
        </tbody>
    </table>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { vueRequired } from '../../../utils';

const props = defineProps({
    headers: vueRequired(Array as PropType<string[]>),
    data: Array as PropType<any[][]>,
    whiteBordered: Boolean
})

</script>

<style scoped lang="scss">

.easy-table {
    position: relative;
    border-collapse: collapse;
    overflow: hidden;
    &::v-deep(tr:hover) {
        background-color: rgba(0,0,0,0.1);
    }
    &::after { 
        content: ''; 
        height: 5px;
        display: flex;
    }

    &.white-bordered::v-deep() {
        text-align: left;
        // width: 100%;
        th { white-space: nowrap; }
        th, td {
            padding: 5px 10px;
            border: 1px solid var(--gray-color);
            &.delete {
                text-align: center;
                max-width: 35px;
                white-space: nowrap;
            }
        }
        td.delete {
            cursor: pointer;
            transition: all 150ms;
            &:hover {
                color: var(--red-color);
            }
        }
    }
}
</style>