import directives from './src/vue/directives';

const vueBigWashKit = {
    init(vueApp: any) {
        directives.enableAll(vueApp);
    }
}

export default vueBigWashKit;