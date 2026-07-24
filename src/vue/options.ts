import { defineStore } from "pinia";
import { computed, Ref, ref } from "vue";


export interface BigWashUiKitOptions {
    // axios: { get: any, post: any },
    axios?: {
        axiosLib: any,
        /** default: 'authorization */
        authorizationHeader?: string,
        getAuthorizationToken?: () => (string | null | undefined
            | Promise<string | null | undefined>),
    },

    routes: {
        openRoute: (route: string) => any,
    },

    stores: {
        useTheme: () => {
            isLight: boolean,
            isDark: boolean,
        },
        useAdaptation: () => {
            isMobileSmall: boolean,
            isMobileMedium: boolean,
            isMobileLarge: boolean,
            isNoSidebar: boolean,
            isTablet: boolean,
            isLaptop: boolean,
            isLaptopLarge: boolean,
        },
        // useBitStorage: (id: string, defaultBits?: number) => {
        //     has(position: number): boolean;
        // },
    },
}

export const useBigWashUiKitOptions = defineStore('bigwash-ui-kit', () => {
    const uiKit = ref<BigWashUiKitOptions>();

    return {
        uiKit,
        setOptions: (options: BigWashUiKitOptions) => {
            uiKit.value = options;
        },
    };
});