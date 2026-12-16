<template>
    <table class="table-component">
        <!-- Header -->
        <thead>
            <tr class="table-head">
                <th v-for="column of filteredColums" 
                :key="column" :class="column">{{ name(columns[column]) }}</th>
                <th class="actions" v-if="columns.actions">
                    {{ name(columns.actions) || useUiKitLocalization('tables.action') }}
                </th>
            </tr>
        </thead>
        <!-- Singles -->
        <tbody>
            <tr v-if="error" class="center-text error">
                <td colspan="100">{{ useUiKitLocalization('tables.error') }}: {{ error }}</td>
            </tr>
            <tr v-else-if="!data" class="center-text">
                <td colspan="100">{{ useUiKitLocalization('tables.loading') }}...</td>
            </tr>
            <tr v-else-if="!data.length" class="center-text">
                <td colspan="100">{{ useUiKitLocalization('tables.nothing') }}</td>
            </tr>
            <!-- Data -->
            <tr v-else v-for="(data, index) of $props.data" 
            :key="indexKey(data)" :style="columns['_rowStyle']?.(data)">
                <template v-for="column of filteredColums" :key="column">
                    <td v-if="typeof columns[column] == 'string'" :class="column">{{ strData(column, data, index) }}</td>
                    <td v-else-if="columns[column]?.html" :class="column" v-html="columns[column].html(data)"></td>
                    <td v-else :class="column">{{ strData(column, data, index) }}</td>
                </template>
                
                <td v-if="columns.actions" class="actions"
                :class="{ disabled: typeof columns.actions == 'object' && columns.actions.disabled }"
                :title="typeof columns.actions == 'object' ? columns.actions.disabled : undefined">
                    <IconImage icon="fa-pen" @click="$emit('edit', data)"/>
                </td>
            </tr>
        </tbody>
        <!-- Pagination -->
        <tfoot>
            <td colspan="100" v-if="pagination">
                <div class="pagination-container flex-center">
                    <Pagination :page-now="pagination.page" 
                    :max-pages="maxPagesOf(pagination.elements, pagination.total)"
                    @select-page="pagination.setPage($event)"/>
                </div>
            </td>
        </tfoot>
        <div class="load-background" v-if="isInLoad">
            <div style="height: 30px;">
                <LoadingAnimation/>
            </div>
            <p>{{ useUiKitLocalization('tables.loading') }}</p>
        </div>
    </table>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import IconImage from '../icons/IconImage.vue';
import { vueRequired } from '../../../utils';
import Pagination from '../buttons/Pagination.vue';
import LoadingAnimation from '../other/LoadingAnimation.vue';
import type { SuperTable } from './super.table';
import { maxPagesOf, useUiKitLocalization } from '../../../../js';
import { useBitStorage } from '../../../hooks';


export default defineComponent({
    name: "SuperTable",
    components: { Pagination, IconImage, LoadingAnimation },
    setup: () => ({}),
    props: {
        error: String,
        data: Array<any>,
        isInLoad: Boolean,
        columns: vueRequired(Object as PropType<SuperTable.TableColumns>),
        pagination: Object as PropType<SuperTable.Paginable>,
        bits: Object as PropType<ReturnType<typeof useBitStorage>>
    },
    data: () => ({}),
    mounted() { },
    computed: {
        filteredColums() {
            let columns = [] as string[];
            let options: SuperTable.TableColumnSetting | string | undefined = undefined;
            for (let column of Object.keys(this.columns)) {
                if (column == '_rowStyle') continue;
                if (column == 'actions') continue;
                options = this.columns[column];
                if (!options) continue;
                if (typeof options == 'string') {
                    columns.push(column)
                    continue;
                }
                if ('show' in options) {
                    if (typeof options.show == 'number' && this.bits) {
                        if (!this.bits.has(options.show)) continue;
                    }
                    if (typeof options.show == 'function') {
                        if (!options.show()) continue;
                    }
                    if (typeof options.show == 'boolean') {
                        if (!!options.show) continue;
                    }
                }
                columns.push(column);
            }
            return columns;
        }
    },
    methods: {
        useUiKitLocalization,
        maxPagesOf,
        name(name: string | { name: string } | undefined) {
            if (name === undefined) return 'undefined';
            return typeof name == 'string' ? name : name.name;
        },
        strData(column: string, data: any, indexed: number) {
            if (column === '_index') {
                if (!this.pagination) return 1 + indexed;
                return 1 + ((this.pagination.page - 1)
                    * this.pagination.elements) + indexed;
            }
            const options = this.columns[column];
            if (options === undefined) return 'undefined';
            if (typeof options == 'string') return data[column];
            if (options.parseData) return options.parseData(data);

            data = data[column];
            if (typeof data == 'object') {
                if (data instanceof Date) {
                    return data.toLocaleString('uk-UA');
                }
                return JSON.stringify(data);
            }
            if (typeof data == 'function') return "[*Function*]";
            if (typeof data == 'bigint') return data.toString();
            return data;
        },
        indexKey(data: any) {
            if (typeof data != 'object') return data;
            if (data.uid && data.type) return data.type+'-'+data.uid;
            return data.id || data.uid || data;
        }
    },
    emits: {
        edit: (data: any) => true
    },
});
</script>

<style scoped lang="scss">
@import '../../../../scss/Functions.scss';

.load-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    backdrop-filter: blur(1px);
    text-shadow: 0 0 20px black,
                0 0 20px black;
    font-size: 24px;
    @include unselectable();
}
</style>