import { ThemeOptions } from "./types";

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

const cssVariables = {
    loadVariables
}

export default cssVariables;