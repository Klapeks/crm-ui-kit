

export interface CustomIconOptions {
    id: string,
    imageUrl: string,
    backgroundSizeMultiplier?: number,
    backgroundPosition?: "center",
    borderRadiusPercentage?: number
}

const allIcons = new Map<string, CustomIconOptions>();
console.log("CUSTOM-ICONS");

export const customIcons = {
    createIcon(icon: CustomIconOptions) {
        console.log("Create custom icons:", icon);
        allIcons.set(icon.id, icon);
    },
    getIcon(iconId: string): CustomIconOptions | null {
        if (iconId.startsWith('custom:')) {
            iconId = iconId.substring(7);
        }
        return allIcons.get(iconId) || null;
    },
}

;(window as any).customIcons = {
    createIcon: customIcons.createIcon,
    getIcon: customIcons.getIcon,
    allIcons
};