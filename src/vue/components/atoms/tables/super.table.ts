import SuperTableVue from "./SuperTableComponent.vue"

export namespace SuperTable {
    export const Table = SuperTableVue;

    export interface TableColumnSetting<T = any> {
        name: string,
        /** @default stringify */
        parseData?: (data: T) => string | number,
        /** @default true */
        show?: boolean | (() => boolean) | number,
        html?: (data: T) => string
    }
    export interface Paginable {
        page: number,
        total: number,
        elements: number,
        setPage: (page: any) => any
        searchInput?: string,
        doSearchInput?: (event: any) => any
    }
    export type ActionsTableColumnSetting<T> = {
        disabled?: string
    } & Omit<TableColumnSetting<T>, 'show'>

    export type TableColumns<T = any> = {
        [key in keyof T]?: TableColumnSetting<T> | string
    } & {
        _rowStyle?: (data: T) => string | null | undefined,
        _index?: Omit<TableColumnSetting<T>, 'parseData'> | string,
        actions?: ActionsTableColumnSetting<T> | string
    }
    export function showable(
        name: string, show: TableColumnSetting['show'],
        parseData?: TableColumnSetting['parseData']
    ): TableColumnSetting {
        return { name, show, parseData };
    }
    export function showableHTML(
        name: string, show: TableColumnSetting['show'],
        html?: TableColumnSetting['html']
    ): TableColumnSetting {
        return { name, show, html };
    }

}


export interface PaginableTableOptions<
    T extends object,
    TableAddons extends object = {}
> {
    columns: SuperTable.TableColumns<T & TableAddons>,
    elementsPerPage?: number,
    hidePagination?: boolean,
    fetchData: (options: { 
        limit: number, 
        offset: number 
    }) => Promise<{ 
        data: T[], 
        totalRecords: number 
    }>
}