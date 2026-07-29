<template>
    <div class="on-page-notification-component component badge solid"
    :class="notificationsUtils.colorOf(notification)">
        <div class="icon flex-center">
            <i class="fa-regular" style="font-size: 32px;"
            :class="notificationsUtils.iconOf(notification)"></i>
        </div>
        <div class="info flex">
            <p class="title">{{ dateTimeStr(props.notification.createdAt) }} <span 
                style="padding-left: 5px;">{{ props.notification.title }}</span></p>
            <p v-if="props.notification.content" class="content">{{ props.notification.content }}</p>
        </div>
        <div class="actions flex-center">
            <button class="icon-close button black-color"
            @click="notificationsStore?.deleteNotification(
            notification.id, 'deleted-by-user')">
                <i class="fa-regular fa-xmark"></i>
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { getBigWashUiKitOptions, INotification, notificationsUtils } from '../../../../js';
import { vueRequiredObject } from '../../../utils';

const props = defineProps({
    notification: vueRequiredObject<INotification>()
});

const notificationsStore = getBigWashUiKitOptions()?.stores.useNotifications?.();

const dateTimeStr = (date: Date | number | string) => {
    if (!date) return '';
    if (typeof date != 'object') date = new Date(date);
    if (Date.now() - date.getTime() <= 24 * 60 * 60 * 1000) {
        return date.getHours().toString().padStart(2, '0')
            + ':' + date.getMinutes().toString().padStart(2, '0');
    }
    return date.getFullYear() + "-"
        + (date.getMonth() + 1).toString().padStart(2, '0')
        + '-' + date.getDate().toString().padStart(2, '0');
}

</script>

<style scoped lang="scss">
.on-page-notification-component {
    text-align: left;
    flex-direction: row;
    align-items: unset;
    justify-content: unset;
    gap: 20px;
    padding-left: 20px;

    overflow: hidden;

    .info, .icon {
        color: white;
        text-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
        gap: 0;
        justify-content: center;
    }
    .title {
        font-size: 18px;
        font-weight: bold;
    }
    .actions {
        margin-left: auto;
        .icon-close {
            color: white;
            text-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
            font-size: 20px;
            padding: 0;
            min-width: 32px;
            min-height: 30px;
        }
    }
}
</style>