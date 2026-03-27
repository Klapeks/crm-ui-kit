
function ripple(this: HTMLElement, event: MouseEvent) {
    // if (!(this instanceof HTMLButtonElement)) return;
    let ripple = document.createElement("span");
    ripple.classList.add("v-button-ripple");
    this.appendChild(ripple);
    let x = event.clientX - this.getBoundingClientRect().left - 50;
    let y = event.clientY - this.getBoundingClientRect().top - 50;
    // console.log('event X Y', x, y, this.className);
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    setTimeout(() => {
        ripple.remove();
    }, 1000);
}

export const rippleDirective = {
    enable(app: any) {
        app.directive('ripple', {
            mounted: (el: HTMLElement) => el.addEventListener('click', ripple),
            unmounted: (el: HTMLElement) => el.removeEventListener('click', ripple),
        })
    }
}