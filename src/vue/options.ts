import { defineStore } from "pinia";
import { computed, Ref, ref } from "vue";


export interface BigWashUiKitOptions {
    // axios: { get: any, post: any },

    theme: {
        isLight(): Ref<boolean>,
        isDark(): Ref<boolean>
    },

    stores: {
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

    const isLight = computed<boolean>(() => {
        return uiKit.value?.theme.isLight().value || false;
    });
    const isDark = computed<boolean>(() => {
        return uiKit.value?.theme.isDark().value || false;
    });

    return {
        setOptions: (options: BigWashUiKitOptions) => {
            uiKit.value = options;
        },
        theme: {
            isLight, 
            isDark
        }
    };
});