

const firstClickArray = [] as ((event: MouseEvent) => void)[];
export function onFirstRandomClick(callback: (event: MouseEvent) => void, timeout: number = 0) {
    setTimeout(() => firstClickArray.push(callback), timeout);
}
document.addEventListener('click', (e) => {
    firstClickArray.forEach(c => c(e));
    firstClickArray.length = 0;
});