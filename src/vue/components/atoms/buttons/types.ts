import { markRaw, type Component as TComponent } from 'vue';
import type { Component, DefineComponent, ExtractPropTypes } from 'vue';

export type SegmentPickerPage<C extends Component> = {
    page: string;
    icon: string;
    iconSize?: number;
    name: string;
    component: C;
    props?: C extends new (...args: any) => any
        ? InstanceType<C>['$props'] : never;
};

export function defineSegmentPage<
    C extends TComponent
>(page: SegmentPickerPage<C>) {
    if (page.component) {
        page.component = markRaw(page.component);
    }
    return page;
}