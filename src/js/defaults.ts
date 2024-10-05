import { ThemeOptions } from './types';

export const defaultColors = {
    // new-colors (by Yehor)
    gray: "#818390",
    red: "#EA5455",
    yellow: "#FF9F43",
    green: "#28C76F",
    blue: "#5555ff",
    cyan: "#00CFE8",
    purple: "#7367F0",
    white: "#FFFFFF"

    // old-colors (by Klapeks)
    // gray: "#818390",
    // red: "#C53232",
    // yellow: "#ff9100",
    // green: "#299242",
    // blue: "#5555ff",
    // cyan: "#32ADE6",
    // purple: "#5555ff",
} as const;

export type DefaultColor = keyof typeof defaultColors;


export const lightTheme: ThemeOptions['themeColors'] = {
    textColor: "#000",
    backgroundColor: "#F2F2F2",
    componentColor: "#FFF",
    componentShadow: [
        'rgb(0 0 0 / 13%) 0px 1.6px 3.6px 0px',
        'rgb(0 0 0 / 11%) 0px 0.3px 0.9px 0px'
    ].join(','),
    noneColor: "#c0c0c0",

    darkInversion: false,
    lightInversion: true,
}
export const darkTheme: ThemeOptions['themeColors'] = {
    textColor: "#FFF",
    backgroundColor: "#25293C",
    componentColor: "#2F3349",
    componentShadow: [
        '0 3px 9px 1px rgba(12, 16, 27, 0.07)',
        '0 9px 8px rgba(12, 16, 27, 0.005)',
        '0 1px 6px 4px rgba(12, 16, 27, 0.04)'
    ].join(','),
    noneColor: "#5f6571",

    darkInversion: true,
    lightInversion: false,
}

export const defaultColorScheme: ThemeOptions = {
    name: "__default__",
    colors: defaultColors,
    namedColors: {
        main: "blue",
        secondary: "gray",
        success: "green",
        danger: "red",
        warning: "yellow",
        info: "cyan",
        dev: "purple"
    },
    themeColors: lightTheme,
    other: {
        componentBorderRadion: 10,
        borderRadius: 8,
        smallBorderRadius: 4
    },
}