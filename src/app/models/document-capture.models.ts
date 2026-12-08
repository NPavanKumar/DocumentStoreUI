export type DocumentStatus = 'Completed' | 'Processing' | 'Queued' | 'Failed';

export interface DocumentRecord {
  readonly id: number;
  readonly fileName: string;
  readonly batchName: string;
  readonly documentType: string;
  readonly pageCount: number;
  readonly status: DocumentStatus;
  readonly capturedAt: string;
}

export type BatchPriority = 'Low' | 'Normal' | 'High' | 'Critical';
export type BatchStatus = 'Verified' | 'Processing' | 'Review Required' | 'Completed';

export interface BatchRecord {
  readonly id: number;
  readonly batchName: string;
  readonly documentCount: number;
  readonly assignedOperator: string;
  readonly priority: BatchPriority;
  readonly status: BatchStatus;
  readonly createdAt: string;
}

export interface UserRecord {
  readonly id: number;
  readonly fullName: string;
  readonly email: string;
  readonly role: string;
  readonly department: string;
  readonly active: boolean;
  readonly lastLoginAt: string;
}

export type CaptureScreen = 'documents' | 'batches' | 'users';
