

export interface MoreHtmlButtonOptions {
    onclick?: string | null,
    style?: string | null
}

function fixOptions(options?: MoreHtmlButtonOptions) {
    if (options?.onclick) {
        if (!options.onclick.includes('return false')) {
            options.onclick += '; return false';
        }
        options.onclick = `onclick="${options.onclick}"`
    }
    if (options?.style) {
        options.style = `style="${options.style}"`;
    }
}

export const moreHtmls = {
    eyeLink(link: string, options?: MoreHtmlButtonOptions) {
        fixOptions(options);
        return `
            <a class="table-preview-button eye" href="${link}" 
            ${options?.onclick || ''} ${options?.style || ''}>
                <i class="fa-regular fa-eye"></i>
            </a>
        `;
    },
    badge(text: string, color: string, type = 'solid') {
        return `<div class="badge ${type} ${color}">${text}</div>`
    },
    otherLink(link: string, options?: MoreHtmlButtonOptions) {
        fixOptions(options);
        return `
            <a class="table-preview-button other-link" href="${link}" 
            ${options?.onclick || ''} ${options?.style || ''}>
                <i class="fa-solid fa-up-right"></i>
            </a>
        `;
    }
}