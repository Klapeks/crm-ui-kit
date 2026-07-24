import { useBigWashUiKitOptions } from "../../../vue";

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


    async getRawFileWithProgress(
        url: string, cb?: (percents: number) => void
    ) {
        const { uiKit } = useBigWashUiKitOptions();
        if (!uiKit?.axios?.axiosLib) throw "No axiosLib setted in useBigWashUiKitOptions";

        const headers = {} as any;
        if (uiKit.axios.getAuthorizationToken) {
            const token = await uiKit.axios.getAuthorizationToken();
            if (token) headers[uiKit.axios.authorizationHeader || 'authorization'] = token;
        }

        return (await uiKit.axios.axiosLib.get(url, {
            headers: headers,
            responseType: 'blob',
            onDownloadProgress(progressEvent: any) {
                if (!cb) return;
                cb(progressEvent.progress || 0);
            },
        })).data as Blob;
    },
    async downloadFileWithProgress(
        url: string, fileName: string, 
        downloadCallback?: (percents: number) => void
    ) {
        if (!fileName) fileName = url.substring(url.lastIndexOf('/')+1);
        const data = await domFileUtils.getRawFileWithProgress(url, downloadCallback);

        const href = URL.createObjectURL(data);
        const link = document.createElement('a');
        link.href = href;
        link.setAttribute('download', fileName);

        document.body.appendChild(link);
        link.click(); // downloading
        
        document.body.removeChild(link);
        URL.revokeObjectURL(href);
    },
}