import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the reusable data grid workspace title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Reusable Data Grid Workspace');
  });

  it('should switch between Documents, Batches, and Users datasets using the same grid', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('INV-2026-0142.pdf');

    const tabs = Array.from(compiled.querySelectorAll('.tab-btn')) as HTMLButtonElement[];
    const batchesTab = tabs.find((t) => t.textContent?.includes('Batches'));
    batchesTab?.click();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('BATCH-AP-091');
    expect(compiled.textContent).toContain('Elena Rostova');

    const usersTab = tabs.find((t) => t.textContent?.includes('Users'));
    usersTab?.click();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('elena.rostova@doccapture.io');
  });
});
