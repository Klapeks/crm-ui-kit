<template>
    <SuperTable.Table :columns="options.columns" 
    :data="pageData" :error="error" 
    :pagination="options.hidePagination ? undefined : pagination"
    :is-in-load="Boolean(isLoading && pageData)"
    @edit="emits('edit', $event)"/>
</template>

<script setup lang="ts" generic="T extends object">
import { onMounted, reactive, ref } from 'vue';
import { PaginableTableOptions, SuperTable } from './super.table';
import { vueRequiredObject } from '../../../utils';
import { bigFrontUtils } from '../../../../js';


const props = defineProps({
    options: vueRequiredObject<PaginableTableOptions<T, any>>()
});

const pageData = ref<T[]>();
const isLoading = ref(true);
const error = ref<any>(undefined);

const pagination = reactive<SuperTable.Paginable>({
    page: 1,
    total: NaN,
    elements: props.options.elementsPerPage || 10,
    setPage(page: number) {
        this.page = page;
        loadData();
    },
});

// const setPage = (num: number, load = true) => {
//     pagination.page = num;
//     if (load) loadData();
// }

const loadData = async (args?: { page?: number }) => {
    if (args?.page) pagination.page = args.page;
    // if (isLoading.value) { // doesn't work
    //     needBeLoadedAgain.value = true;
    //     return;
    // }
    try {
        error.value = undefined;
        isLoading.value = true;
        // needBeLoadedAgain.value = false;

        const result = await props.options.fetchData({
            limit: pagination.elements, 
            offset: pagination.elements * (pagination.page - 1)
        });
        pageData.value = result.data;
        pagination.total = result.totalRecords;
        if (props.options.elementsPerPage) {
            pagination.elements = props.options.elementsPerPage;
        }
        error.value = undefined;
    } catch (err) {
        error.value = bigFrontUtils.errorOf(err);
    } finally {
        isLoading.value = false;
    }
    // if (needBeLoadedAgain.value) {
    //     needBeLoadedAgain.value = false;
    //     await loadData();
    // }
}

onMounted(() => {
    loadData();
});

defineExpose({
    loadData,
    // setPage
});

const emits = defineEmits({
    edit: (entity: T) => true
});

</script>

<style scoped lang="scss">

</style>