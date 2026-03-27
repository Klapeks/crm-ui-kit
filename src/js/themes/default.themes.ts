import colorSchemes, { defaultColorScheme } from './color.schemes';
import { ThemeOptions } from './theme.types';

export const lightTheme: ThemeOptions['themeColors'] = {
    textColor: "#000",
    invertedTextColor: "#FFF",
    backgroundColor: "#F2F2F2",
    componentColor: "#FFF",
    componentShadow: [
        'rgb(0 0 0 / 13%) 0px 1.6px 3.6px 0px',
        'rgb(0 0 0 / 11%) 0px 0.3px 0.9px 0px'
    ].join(','),
    noneColor: "#c0c0c0",

    darkInversion: false,
    lightInversion: true,
}
export const darkTheme: ThemeOptions['themeColors'] = {
    textColor: "#FFF",
    invertedTextColor: "#000",
    backgroundColor: "#25293C",
    componentColor: "#2F3349",
    componentShadow: [
        '0 3px 9px 1px rgba(12, 16, 27, 0.07)',
        '0 9px 8px rgba(12, 16, 27, 0.005)',
        '0 1px 6px 4px rgba(12, 16, 27, 0.04)'
    ].join(','),
    noneColor: "#5f6571",

    darkInversion: true,
    lightInversion: false,
}

defaultColorScheme.themeColors = lightTheme;

colorSchemes.createColorScheme({
    name: "light",
    themeColors: lightTheme
})
colorSchemes.createColorScheme({
    name: "dark",
    themeColors: darkTheme
})

const defaultThemes = {
    lightTheme,
    darkTheme
}
export default defaultThemes;