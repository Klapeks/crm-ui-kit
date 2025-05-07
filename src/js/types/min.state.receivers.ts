import { DeepReadonly } from "./deep.types";
import { Flatten } from "./flat.types";

export const stateTransporterEvent = (event: string, stateName?: string) => {
    return 'state-transporter:' + event + (stateName ? (':' + stateName) : '');
}

const event = stateTransporterEvent;

function setObjectFieldByFlattenKey<
    S, B extends Flatten<S>, K extends keyof B
>(state: S, flatKey: K, newValue: B[K]): B[K] {
    if (!flatKey) return undefined as any;
    const keysArr = (flatKey as string).split('.');
    let obj: any = state;
            
    // console.log("value (will) changed in", key);
    let i = 0;
    while (i < keysArr.length - 1) {
        if (!obj[keysArr[i]]) {
            obj[keysArr[i]] = {};
        }
        obj = obj[keysArr[i]];
    }
    const oldValue = obj[keysArr[keysArr.length - 1]];
    obj[keysArr[keysArr.length - 1]] = newValue;
    return oldValue as B[K];
}

export interface CreateStateReceiverOptions<
    S extends object, B = Flatten<S>
> {
    websocket: { emit: (...args: any[]) => any, on: (...args: any[]) => any },
    stateName: string,
    logger: { log: (...args: any) => any },
    defaultState?: S,
    onChange?: <K extends keyof B>(
        keyArr: K, value: B[K], oldValue: B[K]
    ) => any,
    onDestroy?: () => any
}

export function createStateReceiver<S extends object>(options: CreateStateReceiverOptions<S>) {
    const ws = options.websocket;
    const _state = JSON.parse(JSON.stringify(options.defaultState || {}));

    ws.on(event('state-update', options.stateName), (keysArr: any, value: any) => {
        try {
            const oldValue = setObjectFieldByFlattenKey(_state, keysArr, value);
            if (options.onChange && oldValue != value) {
                options.onChange(keysArr.join('.') as any, value, oldValue);
            }
        } catch (err) {
            console.log("Error while flow-meters:state-update", err);
            console.log("keys:", keysArr, '| value:', value);
        }
    });
    ws.on(event('full-state-update', options.stateName), (newState: any) => {
        Object.keys(newState).forEach(key => _state[key] = newState[key]);
    });
    ws.on(event('destroy', options.stateName), () => {
        if (options.onDestroy) options.onDestroy();
    });


    ws.emit(event('client:join'), options.stateName);
    ws.on('connect', () => {
        ws.emit(event('client:join'), options.stateName);
    });
    
    return {
        state: _state as DeepReadonly<S>,
        refreshState: () => {
            ws.emit(event('client:get-full-state'), options.stateName);
        }
    };
}