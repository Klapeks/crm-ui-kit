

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

let _options: BigWashUiKitOptions | undefined = undefined;
export const setBigWashUiKitOptions = (options: BigWashUiKitOptions) => {
    _options = options;
}
export const getBigWashUiKitOptions = () => {
    // if (!_options) throw "BigWash UI Kit not initialized :(";
    return _options;
}