

export const stringUtils = {
    firstUp(str: string) {
        return str[0].toUpperCase() + str.substring(1);
    },
    randomName(len = Math.round(6+Math.random()*10)) {
        const charset = "abcdefghijklmnopaeouiqrstuvwxyz";
        let name = '';
        for (let i = 0; i < len; ++i) {
            name += charset.charAt(Math.floor(Math.random() * charset.length));
            if (i==0) name = name.toUpperCase();
        }
        return name;
    },
    fullLocale(shortLocale: string) {
        switch (shortLocale.toLowerCase()) {
            case "ua": return 'uk-UA';
            case "ru": return 'ru-RU';
            default: return 'en-US';
        }
    },
    replaceAll(string: string, from: string, to: string): string {
        while (string.includes(from)) {
            string = string.replace(from, to);
        }
        return string;
    },
}