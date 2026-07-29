import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { INotification, swalUtils } from "../../../../js";


export function defineNotifications(options: {
    storeId?: string,
    selectLimit?: number,
    loadNotifications: () => Promise<{
        partialNotifications: INotification[],
        onPageNotifications: INotification[],
        total: number,
    }>,
    canUserSeeNotifications?: () => Promise<boolean>,
    deleteNotificationByUser?: (id: INotification['id']) => Promise<void>,
}) {
    const selectLimit = options.selectLimit || 5;
    const store = defineStore(options?.storeId || "system-notifications", () => {
        // --- states ---
        const _partialNotifications = ref<INotification[]>();
        const _onPageNotifications = ref<INotification[]>();
        const _total = ref(0);

        // --- load ---
        async function loadNotifications() {
            const canSee = options?.canUserSeeNotifications
                ? (await options.canUserSeeNotifications()) 
                : true;
            if (!canSee) return [];
            const result = await options.loadNotifications();
            _partialNotifications.value = result.partialNotifications;
            _onPageNotifications.value = result.onPageNotifications;
            _total.value = result.total;
            return _partialNotifications.value;
        }
        async function takeNotifications() {
            if (_partialNotifications.value) {
                return _partialNotifications.value;
            }
            return await loadNotifications();
        }

        // --- insert, edit, delete ---
        async function insertNewNotification(notification: INotification) {
            const canSee = options?.canUserSeeNotifications
                ? (await options.canUserSeeNotifications()) 
                : true;
            if (!canSee) return;

            swalUtils.toast(notification.title, notification.type, {
                description: notification.content || undefined,
                timeMs: (notification as any).timeMs
            });

            if (_partialNotifications.value) {
                _partialNotifications.value.unshift(notification);
                _total.value += 1;
            }
            if (notification.showComponentOnPage) {
                if (_onPageNotifications.value) {
                    _onPageNotifications.value.unshift(notification);
                } else {
                    loadNotifications();
                }
            }
        }
        async function editNotification(notification: INotification) {
            await loadNotifications();
        }
        async function deleteNotification(
            notificationId: INotification['id'],
            reason: "deleted-by-user" | "deleted-by-backend"
        ) {
            if (_onPageNotifications.value) {
                _onPageNotifications.value = _onPageNotifications.value.filter(a => {
                    return a.id.toString() !== notificationId.toString();
                });
            }
            if (_partialNotifications.value) {
                _partialNotifications.value = _partialNotifications.value.filter(a => {
                    return a.id.toString() !== notificationId.toString();
                });
                _total.value = _total.value <= 0 ? 0 : (_total.value - 1);
            }

            if (reason === 'deleted-by-user') {
                await options.deleteNotificationByUser?.(notificationId);
            }
            loadNotifications();
        }

        // --- is opened ---
        const isOpened = ref(false);
        function toggleOpened(value?: boolean) {
            isOpened.value = typeof value === 'boolean'
                ? value : !isOpened.value;
        }

        // --- return ---
        return {
            partialNotifications: computed<INotification[]>(() => {
                if (!_partialNotifications.value) {
                    loadNotifications();
                    return [];
                }
                return [..._partialNotifications.value]
                    .filter((a, i) => i < selectLimit);
            }),
            onPageNotifications: computed<INotification[]>(() => {
                if (!_onPageNotifications.value) {
                    loadNotifications();
                    return [];
                }
                return _onPageNotifications.value;
            }),
            total: computed<number>(() => {
                if (!_partialNotifications.value) {
                    loadNotifications();
                    return 0;
                }
                return _total.value || 0;
            }),
            loadNotifications,
            takeNotifications,
            insertNewNotification,
            editNotification,
            deleteNotification,
            isOpened,
            toggleOpened,
        }
    });
    return store;
}

export type NotificationsStore = ReturnType<ReturnType<typeof defineNotifications>>;
