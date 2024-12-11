
const defaultColors = {
    // new-colors (by Yehor)
    gray: "#818390",
    red: "#EA5455",
    yellow: "#FF9F43",
    green: "#28C76F",
    blue: "#5555ff",
    cyan: "#00CFE8",
    purple: "#7367F0",
    white: "#FFFFFF",
    black: "#000000"

    // old-colors (by Klapeks)
    // gray: "#818390",
    // red: "#C53232",
    // yellow: "#ff9100",
    // green: "#299242",
    // blue: "#5555ff",
    // cyan: "#32ADE6",
    // purple: "#5555ff",
} as const;

export type DefaultColor = keyof typeof defaultColors;

export default defaultColors;