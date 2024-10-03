export type HexColor = `#${string}`;

export const defaultColors = {
    // new-colors (by Yehor)
    gray: "#818390",
    red: "#EA5455",
    yellow: "#FF9F43",
    green: "#28C76F",
    blue: "#5555ff",
    cyan: "#00CFE8",
    purple: "#7367F0"
} as const;

export type DefaultColor = keyof typeof defaultColors;

export type ThemeOptions = {
    name: string,
    colors: {
        [color in DefaultColor]: HexColor;  
    },
    namedColors: {
        main: DefaultColor | HexColor,
        secondary: DefaultColor | HexColor,
        success: DefaultColor | HexColor,
        danger: DefaultColor | HexColor,
        warning: DefaultColor | HexColor,
        info: DefaultColor | HexColor,
        dev: DefaultColor | HexColor
    }
}

export type DeepPartial<T> = T extends object ? {
    [P in keyof T]?: DeepPartial<T[P]>;
} : T;