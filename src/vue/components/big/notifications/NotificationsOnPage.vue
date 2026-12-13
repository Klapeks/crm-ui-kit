<template>
    <div v-if="notifications?.onPageNotifications?.length" class="flex" v-gap="5">
        <NotificationsOnPage_Component v-for="notification of notifications.onPageNotifications"
        :key="'on-page-notifications-' + notification.id" :notification="notification" />
    </div>
</template>

<script setup lang="ts">
import { getCrmUiKitOptions } from '../../../../js';
import NotificationsOnPage_Component from './NotificationsOnPage_Component.vue';

const notifications = getCrmUiKitOptions()?.stores.useNotifications?.();

</script>

<style scoped lang="scss">

</style>