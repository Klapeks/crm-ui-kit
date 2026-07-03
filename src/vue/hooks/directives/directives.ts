import { clickPulseDirective } from "./click-pulse.directive";
import { rippleDirective } from "./ripple.directive";
import { themeDirective } from "./theme.directive";

export const directives = {
    enableAll(app: any) {
        clickPulseDirective.enable(app);
        rippleDirective.enable(app);
        themeDirective.enable(app);
        
        app.directive('grid', {
            mounted: (el: HTMLElement, binding: any) => {
                let amount = binding.value || el.childElementCount;
                el.style.gridTemplateColumns = `repeat(${amount}, 1fr)`;
            }
        });
        app.directive('grid-autofill', {
            mounted: (el: HTMLElement, binding: any) => {
                let width = binding.value || 250;
                el.style.gridTemplateColumns = `repeat(auto-fill, minmax(${width}px, 1fr))`;
            }
        });
        app.directive('gap', {
            mounted: (el: HTMLElement, binding: any) => {
                el.style.gap = binding.value + 'px';
            }
        });
        app.directive('box', {
            mounted: (el: HTMLElement, binding: any) => {
                el.style.minWidth = binding.value + 'px';
                el.style.height = binding.value + 'px';
            }
        });
        app.directive('auto-check', {
            mounted: (el: HTMLElement, binding: any) => {
                if (!(el instanceof HTMLLabelElement)) return;
                el.addEventListener('click', () => {
                    let i = el.parentElement?.querySelectorAll('input')?.[0];
                    if (i instanceof HTMLInputElement) {
                        if (i.getAttribute('unclickable')) return;
                        i.click();
                    }
                })
            }
        });
        app.directive('auto-input', {
            mounted: (el: HTMLElement, binding: any) => {
                if (!(el instanceof HTMLLabelElement)) return;
                el.addEventListener('click', () => {
                    let i = el.parentElement?.querySelectorAll('input')?.[0];
                    if (i instanceof HTMLInputElement) i.focus()
                })
            }
        });
        app.directive('uncheckable', {
            mounted: (el: HTMLElement, binding: any) => {
                if (!(el instanceof HTMLInputElement)) return;
                el.addEventListener('click', function() {
                    this.checked = !this.checked;
                })
            }
        });
    }
}