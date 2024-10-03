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

let styleElement: HTMLStyleElement | undefined = undefined;
function loadVariables(options: ThemeOptions) {
    if (!styleElement) {
        styleElement = document.createElement("style");
        styleElement.type = "text/css";
        document.getElementsByTagName("head")[0].appendChild(styleElement);
    }
    let _rawCSS = '';
    function addVariable(key: string, value: string) {
        _rawCSS += '\n' + key + ": " + value + ";";
    }
    function registerColor(color: string) {
        _rawCSS += '\n.' + color + "-color { --current-color: var(--" + color + "-color); }";
        _rawCSS += '\np.' + color + "-color { --text-color: var(--" + color + "-color); }";
    }
    // const root = document.querySelector(':root') as HTMLElement;
    Object.keys(options.colors).forEach(color => {
        const hex = (options.colors as any)[color];
        addVariable(`--${color}-color`, hex);
    });
    Object.keys(options.namedColors).forEach(named => {
        const color = (options.namedColors as any)[named];
        const hex = (options.colors as any)[color];
        addVariable(`--${named}-color`, hex);
    });

    const theme = options.themeColors;
    addVariable('--text-color', theme.textColor);
    addVariable('--background-color', theme.backgroundColor);
    addVariable('--component-color', theme.componentColor);
    addVariable('--component-shadow', theme.componentShadow);
    addVariable('--none-color', theme.noneColor);
    addVariable('--invert-if-dark', theme.darkInversion ? 'invert(0)' : 'invert(1)');
    addVariable('--invert-if-light', theme.lightInversion ? 'invert(0)' : 'invert(1)');

    const other = options.other;
    addVariable('--component-border-radius', other.componentBorderRadion + 'px');
    addVariable('--border-radius', other.borderRadius + 'px');
    addVariable('--small-border-radius', other.smallBorderRadius + 'px');
    
    _rawCSS = ':root {' + _rawCSS + "\n}";
    Object.keys(options.colors).forEach(registerColor);
    Object.keys(options.namedColors).forEach(registerColor);

    styleElement.innerHTML = _rawCSS;
}

const colorSchemes = new Map<string, ThemeOptions>();
export const colors = {
    createColorScheme(options?: DeepPartial<ThemeOptions> & Pick<ThemeOptions, "name">) {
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

colors.createColorScheme({
    name: "light",
    themeColors: lightTheme
})
colors.createColorScheme({
    name: "dark",
    namedColors: {
        main: "green"
    },
    themeColors: darkTheme,
})