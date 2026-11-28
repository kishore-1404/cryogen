export interface WalRecord {
  lsn: number;
  key: string;
  value: string;
  committed: boolean;
}

export interface WalState {
  nextLsn: number;
  wal: WalRecord[];
  memTable: Record<string, string>;
  diskPages: Record<string, string>;
  crashed: boolean;
}

export function createWalState(): WalState {
  return {
    nextLsn: 1,
    wal: [],
    memTable: {},
    diskPages: {},
    crashed: false,
  };
}

/** Append an uncommitted write to the WAL and memory buffer. */
export function appendWalWrite(state: WalState, key: string, value: string): WalState {
  if (state.crashed) return state;
  const record: WalRecord = {
    lsn: state.nextLsn,
    key,
    value,
    committed: false,
  };
  return {
    ...state,
    nextLsn: state.nextLsn + 1,
    wal: [...state.wal, record],
    memTable: { ...state.memTable, [key]: value },
  };
}

/** Fsync & mark the latest uncommitted record as committed. */
export function commitWalRecord(state: WalState, lsn: number): WalState {
  if (state.crashed) return state;
  return {
    ...state,
    wal: state.wal.map((r) => (r.lsn === lsn ? { ...r, committed: true } : r)),
  };
}

/** Simulate sudden power loss: memTable is wiped, WAL & diskPages survive. */
export function crashWal(state: WalState): WalState {
  return {
    ...state,
    memTable: {},
    crashed: true,
  };
}

/** Replay committed WAL records into diskPages and discard uncommitted ones. */
export function recoverWal(state: WalState): WalState {
  const recoveredDisk = { ...state.diskPages };
  const survivingWal: WalRecord[] = [];
  for (const rec of state.wal) {
    if (rec.committed) {
      recoveredDisk[rec.key] = rec.value;
      survivingWal.push(rec);
    }
  }
  return {
    ...state,
    wal: survivingWal,
    memTable: { ...recoveredDisk },
    diskPages: recoveredDisk,
    crashed: false,
  };
}
