

export interface CustomIconOptions {
    id: string,
    imageUrl: string,
    backgroundSizeMultiplier?: number,
    backgroundPosition?: "center",
    borderRadiusPercentage?: number
}

export const customIcons = {
    allIcons: new Map<string, CustomIconOptions>(),
    createIcon(icon: CustomIconOptions) {
        if (icon.id.startsWith('custom:')) {
            icon.id = icon.id.substring(7);
        }
        customIcons.allIcons.set(icon.id, icon);
    },
    getIcon(iconId: string): CustomIconOptions | null {
        if (iconId.startsWith('custom:')) {
            iconId = iconId.substring(7);
        }
        return customIcons.allIcons.get(iconId) || null;
    },
}

;(window as any).customIcons1 = customIcons;