import { darkTheme, defaultColors, lightTheme } from './defaults';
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
    // const root = document.documentElement;
    const root = document.querySelector(':root') as HTMLElement;
    Object.keys(options.colors).forEach(color => {
        const hex = (options.colors as any)[color];
        root.style.setProperty(`--${color}-color`, hex);
    });
    Object.keys(options.namedColors).forEach(named => {
        const color = (options.namedColors as any)[named];
        const hex = (options.colors as any)[color];
        root.style.setProperty(`--${named}-color`, hex);
    });

    const theme = options.themeColors;
    root.style.setProperty('--text-color', theme.textColor);
    root.style.setProperty('--background-color', theme.backgroundColor);
    root.style.setProperty('--component-color', theme.componentColor);
    root.style.setProperty('--component-shadow', theme.componentShadow);
    root.style.setProperty('--none-color', theme.noneColor);
    root.style.setProperty('--invert-if-dark', theme.darkInversion ? 'invert(0)' : 'invert(1)');
    root.style.setProperty('--invert-if-light', theme.lightInversion ? 'invert(0)' : 'invert(1)');

    const other = options.other;
    root.style.setProperty('--component-border-radius', other.componentBorderRadion + 'px');
    root.style.setProperty('--border-radius', other.borderRadius + 'px');
    root.style.setProperty('--small-border-radius', other.smallBorderRadius + 'px');
}

const colorSchemes = new Map<string, ThemeOptions>();
export const colors = {
    loadColorScheme(options?: DeepPartial<ThemeOptions> & Pick<ThemeOptions, "name">) {
        let defOpt: ThemeOptions = {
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
            },
            themeColors: lightTheme,
            other: {
                componentBorderRadion: 10,
                borderRadius: 6,
                smallBorderRadius: 3
            },
        }
        if (options?.inherit) {
            defOpt = colorSchemes.get(options.inherit) || defOpt;
        }

        defOpt = JSON.parse(JSON.stringify(defOpt));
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
    name: "light",
    themeColors: lightTheme
})
colors.loadColorScheme({
    name: "dark",
    namedColors: {
        main: "green"
    },
    themeColors: darkTheme,
})