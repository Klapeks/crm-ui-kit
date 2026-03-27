

export const raskladka = [
    `йцукенгшщзхъфывапролджэячсмитьбю.ЙЦУКЕНГШЩЗХЪ/ФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,іІ`,
    `qwertyuiop[]asdfghjkl;'zxcvbnm,./QWERTYUIOP{}|ASDFGHJKL:"ZXCVBNM<>?sS`
]

export function fixRaskladka(input: string) {
    if (!input) return input;
    const arr = input.split('');
    let change = false;
    for (let key of arr) {
        if (key.toUpperCase() != key.toLowerCase()) {
            if (raskladka[0].includes(key)) {
                change = true;
                break;
            }
        }
    }
    if (!change) return input;
    let index = -1;
    for (let i = 0; i < arr.length; i++) {
        index = raskladka[0].indexOf(arr[i]);
        if (index >= 0) arr[i] = raskladka[1][index];
    }
    return arr.join('');
}