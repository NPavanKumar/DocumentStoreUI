import { BatchRecord, DocumentRecord, UserRecord } from '../models/document-capture.models';
import { DataGridColumn } from '../shared/data-grid/data-grid.models';

export const DOCUMENT_COLUMNS: readonly DataGridColumn<DocumentRecord>[] = [
  { key: 'id', header: 'ID', width: '80px', align: 'right' },
  { key: 'fileName', header: 'File Name' },
  { key: 'batchName', header: 'Batch' },
  { key: 'documentType', header: 'Type' },
  { key: 'pageCount', header: 'Pages', width: '90px', align: 'right' },
  { key: 'status', header: 'Status', badge: true },
  {
    key: 'capturedAt',
    header: 'Captured At',
    formatter: (value) => formatIsoTimestamp(String(value)),
  },
];

export const BATCH_COLUMNS: readonly DataGridColumn<BatchRecord>[] = [
  { key: 'id', header: 'Batch ID', width: '100px', align: 'right' },
  { key: 'batchName', header: 'Batch Name' },
  { key: 'documentCount', header: 'Documents', width: '110px', align: 'right' },
  { key: 'assignedOperator', header: 'Operator' },
  { key: 'priority', header: 'Priority', badge: true },
  { key: 'status', header: 'Status', badge: true },
  {
    key: 'createdAt',
    header: 'Created At',
    formatter: (value) => formatIsoTimestamp(String(value)),
  },
];

export const USER_COLUMNS: readonly DataGridColumn<UserRecord>[] = [
  { key: 'id', header: 'User ID', width: '90px', align: 'right' },
  { key: 'fullName', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role' },
  { key: 'department', header: 'Department' },
  {
    key: 'active',
    header: 'Account',
    badge: true,
    formatter: (value) => (value ? 'Active' : 'Inactive'),
  },
  {
    key: 'lastLoginAt',
    header: 'Last Login',
    formatter: (value) => formatIsoTimestamp(String(value)),
  },
];

export const SAMPLE_DOCUMENTS: readonly DocumentRecord[] = [
  {
    id: 1001,
    fileName: 'INV-2026-0142.pdf',
    batchName: 'BATCH-AP-091',
    documentType: 'Invoice',
    pageCount: 4,
    status: 'Completed',
    capturedAt: '2026-12-04T08:15:00Z',
  },
  {
    id: 1002,
    fileName: 'PO-2026-0881.pdf',
    batchName: 'BATCH-AP-091',
    documentType: 'Purchase Order',
    pageCount: 2,
    status: 'Processing',
    capturedAt: '2026-12-04T08:22:00Z',
  },
  {
    id: 1003,
    fileName: 'BOL-2026-3310.tiff',
    batchName: 'BATCH-LOG-044',
    documentType: 'Bill of Lading',
    pageCount: 7,
    status: 'Queued',
    capturedAt: '2026-12-04T08:40:00Z',
  },
  {
    id: 1004,
    fileName: 'KYC-ID-9921.png',
    batchName: 'BATCH-ONB-019',
    documentType: 'Identity Proof',
    pageCount: 1,
    status: 'Failed',
    capturedAt: '2026-12-04T09:02:00Z',
  },
  {
    id: 1005,
    fileName: 'MSA-ACME-2026.pdf',
    batchName: 'BATCH-LEG-012',
    documentType: 'Contract',
    pageCount: 19,
    status: 'Completed',
    capturedAt: '2026-12-04T09:18:00Z',
  },
];

export const SAMPLE_BATCHES: readonly BatchRecord[] = [
  {
    id: 201,
    batchName: 'BATCH-AP-091',
    documentCount: 42,
    assignedOperator: 'Elena Rostova',
    priority: 'High',
    status: 'Verified',
    createdAt: '2026-12-04T06:30:00Z',
  },
  {
    id: 202,
    batchName: 'BATCH-LOG-044',
    documentCount: 18,
    assignedOperator: 'Marcus Vance',
    priority: 'Normal',
    status: 'Processing',
    createdAt: '2026-12-04T07:10:00Z',
  },
  {
    id: 203,
    batchName: 'BATCH-ONB-019',
    documentCount: 64,
    assignedOperator: 'Priya Nair',
    priority: 'Critical',
    status: 'Review Required',
    createdAt: '2026-12-04T07:55:00Z',
  },
  {
    id: 204,
    batchName: 'BATCH-LEG-012',
    documentCount: 9,
    assignedOperator: 'David Chen',
    priority: 'Low',
    status: 'Completed',
    createdAt: '2026-12-04T08:45:00Z',
  },
];

export const SAMPLE_USERS: readonly UserRecord[] = [
  {
    id: 301,
    fullName: 'Elena Rostova',
    email: 'elena.rostova@doccapture.io',
    role: 'Lead Verifier',
    department: 'Accounts Payable',
    active: true,
    lastLoginAt: '2026-12-04T09:05:00Z',
  },
  {
    id: 302,
    fullName: 'Marcus Vance',
    email: 'marcus.vance@doccapture.io',
    role: 'Capture Operator',
    department: 'Logistics',
    active: true,
    lastLoginAt: '2026-12-04T08:12:00Z',
  },
  {
    id: 303,
    fullName: 'Priya Nair',
    email: 'priya.nair@doccapture.io',
    role: 'Compliance Admin',
    department: 'Onboarding',
    active: true,
    lastLoginAt: '2026-12-04T09:20:00Z',
  },
  {
    id: 304,
    fullName: 'David Chen',
    email: 'david.chen@doccapture.io',
    role: 'Auditor',
    department: 'Legal',
    active: false,
    lastLoginAt: '2026-12-02T17:44:00Z',
  },
];

function formatIsoTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
