import colorSchemes, { defaultColorScheme } from './themes/color.schemes';
import defaultColors, { type DefaultColor } from './themes/default.colors';
import defaultThemes from './themes/default.themes';
import themes from './themes/themes';
import type { ThemeOptions } from './types';
import { createStateReceiver } from './types/min.state.receivers';

export * from './color.utilts';

export * from './types/deep.types';
export * from './types/flat.types';

export {
    colorSchemes,
    defaultColorScheme,

    defaultColors,
    DefaultColor,

    defaultThemes,
    themes,
    ThemeOptions,
    
    createStateReceiver
}