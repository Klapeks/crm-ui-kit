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
    function registerColor(color: string, className?: string) {
        _rawCSS += '\n.' + (className||color) + "-color { "
            + "--current-color: var(--" + color + "-color); }";
        _rawCSS += '\n.' + (className||color) + "-text-color { "
            + "--current-text-color: var(--" + color + "-color); "
            + "color: var(--" + color + "-color); }";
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
    addVariable('--inverted-text-color', theme.invertedTextColor);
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
    Object.keys(options.colors).forEach((color) => registerColor(color));
    Object.keys(options.namedColors).forEach((color) => registerColor(color));
    
    // _rawCSS += `\n.current-text-color, .monochrome-color { --current-color: var(--text-color); color: var(--inverted-text-color); }`;
    // _rawCSS += `\n.inverted-current-text-color, .inverted-monochrome-color { --current-color: var(--inverted-text-color); }`;
    _rawCSS += '\n.text-color { --current-text-color: var(--text-color); color: var(--text-color);  }';

    styleElement.innerHTML = _rawCSS;
}

const cssVariables = {
    loadVariables
}

export default cssVariables;