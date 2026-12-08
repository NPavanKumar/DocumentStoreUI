export type SortDirection = 'asc' | 'desc';

export interface SortState<T extends object = object> {
  readonly columnKey: keyof T & string;
  readonly direction: SortDirection;
}

export type ColumnAlignment = 'left' | 'center' | 'right';

export interface DataGridColumn<T extends object> {
  readonly key: keyof T & string;
  readonly header: string;
  readonly sortable?: boolean;
  readonly width?: string;
  readonly align?: ColumnAlignment;
  readonly badge?: boolean;
  readonly formatter?: (value: T[keyof T & string], row: T) => string;
}
