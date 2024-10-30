import { themes } from "../js";

const _elements = new Set<HTMLElement>();

document.addEventListener('bigwash:theme-changed', (event) => {
    const theme = (event as any).bigwash?.event;
    console.log("BigWash:Theme-Changed event:", (event as any).bigwash)
    if (!theme) return;
    _elements.forEach(el => {
        el.classList.remove("theme-light", "theme-dark");
        el.classList.add("theme-" + theme);
    })
})

export default {
    enable(app: any) {
        app.directive('theme', {
            mounted: (el: HTMLElement) => {
                el.classList.add("theme-" + themes.getCurrentTheme());
                _elements.add(el);
                console.log("Element marked as themed:", el);
            },
            unmounted: (el: HTMLElement) => _elements.delete(el),
        })
    }
}