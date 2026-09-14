<template>
    <div class="notifications-bar component flex"
    :class="{ mobile: adaptation?.isMobile }">
        <h3 class="header">{{ useUiKitLocalization('notifications.bar.title') }}</h3>
        <div class="divider"></div>

        <div v-if="!notifications?.partialNotifications.length" 
        class="notification text-center flex-center gray-color">
            <p>{{ useUiKitLocalization('notifications.bar.no-notifications') }}</p>
        </div>
        <div v-else v-for="notification of notifications?.partialNotifications"
        :key="notification.id" class="notification inline flex-start no-wrap"
        :class="notificationsUtils.colorOf(notification)">
            <i class="icon fa-light" :class="notificationsUtils.iconOf(notification)"></i>
            <div class="text flex flex-start full-width">
                <h3>{{ notification.title }}</h3>
                <p>{{ notification.content }}</p>
    
                <small class="gray-text-color">{{ timePassed(notification) }}</small>
            </div>

            <i class="icon-close fa-regular fa-xmark"
            @click.stop="notifications?.deleteNotification(
            notification.id, 'deleted-by-user')"></i>
        </div>

        <RouterLink v-if="props.goToNotificationsPage"
        class="go-to-notifications text-center" :to="props.goToNotificationsPage"
        >{{ useUiKitLocalization('notifications.bar.go-to-page') }}</RouterLink>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { getBigWashUiKitOptions, INotification, notificationsUtils, onFirstRandomClick, useUiKitLocalization } from '../../../../js';

const props = defineProps({
    goToNotificationsPage: String
});

const adaptation = getBigWashUiKitOptions()?.stores?.useAdaptation?.();
const notifications = getBigWashUiKitOptions()?.stores.useNotifications?.();
const timeNow = ref(Date.now());
const _interval = ref(undefined as any);

function timePassed(notification: INotification) {
    return notificationsUtils.timePassed(notification, timeNow.value);
}


onMounted(() => {
    _interval.value = setInterval(() => {
        timeNow.value = Date.now();
    }, 5000);
    onFirstRandomClick(() => {
        notifications?.toggleOpened(false);
    });
});
onUnmounted(() => {
    if (!_interval.value) return;
    clearInterval(_interval.value);
})
</script>

<style scoped lang="scss">
.notifications-bar {
    position: absolute;
    top: var(--topbar-height);
    z-index: 4;
    right: 50px;
    width: 400px;
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.5);
    gap: 0;
    padding: 5px 15px;

    &.mobile {
        right: 15px;
        width: 400px;
        max-width: calc(100% - 30px);
    }

    .header {
        padding: 10px 0;
        text-align: center;
    }

    .notification {
        // border-top: 1px solid var(--gray-color);
        gap: 10px;
        padding: 10px 2px;
        color: var(--current-color);
        .text {
            gap: 5px;
        }
        .icon {
            margin-top: 5px;
            font-size: 24px;
        }
        .icon-close {
            margin-top: 5px;
            padding-right: 5px;
            font-size: 20px;
            cursor: pointer;
            color: var(--gray-color);
            transition: color 0.3s ease;
            &:hover {
                color: var(--red-color);
            }
        }
    }
    .go-to-notifications {
        text-decoration: underline; 
        font-style: italic;
        font-size: 14px; 
        padding-bottom: 5px;
        color: var(--gray-color);
        transition: color 100ms;
        &:hover {
            color: var(--main-color);
        }
    }
}
</style>