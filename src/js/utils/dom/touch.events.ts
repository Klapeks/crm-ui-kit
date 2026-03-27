
export type TouchDirection = "left" | "right" | "up" | "down";

export function createTouchListener(callback: (direction: TouchDirection, event: TouchEvent) => any) {
    let xDown: number = 0;
    let yDown: number = 0;
    return {
        touchStart(event: TouchEvent) {
            if (event.defaultPrevented) return;
            xDown = event.touches[0].clientX;
            yDown = event.touches[0].clientY;
        },
        touchMove: (event: TouchEvent) => {
            if (event.defaultPrevented) return;
            if (!xDown || !yDown) return;
            let dx = xDown - event.touches[0].clientX;
            let dy = yDown - event.touches[0].clientY;
            if (Math.abs(dx) > Math.abs(dy)) {
                if (dx > 0) callback("left", event);
                else callback("right", event);
            } else {
                if (dy > 0) callback("down", event);
                else callback("up", event)
            }
            xDown = 0;
            yDown = 0;
        }
    }
}