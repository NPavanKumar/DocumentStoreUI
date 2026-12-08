import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { DataGridColumn } from './data-grid.models';
import { DataGridStateService } from './data-grid-state.service';

@Component({
  selector: 'app-data-grid',
  standalone: true,
  templateUrl: './data-grid.component.html',
  styleUrl: './data-grid.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridComponent<T extends object> {
  private readonly gridState = inject(DataGridStateService<T>);

  readonly columns = input.required<readonly DataGridColumn<T>[]>();
  readonly data = input.required<readonly T[]>();
  readonly emptyMessage = input<string>('No records found.');

  readonly rowSelected = output<T>();

  readonly selectedRow = this.gridState.selectedRow;
  readonly filterTerm = this.gridState.filterTerm;
  readonly sortState = this.gridState.sortState;

  readonly processedRows = computed(() =>
    this.gridState.projectRows(this.data(), this.columns()),
  );

  readonly hasActiveFilter = computed(() => this.filterTerm().trim().length > 0);

  onSortHeaderClick(column: DataGridColumn<T>): void {
    if (column.sortable === false) {
      return;
    }
    this.gridState.toggleSort(column.key);
  }

  onRowClick(row: T): void {
    this.gridState.selectRow(row);
    this.rowSelected.emit(row);
  }

  onRowKeyDown(event: KeyboardEvent, row: T): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onRowClick(row);
    }
  }

  clearFilter(): void {
    this.gridState.setFilter('');
  }

  isRowSelected(row: T): boolean {
    return this.selectedRow() === row;
  }

  getAriaSort(column: DataGridColumn<T>): 'ascending' | 'descending' | 'none' | null {
    if (column.sortable === false) {
      return null;
    }

    const activeSort = this.sortState();
    if (!activeSort || activeSort.columnKey !== column.key) {
      return 'none';
    }

    return activeSort.direction === 'asc' ? 'ascending' : 'descending';
  }

  getSortDirectionForColumn(column: DataGridColumn<T>): 'asc' | 'desc' | null {
    const activeSort = this.sortState();
    if (!activeSort || activeSort.columnKey !== column.key) {
      return null;
    }
    return activeSort.direction;
  }

  formatCell(column: DataGridColumn<T>, row: T): string {
    const rawValue = row[column.key];
    if (column.formatter) {
      return column.formatter(rawValue, row);
    }
    if (rawValue === null || rawValue === undefined) {
      return '—';
    }
    if (rawValue instanceof Date) {
      return rawValue.toLocaleString();
    }
    return String(rawValue);
  }

  getBadgeVariant(column: DataGridColumn<T>, row: T): string {
    const normalized = this.formatCell(column, row).trim().toLowerCase();

    if (
      normalized === 'completed' ||
      normalized === 'verified' ||
      normalized === 'active' ||
      normalized === 'low'
    ) {
      return 'badge-success';
    }
    if (normalized === 'processing' || normalized === 'queued' || normalized === 'normal') {
      return 'badge-info';
    }
    if (normalized === 'review required' || normalized === 'high') {
      return 'badge-warning';
    }
    if (normalized === 'failed' || normalized === 'critical' || normalized === 'inactive') {
      return 'badge-danger';
    }
    return 'badge-neutral';
  }
}
