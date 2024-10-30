import colorUtils from './color.utilts';
import { darkTheme, defaultColors, defaultColorScheme, lightTheme } from './defaults';
import { DeepPartial, ThemeOptions } from './types';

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
        _rawCSS += '\n.' + color + "-text-color { color: var(--" + color + "-color); }";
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
    addVariable('--invert-if-dark', theme.darkInversion ? 'invert(1)' : 'invert(0)');
    addVariable('--invert-if-light', theme.lightInversion ? 'invert(1)' : 'invert(0)');

    const other = options.other;
    addVariable('--component-border-radius', other.componentBorderRadion + 'px');
    addVariable('--border-radius', other.borderRadius + 'px');
    addVariable('--small-border-radius', other.smallBorderRadius + 'px');
    
    _rawCSS = ':root {' + _rawCSS + "\n}";
    Object.keys(options.colors).forEach(registerColor);
    Object.keys(options.namedColors).forEach(registerColor);
    _rawCSS += '\n.text-color { color: var(--text-color); }';

    styleElement.innerHTML = _rawCSS;
}

const colorSchemes = new Map<string, ThemeOptions>();
export const colors = {
    createColorScheme(options?: DeepPartial<ThemeOptions> & Pick<ThemeOptions, "name">) {
        let defaults = defaultColorScheme;
        if (options?.inherit) {
            defaults = colorSchemes.get(options.inherit) || defaults;
        }
        defaults = JSON.parse(JSON.stringify(defaults)); // deep clone
        _merge(defaults, options); // defaults is now new options
        colorSchemes.set(defaults.name, defaults);
    }
}

let currentTheme = 'light';
export const themes = {
    setTheme(theme: string) {
        currentTheme = theme;

        const classList = document.body.classList;
        classList.remove("theme-light", "theme-dark");
        classList.add("theme-" + themes.getVisualTheme(theme));

        loadVariables(themes.getCurrentThemeOptions());

        const event = new Event("bigwash:theme-changed", {
            bubbles: true, cancelable: false
        });
        (event as any).bigwash = { 
            theme: themes.getVisualTheme(theme)
        };
        document.dispatchEvent(event);
    },
    getCurrentTheme(): string {
        return currentTheme;
    },
    getCurrentThemeOptions(): ThemeOptions {
        return colorSchemes.get(currentTheme)!;
    },
    getVisualTheme(theme: string | "system") {
        if (theme !== "system") return theme;
        const isDark = window.matchMedia("(prefers-color-scheme: dark)");
        return isDark.matches ? "dark" : "light";
    }
}

colors.createColorScheme({
    name: "light",
    themeColors: lightTheme
})
colors.createColorScheme({
    name: "dark",
    themeColors: darkTheme,
})