import { defaultColors } from './defaults';
import { DeepPartial, HexColor, ThemeOptions } from './types';

function _merge(obj1: any, obj2: any): void {
    Object.keys(obj2).forEach(key => {
        if (typeof obj2[key] == 'object' && obj1[key]) {
            return _merge(obj1[key], obj2[key]);
        } 
        obj1[key] = obj2[key];
    });
}

function loadVariables(options: ThemeOptions) {
    const root = document.documentElement;
    Object.keys(options.colors).forEach(color => {
        const hex = (options.colors as any)[color];
        root.style.setProperty(`--${color}-color`, hex);
    });
    Object.keys(options.namedColors).forEach(named => {
        const color = (options.namedColors as any)[named];
        const hex = (options.colors as any)[color];
        root.style.setProperty(`--${named}-color`, hex);
    });
}

const colorSchemes = new Map<string, ThemeOptions>();
export const colors = {
    loadColorScheme(options?: DeepPartial<ThemeOptions> & Pick<ThemeOptions, "name">) {
        const defOpt: ThemeOptions = {
            name: options?.name || "light",
            colors: defaultColors,
            namedColors: {
                main: "blue",
                secondary: "gray",
                success: "green",
                danger: "red",
                warning: "yellow",
                info: "cyan",
                dev: "purple"
            }
        }
        _merge(defOpt, options);
        colorSchemes.set(defOpt.name, defOpt);
    }
}

let currentTheme = 'light';
export const themes = {
    setTheme(theme: string) {
        currentTheme = theme;
        loadVariables(themes.getCurrentThemeOptions());
    },
    getCurrentTheme(): string {
        return currentTheme;
    },
    getCurrentThemeOptions(): ThemeOptions {
        return colorSchemes.get(currentTheme)!;
    }
}

colors.loadColorScheme({
    name: "light"
})
colors.loadColorScheme({
    name: "dark",
    namedColors: {
        main: "green"
    }
})