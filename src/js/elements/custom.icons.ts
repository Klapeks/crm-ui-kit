

export interface CustomIconOptions {
    id: string,
    imageUrl: string,
    backgroundSizeMultiplier?: number,
    backgroundPosition?: "center",
    borderRadiusPercentage?: number
}

const allIcons = (window as any).__uikit_customIconsMap || (
    (window as any).__uikit_customIconsMap = new Map()
) as Map<string, CustomIconOptions>;

export const customIcons = {
    createIcon(icon: CustomIconOptions) {
        if (icon.id.startsWith('custom:')) {
            icon.id = icon.id.substring(7);
        }
        allIcons.set(icon.id, icon);
    },
    getIcon(iconId: string): CustomIconOptions | null {
        if (iconId.startsWith('custom:')) {
            iconId = iconId.substring(7);
        }
        return allIcons.get(iconId) || null;
    },
}