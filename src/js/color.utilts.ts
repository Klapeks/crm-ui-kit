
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

function toRGBInt(hex: HexColor): number;
function toRGBInt(color: RGBColor): number;
function toRGBInt(color: string | RGBColor): number {
    if (typeof color === "string") color = toRGBColor(color);
    return (color[0] << 16) + (color[1] << 8) + color[2]
}

function toHex(int: number): string;
function toHex(color: RGBColor): string;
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

const colorUtils = {
    toRGBColor, toRGBInt, toHex, toHSL
};

export default colorUtils;