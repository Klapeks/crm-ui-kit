

export interface BigWashUiKitOptions {
    // axios: { get: any, post: any },

    theme: {
        isLight(): boolean,
        isDark(): boolean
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

const RANDOM_KAKOYTO = (Math.random() * 100) | 0;

let _options: BigWashUiKitOptions | undefined = undefined;
export const setBigWashUiKitOptions = (options: BigWashUiKitOptions) => {
    _options = options;
    console.log("Options setted:", _options, '|', RANDOM_KAKOYTO)
}
export const getBigWashUiKitOptions = () => {
    console.log("GETTER UI KIT RANDOM:", RANDOM_KAKOYTO);
    return _options;
}