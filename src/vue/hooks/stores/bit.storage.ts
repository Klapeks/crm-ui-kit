import { defineStore } from "pinia";
import { bits } from "../../../js";


function defineBitStorage(id: string, defaultBits: number = 0) {
    const storedBits = localStorage.getItem('BitS-'+id);
    if (storedBits && Number.isFinite(+storedBits)) {
        defaultBits = +storedBits;
    }
    
    return defineStore('bs-' + id, {
        state: () => ({
            bitArray: defaultBits,
            defaultValue: defaultBits
        }),
        actions: {
            has(position: number) {
                return bits.has(this.bitArray, position);
            },
            set(position: number, b: boolean | 1 | 0) {
                if (b) this.bitArray = bits.add(this.bitArray, position);
                else this.bitArray = bits.remove(this.bitArray, position);
                if (this.bitArray == this.defaultValue) {
                    localStorage.removeItem('BitS-' + id);
                }
                localStorage.setItem('BitS-' + id, this.bitArray.toString());
            },
            toggle(position: number) {
                return this.set(position, !this.has(position));
            },
            mapInto<T>(array: T[]): T[] {
                const newArray = [] as T[];
                for (let i = 0; i < array.length; i++) {
                    if (!this.has(i+1)) continue;
                    newArray.push(array[i])
                }
                return newArray;
            }
        }
    });
}

const _cache = {} as Record<string, ReturnType<ReturnType<typeof defineBitStorage>>>;
function useBitStorage(id: string, defaultBits?: number) {
    if (_cache[id]) {
        if (defaultBits !== undefined) {
            _cache[id].defaultValue = defaultBits;
        }
        return _cache[id];
    }
    _cache[id] = defineBitStorage(id, defaultBits)();
    return _cache[id];
}

export default useBitStorage;