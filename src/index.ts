import { DeepPartial, ThemeOptions, defaultColors } from './types';



function merge(obj1: any, obj2: any) {
    Object.keys(obj2).forEach(key => {
        if (!obj1[key]) obj1[key] = obj2[key];
    })
    return obj1;
}

export const colors = {
    loadTheme(options: DeepPartial<ThemeOptions>) {
        const defOpt: ThemeOptions = {
            colors: defaultColors,
            named: {
                main: "blue",
                secondary: "gray",
                success: "green",
                danger: "red",
                warning: "yellow",
                info: "cyan",
                dev: "purple"
            }
        }
    }
}