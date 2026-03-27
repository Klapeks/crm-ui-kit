import { HexColor } from "../utils/colors/color.utilts"
import { DefaultColor } from "./default.colors"

export type ThemeOptions = {
    name: string,
    inherit?: string,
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
    },
    themeColors: {
        textColor: HexColor,
        invertedTextColor: HexColor,
        backgroundColor: HexColor,
        componentColor: HexColor,
        componentShadow: string,
        noneColor: HexColor,
        darkInversion: boolean,
        lightInversion: boolean,
    },
    other: {
        componentBorderRadion: number,
        borderRadius: number,
        smallBorderRadius: number,
        mainOrientedTextColor: DefaultColor | HexColor
    }
}