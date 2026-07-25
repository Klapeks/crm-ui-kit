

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


export function getBigWashUiKitOptions(): BigWashUiKitOptions | null {
    return (globalThis as any).bigWashUiKitOptions;
}
export function setBigWashUiKitOptions(options: BigWashUiKitOptions) {
    (globalThis as any).bigWashUiKitOptions = options;
}