
export type RGBColor = [number, number, number];
export type HexColor = `#${string}`;

function toRGBColor(hex: HexColor | string): RGBColor {
    if (!hex.startsWith('#')) hex = '#' + hex;
    return [
        parseInt(hex.substring(1,3), 16),
        parseInt(hex.substring(3,5), 16),
        parseInt(hex.substring(5,7), 16)
    ];
}

function toRGBInt(color: HexColor | RGBColor): number {
    if (typeof color === "string") color = toRGBColor(color);
    return (color[0] << 16) + (color[1] << 8) + color[2]
}

function toHex(color: number | RGBColor): HexColor {
    if (typeof color != "number") {
        color = toRGBInt(color);
    }
    let a = color.toString(16);
    while(a.length < 6) a = '0'+a;
    return `#${a}`;
}

function toHSL(color: HexColor | RGBColor) {
    if (!Array.isArray(color)) {
        color = toRGBColor(color);
    }
    let r = color[0] / 255;
    let g = color[1] / 255;
    let b = color[2] / 255;
    const l = Math.max(r, g, b);
    const s = l - Math.min(r, g, b);
    const h = s ? l === r ? (g - b) / s : l === g
            ? 2 + (b - r) / s : 4 + (r - g) / s : 0;
    return [
        60 * h < 0 ? 60 * h + 360 : 60 * h,
        100 * (s ? (l <= 0.5 ? s / (2 * l - s) 
            : s / (2 - (2 * l - s))) : 0),
        (100 * (2 * l - s)) / 2,
    ];
}

export const colorUtils = {
    toRGBColor, toRGBInt, toHex, toHSL,

    // dont work
    // isTextMustBeBlackOrWhite(color: HexColor | RGBColor | number): 'black' | 'white' {
    //     if (typeof color != 'number') {
    //         color = toRGBInt(color);
    //     }
    //     const r = (color >> 16) & 0xff;
    //     const g = (color >> 8) & 0xff;
    //     const b = color & 0xff;
    //     const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    //     return luminance > 186 ? 'black' : 'white';
    // }
};