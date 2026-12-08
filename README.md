# Challenge 1 — Angular/TypeScript Reusable Data Grid Component

A strictly typed, zero-dependency reusable `<app-data-grid>` component built with **Angular 21**, **TypeScript strict mode**, **`ChangeDetectionStrategy.OnPush`**, and **Angular Signals** state management.

## Deliverables Mapping

| Deliverable | Implementation |
| --- | --- |
| **Reusable Data Grid Component** | [`src/app/shared/data-grid/data-grid.component.ts`](src/app/shared/data-grid/data-grid.component.ts), [HTML](src/app/shared/data-grid/data-grid.component.html), [CSS](src/app/shared/data-grid/data-grid.component.css) |
| **Strictly Typed Models** | [`src/app/shared/data-grid/data-grid.models.ts`](src/app/shared/data-grid/data-grid.models.ts) |
| **Dedicated State Management Service** | [`src/app/shared/data-grid/data-grid-state.service.ts`](src/app/shared/data-grid/data-grid-state.service.ts) |
| **Sample Host Component** | [`src/app/pages/capture-workspace/capture-workspace.component.ts`](src/app/pages/capture-workspace/capture-workspace.component.ts) |
| **Unit Tests (Vitest)** | [`src/app/shared/data-grid/data-grid.component.spec.ts`](src/app/shared/data-grid/data-grid.component.spec.ts), [`src/app/app.spec.ts`](src/app/app.spec.ts) |

## Requirements Checklist

- **Dynamic columns supplied by consumers** via `[columns]` (`DataGridColumn<T>[]` with `key: keyof T & string`, `header`, optional `sortable`, `width`, `align`, `badge`, `formatter`).
- **Dynamic row data supplied through inputs** via `[data]` (`readonly T[]`).
- **Row selection using Output events** via `(rowSelected)` (`output<T>()`), supporting both mouse click and keyboard navigation (`Enter` / `Space`).
- **Column sorting** cycling through `asc -> desc -> none` with type-aware comparisons (numbers, booleans, dates, and case-insensitive strings).
- **Empty state message** rendered cleanly when `data` is empty or when an active filter yields zero matches.
- **Strictly typed TypeScript** (`strict: true`, `strictTemplates: true`, generic `DataGridComponent<T extends object>` with zero `any`).
- **No third-party grid libraries** — pure semantic HTML `<table>` and custom CSS.
- **`ChangeDetectionStrategy.OnPush`** enforced on `DataGridComponent`, `CaptureWorkspaceComponent`, and `App`.
- **Dedicated State Service** (`DataGridStateService<T>`) owning `selectedRow`, `filterTerm`, and `sortState` via Angular Signals, consumed by the grid component rather than owned by it.

## Example Usage

```html
<app-data-grid
  [columns]="documentColumns"
  [data]="documents()"
  (rowSelected)="onRowSelected($event)"
/>
```

## Running & Testing

```bash
npm install
npm test -- --watch=false
npm run build
npm start
```
