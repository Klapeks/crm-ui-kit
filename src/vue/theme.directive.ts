

const _elements = new Set<HTMLElement>();

document.addEventListener('bigwash:theme-changed', (event) => {
    const theme = (event as any).bigwash?.event;
    if (!theme) return;
    _elements.forEach(el => {
        el.classList.remove("theme-light", "theme-dark");
        el.classList.add("theme-" + theme);
    })
})

export default {
    enable(app: any) {
        app.directive('theme', {
            mounted: (el: HTMLElement) => _elements.add(el),
            unmounted: (el: HTMLElement) => _elements.delete(el),
        })
    }
}