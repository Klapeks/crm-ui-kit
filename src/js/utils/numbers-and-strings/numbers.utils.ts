
// function num(num: any): number {
//     return +(num || 0) || 0;
// }

import { useUiKitLocalization } from "../../options";

export function maxPagesOf(elementsPerPage: number, totalElements: number) {
    return (((totalElements - 1) / elementsPerPage) | 0) + 1
}

export const numbersUtils = {
    pad0(num: number, maxlen: number): string {
        return num.toString().padStart(maxlen, '0');
    },
    shortNumber(num: number | string, del = 2) {
        num = +num;
        if (num % 1 === 0) return num;
        del = Math.pow(10, del);
        return Math.round(num * del) / del;
    },
    /**
     * @param num - число перед существительным
     * @param one - одно существительное (1 яблоко, 21 яблоко, 101 яблоко)
     * @param some - несколько (2 яблока, 3 яблока, 4 яблока, 22 яблока)
     * @param many - много (5 яблок, 10 яблок, 25 яблок, 11 яблок, 0 яблок)
     * @returns 
     */
    localization(num: number | undefined | null, 
      one: string, some: string, many: string): string {
        if (!num) return many;
        if (num %100 >= 10 && num % 100 <= 20) {
            return many;
        } 
        switch (num % 10) {
        case 1: return one;
        case 2: case 3: case 4: return some;
        default: return many
        }
    },
    fullTime(ms: number) {
        ms = (ms / 1000) | 0;
        let str = '';
        // // seconds
        // if (ms % 60) {
        //     str = ' ' + (ms % 60) + ' c.' + str;
        // }
        // minutes
        ms = (ms / 60) | 0;
        if (ms % 60) {
            str = ' ' + (ms % 60) + ' ' + useUiKitLocalization('time.minutes-short') + str;
        }
        // hours
        ms = (ms / 60) | 0;
        if (ms % 24) {
            str = ' ' + (ms % 24) + ' ' + useUiKitLocalization('time.hours-short') + str;
        }
        // days
        ms = (ms / 24) | 0;
        if (ms) return ms + ' ' + useUiKitLocalization('time.days-short') + str;
        if (!str) return '0 ' + useUiKitLocalization('time.minutes-short');
        return str.substring(1);
    }
}