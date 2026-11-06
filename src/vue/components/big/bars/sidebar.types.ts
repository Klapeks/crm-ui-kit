import { defineStore } from "pinia";


export interface SidebarButton<
    TPermission extends string, 
    TRole extends object,
    TUISettingsObject extends object,
> {
    id: string,
    text: string,
    icon?: string,
    // label?: boolean,
    onclick?: (e: MouseEvent) => void,
    visible?: TPermission | TPermission[] | (
        (role: TRole, decor: TUISettingsObject) => boolean
    )
}
export interface SidebarOptions<
    TPermission extends string, 
    TRole extends object,
    TUISettingsObject extends object,
    TSidebarButton extends SidebarButton<TPermission, TRole, TUISettingsObject>
> {
    pathPrefix: string,
    onMounted?: () => any,
    buttons: (() => (TSidebarButton | string)[]) | (TSidebarButton | string)[],
    hasPermission: (role: TRole, permission: TPermission) => boolean,
    getUserInfo: () => {
        role?: TRole | null | undefined,
        decor: TUISettingsObject
    }
}

export function defineSidebar<
    TPermission extends string, 
    TRole extends object,
    TUISettingsObject extends object,
    TSidebarButton extends SidebarButton<TPermission, TRole, TUISettingsObject>
        = SidebarButton<TPermission, TRole, TUISettingsObject>
>(
    id: string, 
    options: SidebarOptions<TPermission, TRole, TUISettingsObject, TSidebarButton>
) {
    const store = defineStore('navigation-sidebar-' + id, {
        state: () => ({
            pathPrefix: options.pathPrefix,
            forceSidebar: false,
            rewriteGoBackButton: null as {
                path: string,
                text?: string | null
            } | null | undefined,
        }),
        getters: {
            rawCachedButtons(): (string | TSidebarButton)[] {
                if (Array.isArray(options.buttons)) return options.buttons;
                return options.buttons();
            },
            buttons(): (string | TSidebarButton)[] {
                const userInfo = options.getUserInfo();
                const isVisible = store().isSidebarVisibleButton;
                const rawCachedButtons = Array.isArray(options.buttons)
                    ? options.buttons : options.buttons();
                return [...rawCachedButtons].filter(btn => {
                    if (typeof btn == 'string') return true;
                    if (!userInfo.role) return false;
                    return isVisible(userInfo.role, userInfo.decor, btn);
                }).filter((btn, index, array) => {
                    if (typeof btn == 'string') {
                        if (typeof array[index + 1] == 'string') return false;
                    }
                    return true;
                });
            },
        },
        actions: {
            setForceSidebar(value: boolean) {
                this.forceSidebar = value;
            },
            onMounted() {
                options.onMounted?.();
            },
            getButton(id: string): TSidebarButton | undefined {
                if (id.startsWith(options.pathPrefix)) {
                    id = id.substring(options.pathPrefix.length);
                }
                while (id.startsWith('/')) id = id.substring(1);
                while (id.endsWith('/')) id = id.substring(0, id.length - 1);
                if (!id || id == 'main') {
                    return this.rawCachedButtons[0] as TSidebarButton;
                }
                return this.rawCachedButtons.find(f => {
                    return typeof f == 'object' && f.id === id;
                }) as TSidebarButton;
            },
            isSidebarVisibleButton(
                role: TRole, 
                decor: TUISettingsObject, 
                button: TSidebarButton
            ): boolean {
                // if no visible rule -> can be seen by default
                if (!button.visible) return true;
                // if role not loaded -> not visible
                if (!role) return false;
                // if rule is string (permission)
                if (typeof button.visible == 'string') {
                    return options.hasPermission(role, button.visible);
                }
                if (Array.isArray(button.visible)) {
                    return Boolean(button.visible.find(p => options.hasPermission(role, p)));
                }
                return button.visible(role, decor);
            }
        }
    });
    return store;
}

export type SidebarStore = ReturnType<ReturnType<typeof defineSidebar<any, any, any>>>;