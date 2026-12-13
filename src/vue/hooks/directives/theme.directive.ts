import { themes } from "../../../js";

const _elements = new Set<HTMLElement>();

document.addEventListener('ui-kit:theme-changed', (event) => {
    const theme = (event as any).crmUiKit?.theme;
    if (!theme) return;
    _elements.forEach(el => {
        el.classList.remove("theme-light", "theme-dark");
        el.classList.add("theme-" + theme);
    });
});

export const themeDirective = {
    enable(app: any) {
        app.directive('theme', {
            mounted: (el: HTMLElement) => {
                el.classList.add("theme-" + themes.getCurrentTheme());
                _elements.add(el);
            },
            unmounted: (el: HTMLElement) => _elements.delete(el),
        })
    }
}