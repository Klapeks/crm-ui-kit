
function toFixed(number: number, afterComma: number) {
    if (!afterComma) return Math.round(number);
    if ((number | 0) == number) return number;
    afterComma = Math.pow(10, afterComma);
    return Math.round(number * afterComma) / afterComma;
}

export const domFileUtils = {

    fileSize(size: number, afterComma = 1) {
        if (Number.isNaN(size)) return size as any;
        if (size <= 1000) return size + " байт";
        size /= 1000;
        if (size <= 1000) return toFixed(size, afterComma) + " КБ";
        size /= 1000;
        if (size <= 1000) return toFixed(size, afterComma) + " МБ";
        size /= 1000;
        return toFixed(size, afterComma) + " ГБ";
    },
    downloadFile(url: string, name?: string) {
        if (!name) name = url.substring(url.lastIndexOf('/')+1);
        const link = document.createElement("a");
        // alert('name: '+name);
        link.download = name; // filename
        link.href = url; // url to load file
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },
}