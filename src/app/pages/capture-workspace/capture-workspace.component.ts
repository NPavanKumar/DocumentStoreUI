import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import {
  BATCH_COLUMNS,
  DOCUMENT_COLUMNS,
  SAMPLE_BATCHES,
  SAMPLE_DOCUMENTS,
  SAMPLE_USERS,
  USER_COLUMNS,
} from '../../data/sample-datasets';
import {
  BatchRecord,
  CaptureScreen,
  DocumentRecord,
  UserRecord,
} from '../../models/document-capture.models';
import { DataGridComponent } from '../../shared/data-grid/data-grid.component';
import { DataGridStateService } from '../../shared/data-grid/data-grid-state.service';

@Component({
  selector: 'app-capture-workspace',
  standalone: true,
  imports: [DataGridComponent],
  providers: [DataGridStateService],
  templateUrl: './capture-workspace.component.html',
  styleUrl: './capture-workspace.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaptureWorkspaceComponent {
  private readonly gridState = inject(DataGridStateService<DocumentRecord | BatchRecord | UserRecord>);

  readonly activeScreen = signal<CaptureScreen>('documents');
  readonly simulateEmpty = signal<boolean>(false);
  readonly lastSelectedSummary = signal<string>('None');

  readonly documentColumns = DOCUMENT_COLUMNS;
  readonly batchColumns = BATCH_COLUMNS;
  readonly userColumns = USER_COLUMNS;

  readonly documents = computed<readonly DocumentRecord[]>(() =>
    this.simulateEmpty() ? [] : SAMPLE_DOCUMENTS,
  );
  readonly batches = computed<readonly BatchRecord[]>(() =>
    this.simulateEmpty() ? [] : SAMPLE_BATCHES,
  );
  readonly users = computed<readonly UserRecord[]>(() =>
    this.simulateEmpty() ? [] : SAMPLE_USERS,
  );

  readonly filterTerm = this.gridState.filterTerm;
  readonly sortState = this.gridState.sortState;
  readonly selectedRow = this.gridState.selectedRow;

  selectScreen(screen: CaptureScreen): void {
    if (this.activeScreen() === screen) {
      return;
    }
    this.activeScreen.set(screen);
    this.gridState.reset();
    this.lastSelectedSummary.set('None');
  }

  onFilterInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.gridState.setFilter(target.value);
  }

  toggleEmptySimulation(): void {
    this.simulateEmpty.update((current) => !current);
    this.gridState.selectRow(null);
    this.lastSelectedSummary.set('None');
  }

  resetGridState(): void {
    this.gridState.reset();
    this.lastSelectedSummary.set('None');
  }

  onRowSelected(row: DocumentRecord | BatchRecord | UserRecord): void {
    if ('fileName' in row) {
      this.lastSelectedSummary.set(`Document #${row.id}: ${row.fileName} (${row.status})`);
      return;
    }
    if ('assignedOperator' in row) {
      this.lastSelectedSummary.set(`Batch #${row.id}: ${row.batchName} (${row.status})`);
      return;
    }
    this.lastSelectedSummary.set(`User #${row.id}: ${row.fullName} (${row.role})`);
  }
}
