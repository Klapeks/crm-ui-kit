<template>
    <div class="segment-picker-pages flex" style="gap: 15px">
        <SegmentPicker type="component"
        v-if="pages.length > 1 && !hideSegmentPicker"
        :style="[ justInlineButtons ? '' : {
            'height': buttonColumnDirection ? '75px' : '50px',
            '--pimpa-width': '2px',
            '--pimpa-height': buttonColumnDirection ? '60px' : '35px',
            '--pimpa-color': 'rgba(100, 100, 100, 0.2)',
            '--active-margin': '4px'
        }, segmentStyle]"
        :values="pages.map(p => p.name)"
        :icons="pages.map(p => p.icon)"
        :icon-sizes="pages.map(p => p.iconSize)"
        :selected="pages.findIndex(p => p.page === viewPage?.page)" 
        :button-column-direction="buttonColumnDirection"
        :just-inline-buttons="justInlineButtons"
        @select="setViewPage(pages[$event])"/> 

        <component v-if="viewPage?.component"
        :is="viewPage.component" 
        v-bind="viewPage.props" />
    </div>
</template>

<script setup lang="ts">
import { Component as TComponent, PropType, ref, onMounted, watch } from 'vue';
import { vueRequired } from '../../../utils';
import { SegmentPickerPage } from './types';
import { useRoute } from 'vue-router';
import SegmentPicker from './SegmentPicker.vue';
import { getCrmUiKitOptions } from '../../../../js';

const props = defineProps({
    pages: vueRequired(Array as PropType<SegmentPickerPage<any>[]>),
    pathPrefix: String,
    hideSegmentPicker: Boolean,
    segmentStyle: [String, Object],
    dontReplaceRouter: Boolean,
    buttonColumnDirection: Boolean,
    justInlineButtons: Boolean,
});


const route = useRoute();
const viewPage = ref<SegmentPickerPage<any>>();
function setViewPage(page: SegmentPickerPage<any>) {
    viewPage.value = page;
    if (!props.dontReplaceRouter && props.pathPrefix) {
        if (page.page === 'index') {
            getCrmUiKitOptions()?.routes?.openRoute(props.pathPrefix);
        } else {
            getCrmUiKitOptions()?.routes?.openRoute(props.pathPrefix + '/' + page.page);
        }
    }
}
function updateViewPage() {
    let pageId = props.pathPrefix ? route.path.substring(props.pathPrefix.length + 1) : '';
    if (pageId.startsWith('/')) pageId = pageId.substring(1);
    if (pageId.endsWith('/')) pageId = pageId.substring(0, pageId.length - 1);
    viewPage.value = pageId && props.pages.find(p => p.page === pageId) || props.pages[0];
}

onMounted(() => {
    updateViewPage();
});
watch(() => route.path, () => {
    updateViewPage();
});

</script>

<style scoped lang="scss">
.segment-picker-pages {
    gap: 10px;
}
</style>