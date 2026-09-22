

export const easyAnimations = {
    pulse(element: HTMLElement, time?: number) {
        if (element.classList.contains('click-pulse-effect')) return;
        if (!time) time = Number(element.getAttribute('click-pulse-time')) || 150;
        element.classList.add('click-pulse-effect')
        setTimeout(() => {
            element.classList.remove('click-pulse-effect')
        }, time);
    }
}