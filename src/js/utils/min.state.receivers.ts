export const stateTransporterEvent = (event: string, stateName?: string) => {
    return 'state-transporter:' + event + (stateName ? (':' + stateName) : '');
}

const event = stateTransporterEvent;

function setObjectFieldByFlattenKey(state: any, flatKey: string, newValue: any) {
    if (!flatKey || !state) return undefined as any;
    const keysArr = (flatKey as string).split('.');
    let obj: any = state;
            
    // console.log("value (will) changed in", key);
    for (let i = 0; i < keysArr.length - 1; i++) {
        if (!obj[keysArr[i]]) {
            obj[keysArr[i]] = {};
        }
        obj = obj[keysArr[i]];
    }
    const oldValue = obj[keysArr[keysArr.length - 1]];
    obj[keysArr[keysArr.length - 1]] = newValue;
    return oldValue;
}

export interface CreateStateReceiverOptions<SH extends object> {
    websocket: { emit: (...args: any[]) => any, on: (...args: any[]) => any },
    stateName: string,
    stateHolder: {
        object: SH,
        field: keyof SH
    },
    logger?: { log: (...args: any) => any },
    // onChange?: <K extends keyof B>(
    //     keyArr: K, value: B[K], oldValue: B[K]
    // ) => any,
    onDestroy?: () => any
}

export function createStateReceiver<SH extends object>(options: CreateStateReceiverOptions<SH>) {
    const logger = options.logger || console;
    const ws = options.websocket;

    ws.on(event('state-update', options.stateName), (keysArr: any, value: any) => {
        try {
            if (!options.stateHolder.object[options.stateHolder.field]) return;
            const oldValue = setObjectFieldByFlattenKey(
                options.stateHolder.object[options.stateHolder.field], 
                keysArr, value);
            // if (options.onChange && oldValue != value) {
            //     options.onChange(keysArr.join('.') as any, value, oldValue);
            // }
        } catch (err) {
            logger.log("Error while flow-meters:state-update", err);
            logger.log("keys:", keysArr, '| value:', value);
        }
    });
    ws.on(event('full-state-update', options.stateName), (newState: any) => {
        options.stateHolder.object[options.stateHolder.field] = newState;
        // Object.keys(newState).forEach(key => _state[key] = newState[key]);
    });
    ws.on(event('destroy', options.stateName), () => {
        if (options.onDestroy) options.onDestroy();
    });


    ws.emit(event('client:join'), options.stateName);
    ws.on('connect', () => {
        ws.emit(event('client:join'), options.stateName);
    });
    
    return {
        refreshState: () => {
            ws.emit(event('client:get-full-state'), options.stateName);
        }
    };
}