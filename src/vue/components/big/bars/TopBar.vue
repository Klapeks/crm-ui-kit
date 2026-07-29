<template>
    <div class="top-bar-container flex" v-gap="15">
        <div class="top-bar inline">
            <TopBar_GoBackButton v-if="props.goBack" :to="props.goBack + ''" 
            :without-text="adaptation?.isMobile" />
            <TopBar_GoBackButton v-else-if="route.meta.goBack" :to="route.meta.goBack + ''" 
            :text="route.meta.goBackText ? String(route.meta.goBackText) : ''" 
            :without-text="adaptation?.isMobile" />
            
            <div class="top-bar-component component full-width">
                <div class="buttons inline" v-if="adaptation?.isNoSidebar">
                    <button class="sidebar-button"
                    @click="sidebar?.setForceSidebar(true)">
                        <i class="fa-regular fa-bars"></i>
                    </button>
                </div>
    
                <div class="full-width" v-if="adaptation?.isNoSidebar"></div>
                <div class="inline center-align">
                    <IconImage v-if="routeIcon" :icon="routeIcon" size="20" />
                    <h3>{{ routeTitle }}</h3>
                </div>
                <div class="full-width"></div>
    
                <div class="buttons inline center-align" v-gap="16">
                    <slot name="before-buttons" />
                    <button @click="theme?.toggleTheme()" v-if="adaptation?.isPC">
                        <i v-if="theme?.isDark" class="fa-regular fa-moon"></i>
                        <i v-else class="fa-regular fa-sun-bright"/>
                    </button>
                    <button @click="notifications?.toggleOpened()">
                        <i class="fa-regular fa-bell"/>
                        <div v-if="notifications?.total" 
                        class="top-right-circle red-color">
                            <p>{{ notifications.total }}</p>
                        </div>
                    </button>
                    <button v-if="adaptation?.isPC && uiKit?.routes?.openSettings"
                    @click="uiKit.routes.openSettings()">
                        <i class="fa-regular fa-gear"/>
                    </button>
                    <slot name="after-buttons" />
                </div>
    
                <!-- User avatar -->
                <slot name="user-avatar" />
            </div>
    
            <slot name="in-container" />
            <NotificationsBar v-if="notifications?.isOpened"
            :go-to-notifications-page="goToNotificationsPage" />
        </div>
        <NotificationsOnPage v-if="!hideNotificationsOnPage" />
    </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { computed } from 'vue';
import { getBigWashUiKitOptions } from '../../../../js';
import { IconImage } from '../../atoms';
import TopBar_GoBackButton from './TopBar_GoBackButton.vue';
import NotificationsBar from '../notifications/NotificationsBar.vue';
import NotificationsOnPage from '../notifications/NotificationsOnPage.vue';

const props = defineProps({
    title: String,
    icon: String,
    goBack: String,
    hideNotificationsOnPage: Boolean,

    goToNotificationsPage: String
});

const route = useRoute();
const uiKit = getBigWashUiKitOptions();
const theme = uiKit?.stores.useTheme();
const adaptation = uiKit?.stores.useAdaptation();
const sidebar = uiKit?.stores.useSidebar?.();
const notifications = uiKit?.stores.useNotifications?.();

const sidebarButton = computed(() => {
    return sidebar?.getButton(route.fullPath);
});
const routeIcon = computed<string | undefined>(() => {
    return props.icon || sidebarButton?.value?.icon || route.meta.icon as string;
});
const routeTitle = computed<string | undefined>(() => {
    if (props.title) return props.title;
    if (adaptation?.isMobile && route.meta.title_mobile) {
        return route.meta.title_mobile;
    }
    return route.meta.title || sidebarButton?.value?.text 
        || (route.name as any)?.substring?.(11) || "err";
});

</script>

<style scoped lang="scss">

.top-bar {
    position: relative;
    flex-wrap: nowrap;

    --topbar-height: 60px;
    height: var(--topbar-height);

    .inline { flex-wrap: nowrap; }
    .top-bar-component {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        flex-wrap: nowrap;
        
        padding: 5px;
        padding-left: 15px;
        .buttons {
            > button {
                position: relative;
                color: var(--text-color);
                font-size: 20px;
                border: none;
                outline: none;
                background: transparent;
                transition: all 250ms;
                cursor: pointer;
                &:hover {
                    color: var(--current-color);
                }
                .top-right-mini-text {
                    --text-outline-color: var(--background-color);
                    --text-outline-size: 1px;
                    position: absolute;
                    top: -2px;
                    right: -2px;
                    font-size: 14px;
                    text-shadow: var(--text-outline-size) var(--text-outline-size) 0 var(--text-outline-color),
                        var(--text-outline-size) calc(var(--text-outline-size) * -1) 0 var(--text-outline-color), 
                        calc(var(--text-outline-size) * -1) var(--text-outline-size) 0 var(--text-outline-color), 
                        calc(var(--text-outline-size) * -1) calc(var(--text-outline-size) * -1) 0 var(--text-outline-color);
                    // text-shadow: 0 0 1px var(--background-color),
                    //             0 0 1px var(--background-color),
                    //             0 0 1px var(--background-color),
                    //             0 0 1px var(--background-color);
                }
                .top-right-circle {
                    position: absolute;
                    top: -4px;
                    right: -8px;
                    border-radius: 100%;

                    min-width: 16px;
                    min-height: 16px;
                    max-width: 16px;
                    max-height: 16px;

                    display: flex;
                    justify-content: center;
                    align-items: center;

                    background-color: var(--current-color);
                    color: white;
                    font-size: 12px;
                }
            }
            .sidebar-button {
                width: 35px;
                height: 35px;
                margin-left: -5px;
                font-size: 24px;
            }
        }
    }
}
</style>