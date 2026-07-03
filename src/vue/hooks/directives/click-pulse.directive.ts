
function pulse(this: HTMLElement, event: MouseEvent) {
    if (this.classList.contains('click-pulse-effect')) return;
    const time = Number(this.getAttribute('click-pulse-time')) || 150;
    this.classList.add('click-pulse-effect')
    setTimeout(() => {
        this.classList.remove('click-pulse-effect')
    }, time);
}

export const clickPulseDirective = {
    enable(app: any) {
        app.directive('pulse', {
            mounted: (el: HTMLElement, binding: any) => {
                const time = Number(binding.value);
                if (time) {
                    el.style.setProperty('--click-pulse-time', time + 'ms');
                    el.setAttribute('click-pulse-time', time.toString());
                }
                el.addEventListener('click', pulse);
            },
            unmounted: (el: HTMLElement, binding: any) => {
                el.removeEventListener('click', pulse);
            },
        });
    }
}