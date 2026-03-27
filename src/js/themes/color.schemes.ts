import { DeepPartial } from "../types/deep.types";
import { HexColor } from "../utils/colors/color.utilts";
import defaultColors, { DefaultColor } from "./default.colors";
import { ThemeOptions } from "./theme.types";


export const defaultColorScheme: ThemeOptions = {
    name: "__default__",
    colors: defaultColors,
    namedColors: {
        main: "blue",
        secondary: "gray",
        success: "green",
        danger: "red",
        warning: "orange",
        info: "cyan",
        dev: "blue"
    },
    themeColors: null as any,
    other: {
        componentBorderRadion: 10,
        borderRadius: 8,
        smallBorderRadius: 5,
        mainOrientedTextColor: "white"
    },
}

function _merge(obj1: any, obj2: any): void {
    Object.keys(obj2).forEach(key => {
        if (typeof obj2[key] == 'object' && obj1[key]) {
            return _merge(obj1[key], obj2[key]);
        } 
        obj1[key] = obj2[key];
    });
}

const theme$scheme = new Map<string, ThemeOptions>();
const colorSchemes = {
    setMainColor(mainColor: DefaultColor | HexColor, textColor?: DefaultColor | HexColor) {
        defaultColorScheme.namedColors.main = mainColor;
        if (textColor) defaultColorScheme.other.mainOrientedTextColor = textColor;
        theme$scheme.forEach(theme => {
            theme.namedColors.main = mainColor;
            if (textColor) theme.other.mainOrientedTextColor = textColor;
        });
    },
    getColorScheme(theme: string) {
        return theme$scheme.get(theme);
    },
    createColorScheme(options?: DeepPartial<ThemeOptions> & Pick<ThemeOptions, "name">) {
        let defaults = defaultColorScheme;
        if (options?.inherit) {
            defaults = theme$scheme.get(options.inherit) || defaults;
        }
        defaults = JSON.parse(JSON.stringify(defaults)); // deep clone
        _merge(defaults, options); // defaults is now new options
        theme$scheme.set(defaults.name, defaults);
    }
}

export default colorSchemes;