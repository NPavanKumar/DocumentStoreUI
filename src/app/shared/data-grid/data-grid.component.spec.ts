import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DataGridComponent } from './data-grid.component';
import { DataGridColumn } from './data-grid.models';
import { DataGridStateService } from './data-grid-state.service';

interface TestDoc {
  readonly id: number;
  readonly name: string;
  readonly pages: number;
}

@Component({
  standalone: true,
  imports: [DataGridComponent],
  providers: [DataGridStateService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-data-grid
      [columns]="columns()"
      [data]="rows()"
      [emptyMessage]="emptyMessage()"
      (rowSelected)="lastSelected = $event"
    />
  `,
})
class TestHostComponent {
  readonly columns = signal<readonly DataGridColumn<TestDoc>[]>([
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Name' },
    { key: 'pages', header: 'Pages' },
  ]);

  readonly rows = signal<readonly TestDoc[]>([
    { id: 2, name: 'zeta.pdf', pages: 10 },
    { id: 1, name: 'alpha.pdf', pages: 3 },
    { id: 3, name: 'beta.pdf', pages: 7 },
  ]);

  readonly emptyMessage = signal('No test documents.');
  lastSelected: TestDoc | null = null;
}

describe('DataGridComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();
  });

  it('should render dynamic columns and rows', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const headers = Array.from(el.querySelectorAll('thead th')).map((th) =>
      th.textContent?.replace(/[▲▼⇅]/g, '').trim(),
    );
    expect(headers).toEqual(['ID', 'Name', 'Pages']);

    const bodyRows = el.querySelectorAll('tbody tr.grid-row');
    expect(bodyRows.length).toBe(3);
  });

  it('should emit rowSelected and update DataGridStateService on row click', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    const stateService = fixture.debugElement.injector.get(DataGridStateService<TestDoc>);
    const el = fixture.nativeElement as HTMLElement;
    const secondRow = el.querySelectorAll('tbody tr.grid-row')[1] as HTMLTableRowElement;

    secondRow.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.lastSelected).toEqual({
      id: 1,
      name: 'alpha.pdf',
      pages: 3,
    });
    expect(stateService.selectedRow()).toEqual({
      id: 1,
      name: 'alpha.pdf',
      pages: 3,
    });
    expect(secondRow.classList.contains('is-selected')).toBe(true);
  });

  it('should sort ascending, descending, and reset on header clicks via DataGridStateService', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    const stateService = fixture.debugElement.injector.get(DataGridStateService<TestDoc>);
    const el = fixture.nativeElement as HTMLElement;
    const nameSortButton = el.querySelectorAll('thead button.sort-button')[1] as HTMLButtonElement;

    // 1st click -> ascending
    nameSortButton.click();
    fixture.detectChanges();
    expect(stateService.sortState()).toEqual({ columnKey: 'name', direction: 'asc' });
    let firstRowName = el.querySelector('tbody tr.grid-row td:nth-child(2)')?.textContent?.trim();
    expect(firstRowName).toBe('alpha.pdf');

    // 2nd click -> descending
    nameSortButton.click();
    fixture.detectChanges();
    expect(stateService.sortState()).toEqual({ columnKey: 'name', direction: 'desc' });
    firstRowName = el.querySelector('tbody tr.grid-row td:nth-child(2)')?.textContent?.trim();
    expect(firstRowName).toBe('zeta.pdf');

    // 3rd click -> reset
    nameSortButton.click();
    fixture.detectChanges();
    expect(stateService.sortState()).toBeNull();
    firstRowName = el.querySelector('tbody tr.grid-row td:nth-child(2)')?.textContent?.trim();
    expect(firstRowName).toBe('zeta.pdf');
  });

  it('should filter rows through DataGridStateService and show empty state when no matches', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    const stateService = fixture.debugElement.injector.get(DataGridStateService<TestDoc>);
    const el = fixture.nativeElement as HTMLElement;

    stateService.setFilter('beta');
    fixture.detectChanges();
    expect(el.querySelectorAll('tbody tr.grid-row').length).toBe(1);

    stateService.setFilter('non-existent-doc');
    fixture.detectChanges();
    expect(el.querySelectorAll('tbody tr.grid-row').length).toBe(0);
    expect(el.querySelector('.empty-state')?.textContent).toContain('No matching records');
  });

  it('should display emptyMessage when data is empty', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.rows.set([]);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('tbody tr.grid-row').length).toBe(0);
    expect(el.querySelector('.empty-state')?.textContent).toContain('No test documents.');
  });
});
