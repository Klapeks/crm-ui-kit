import rippleDirective from "./ripple.directive";

const directives = {
    enableAll(app: any) {
        rippleDirective.enable(app);
        
        app.directive('grid', {
            mounted: (el: HTMLElement) => {
                el.style.gridTemplateColumns = `repeat(${el.childNodes.length}, 1fr)`;
            }
        });
        app.directive('gap', {
            mounted: (el: HTMLElement, binding: any) => {
                el.style.gap = binding.value + 'px';
            }
        });
    }
}
export default directives;