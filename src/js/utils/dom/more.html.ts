

export const moreHtmls = {
    eyeLink(link: string, options?: {
        onclick?: string | null,
        style?: string | null
    }) {
        if (options?.onclick) {
            if (!options.onclick.includes('return false')) {
                options.onclick += '; return false';
            }
            options.onclick = `onclick="${onclick}"`
        }
        if (options?.style) {
            options.style = `style="${options.style}"`;
        }
        return `
            <a class="table-preview-button eye button solid" href="${link}" 
            ${options?.onclick || ''} ${options?.style || ''}>
                <i class="fa-regular fa-eye"></i>
            </a>
        `;
    },
    badge(text: string, color: string, type = 'solid') {
        return `<div class="badge ${type} ${color}">${text}</div>`
    }
}