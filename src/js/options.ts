import type { INotification } from "./elements/notifications";
import { defaultsUIKitLocalizations, UIKitLang } from "./localization";


export interface BigWashUiKitOptions {
    axios?: {
        axiosLib: any,
        /** default: 'authorization */
        authorizationHeader?: string,
        getAuthorizationToken?: () => (string | null | undefined
            | Promise<string | null | undefined>),
    },

    routes: {
        openRoute: (route: string) => any,
        openSettings?: () => any
    },
    localize?: ((msg: keyof UIKitLang) => string | null | undefined) | null | undefined,

    stores: {
        useTheme: () => {
            isLight: boolean,
            isDark: boolean,
            toggleTheme?: () => any,
        },
        useAdaptation?: () => {
            isMobileSmall: boolean,
            isMobileMedium: boolean,
            isMobileLarge: boolean,
            isNoSidebar: boolean,
            isTablet: boolean,
            isLaptop: boolean,
            isLaptopLarge: boolean,
            
            isMobile: boolean,
            isPC: boolean,
        },
        useSidebar?: () => {
            setForceSidebar(b: boolean): void,
            getButton(path: string): {
                icon?: string | undefined | null,
                text: string,
            } | null | undefined,
            rewriteGoBackButton?: {
                path: string,
                text?: string | null
            } | null | undefined,
        },
        useNotifications?: () => {
            isOpened: boolean,
            toggleOpened(value?: boolean): void,
            total: number,
            partialNotifications: INotification[],
            onPageNotifications: INotification[],
            deleteNotification(
                notificationId: INotification['id'],
                reason: "deleted-by-user" | "deleted-by-backend"
            ): any
        }
        // useBitStorage: (id: string, defaultBits?: number) => {
        //     has(position: number): boolean;
        // },
    },
}


export function getBigWashUiKitOptions(): BigWashUiKitOptions | null {
    return (globalThis as any).bigWashUiKitOptions;
}
export function setBigWashUiKitOptions(options: BigWashUiKitOptions) {
    (globalThis as any).bigWashUiKitOptions = options;
}

export function useUiKitLocalization(key: keyof UIKitLang): string {
    const result = getBigWashUiKitOptions()?.localize?.(key);
    if (!result) return (defaultsUIKitLocalizations['ua'][key] || key).toString();
    return result.toString();
}
// export function setUiKitLocalization(localization: Partial<UIKitLang>) {
//     defaultsUIKitLocalizations['rewrite'] = localization;
// }
// export function addUiKitLocalization(localization: Partial<UIKitLang>) {
//     Object.entries(localization).forEach(([k, v]) => {
//         (defaultsUIKitLocalizations as any)['rewrite'][k] = v as any;
//     });
// }
export function useUiKitLocalization_boolean(key: keyof UIKitLang): boolean {
    let result = useUiKitLocalization(key) as any;
    if (typeof result === 'string') result = result.toLowerCase();
    if (!result) return false;
    return result === true || result === 'true' 
        || result === '1' || result === 1 || result === 'yes';
}