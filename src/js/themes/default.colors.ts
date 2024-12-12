
const defaultColors = {
    red: "#EA5455",
    orange: "#FF9F43",
    yellow: "#FEDE5C",
    green: "#28C76F",
    blue: "#5555ff",
    cyan: "#00CFE8",
    purple: "#7367F0",

    pink: "#F0B7CE",
    gray: "#818390",
    white: "#FFFFFF",
    black: "#000000"

    // old-colors 
    // gray: "#818390",
    // red: "#C53232",
    // yellow: "#ff9100",
    // green: "#299242",
    // blue: "#5555ff",
    // cyan: "#32ADE6",
    // purple: "#5555ff",
} as const;


export type DefaultColor = keyof typeof defaultColors;

export const backgroundOrientedTextColor: {
    // default is white
    [color in DefaultColor]?: 'dark' | 'light'
} = {
    white: 'dark',
    pink: 'dark',
    yellow: 'dark',
    cyan: 'dark'
}

export default defaultColors;