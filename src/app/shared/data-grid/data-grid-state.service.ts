import { Injectable, signal } from '@angular/core';
import { DataGridColumn, SortState } from './data-grid.models';

/**
 * Dedicated signal-based state service for the reusable Data Grid.
 * Owns selected row, active filter term, and current sort order so the grid
 * component stays stateless/presentational with ChangeDetectionStrategy.OnPush.
 */
@Injectable({
  providedIn: 'root',
})
export class DataGridStateService<T extends object = Record<string, unknown>> {
  private readonly _selectedRow = signal<T | null>(null);
  private readonly _filterTerm = signal<string>('');
  private readonly _sortState = signal<SortState<T> | null>(null);

  readonly selectedRow = this._selectedRow.asReadonly();
  readonly filterTerm = this._filterTerm.asReadonly();
  readonly sortState = this._sortState.asReadonly();

  selectRow(row: T | null): void {
    this._selectedRow.set(row);
  }

  setFilter(term: string): void {
    this._filterTerm.set(term);
  }

  toggleSort(columnKey: keyof T & string): void {
    const current = this._sortState();

    if (!current || current.columnKey !== columnKey) {
      this._sortState.set({ columnKey, direction: 'asc' });
      return;
    }

    if (current.direction === 'asc') {
      this._sortState.set({ columnKey, direction: 'desc' });
      return;
    }

    this._sortState.set(null);
  }

  setSort(sort: SortState<T> | null): void {
    this._sortState.set(sort);
  }

  reset(): void {
    this._selectedRow.set(null);
    this._filterTerm.set('');
    this._sortState.set(null);
  }

  /**
   * Produces a filtered and sorted view of the supplied rows without mutating the source array.
   */
  projectRows<TRow extends T>(
    rows: readonly TRow[],
    columns: readonly DataGridColumn<TRow>[],
  ): readonly TRow[] {
    const normalizedFilter = this._filterTerm().trim().toLowerCase();
    const activeSort = this._sortState() as SortState<TRow> | null;

    const filtered = normalizedFilter
      ? rows.filter((row) => this.matchesFilter(row, columns, normalizedFilter))
      : rows;

    if (!activeSort) {
      return filtered;
    }

    const { columnKey, direction } = activeSort;
    const multiplier = direction === 'asc' ? 1 : -1;

    return [...filtered].sort((a, b) => compareValues(a[columnKey], b[columnKey]) * multiplier);
  }

  private matchesFilter<TRow extends T>(
    row: TRow,
    columns: readonly DataGridColumn<TRow>[],
    normalizedFilter: string,
  ): boolean {
    return columns.some((column) => {
      const rawValue = row[column.key];
      const formattedValue = column.formatter ? column.formatter(rawValue, row) : stringifyValue(rawValue);
      return formattedValue.toLowerCase().includes(normalizedFilter);
    });
  }
}

function stringifyValue(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  return String(value);
}

function compareValues(a: unknown, b: unknown): number {
  if (a === b) {
    return 0;
  }
  if (a === null || a === undefined) {
    return 1;
  }
  if (b === null || b === undefined) {
    return -1;
  }
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  if (typeof a === 'boolean' && typeof b === 'boolean') {
    return Number(a) - Number(b);
  }
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime();
  }

  return String(a).localeCompare(String(b), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}
