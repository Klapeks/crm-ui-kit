import { easyAnimations } from "../../../js";

function pulse(this: HTMLElement, event: MouseEvent) {
    easyAnimations.pulse(this);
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