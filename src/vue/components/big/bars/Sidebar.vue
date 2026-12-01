<template>
    <div class="sidebar" :class="[{ 
        opened: store.forceSidebar
    }, sidebarStyle]" :style="{
        '--sidebar-logo-width': Number(logoWidth)
            ? (logoWidth + 'px') : logoWidth
    }">
        <!-- Logos -->
        <div v-if="theme && (logoLight || logoDark)" class="top" @click="emits('onLogoClick')">
            <img v-show="theme.isLight || !logoDark" class="logo" :src="logoLight">
            <img v-show="!theme.isLight || !logoLight" class="logo" :src="logoDark">
            <p class="text-center" v-if="textUnderLogo">{{ textUnderLogo }}</p>
        </div>

        <!-- Sidebar buttons -->
        <div class="buttons">
            <template v-for="(button, index) of store.buttons" 
            :key="typeof button == 'string' ? button : button.id">
                <div v-if="typeof button == 'string'" class="label">
                    <p>{{ button }}</p>
                </div>
                <!-- <div v-else-if="button.label" class="label">
                    <p>{{ button.text }}</p>
                </div> -->
                <button v-else :class="{active: isActive(button)}" 
                @click="openPage(button, $event)" v-ripple> 
                    <div class="icon-wrapper" v-if="button.icon">
                        <IconImage :icon="button.icon"/>
                    </div>
                    <p>{{ button.text }}</p>
                </button>
            </template>
            <div class="pimpa" v-if="activeIndex >= 0"
            :style="`--selected: ${activeIndex};`"/>
            <!-- <div v-for=""></div> -->
        </div>

        <slot />

        <!-- Sidebar bottom -->
        <!-- <div class="bottom"> -->
            <!-- <ThemeToggler class="glassed no-wrap"/> -->
            <!-- <ThemeLang/> -->
        <!-- </div> -->
    </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, onMounted, PropType } from 'vue';
import { vueRequired, vueRequiredObject } from '../../../utils';
import { SidebarButton, SidebarStore } from './sidebar.types';
import { IconImage } from '../../atoms';
import { getBigWashUiKitOptions } from '../../../../js';

const props = defineProps({
    store: vueRequiredObject<SidebarStore>(),
    selectedButtonId: vueRequired(String),
    sidebarStyle: vueRequired(String as PropType<"glassed">),
    logoLight: String,
    logoDark: String,
    logoWidth: [Number, String],
    textUnderLogo: String
});

const theme = getBigWashUiKitOptions()?.stores.useTheme();

const activeIndex = computed(() => {
    return props.store.buttons.findIndex((a) => {
        if (typeof a === 'string') return false;
        return a.id === props.selectedButtonId;
    });
});


function isActive(button: SidebarButton<any, any, any>) {
    return button.id == props.selectedButtonId;
}
function openPage(button: SidebarButton<any, any, any>, event: MouseEvent) {
    if (button.onclick) {
        return button.onclick(event);
    }
    props.store.forceSidebar = false;
    getBigWashUiKitOptions()?.routes.openRoute(
        props.store.pathPrefix + '/' + button.id
    );
}

onMounted(() => {
    props.store.onMounted();
});

const emits = defineEmits({
    onLogoClick: () => true
});

</script>

<style scoped lang="scss">
@import '../../../../scss/Functions.scss';
.sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: var(--sidebar-width);
    height: 100dvh;
    background-color: var(--component-color);
    box-shadow: var(--component-shadow);
    // overflow: auto;
    z-index: 0;
    @include scrollable();

    .top .logo {
        margin: var(--sidebar-logo-vertical-margin, 0px) 0;
        width: var(--sidebar-logo-width, 200px);
        border-radius: var(--sidebar-logo-border-radius, 0px);
    }

    // .bottom {
    //     display: flex;
    //     align-items: center;
    //     justify-content: center;
    //     margin: 10px;
    //     margin-top: auto;
    //     width: calc(100% - 20px);
    //     &::v-deep(.theme-toggler) {
    //         height: 35px;
    //         flex: 1;
    //     }
    // }
}
</style>