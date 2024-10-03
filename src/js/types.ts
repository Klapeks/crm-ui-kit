import { DefaultColor } from "./defaults";

export type HexColor = `#${string}`;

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