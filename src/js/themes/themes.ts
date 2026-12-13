import cssVariables from "./css.variables";
import colorSchemes from "./color.schemes";
import { ThemeOptions } from "./theme.types";

let currentTheme = 'light';
const themes = {
    setTheme(theme: string) {
        currentTheme = theme;

        const classList = document.body.classList;
        classList.remove("theme-light", "theme-dark");
        classList.add("theme-" + themes.getVisualTheme(theme));

        cssVariables.loadVariables(themes.getCurrentThemeOptions());

        const event = new Event("ui-kit:theme-changed", {
            bubbles: true, cancelable: false
        });
        (event as any).crmUiKit = { 
            theme: themes.getVisualTheme(theme)
        };
        document.dispatchEvent(event);
    },
    getCurrentTheme(): string {
        return currentTheme;
    },
    getCurrentThemeOptions(): ThemeOptions {
        return colorSchemes.getColorScheme(currentTheme)!;
    },
    getVisualTheme(theme: string | "system" | "current") {
        if (theme !== "system") return theme;
        const isDark = window.matchMedia("(prefers-color-scheme: dark)");
        return isDark.matches ? "dark" : "light";
    },
    // currentTheme: {
    //     isLight() {
    //         return document.body.classList.contains('theme-light');
    //         // return themes.getVisualTheme(currentTheme) === 'light';
    //     },
    //     isDark() {
    //         return document.body.classList.contains('theme-dark');
    //         // return themes.getVisualTheme(currentTheme) === 'dark';
    //     },
    // }
}

export default themes;