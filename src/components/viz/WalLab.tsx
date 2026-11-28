import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Demo } from "@/components/viz/Demo";
import { StateIndicator } from "@/components/viz/StateIndicator";
import {
  appendWalWrite,
  commitWalRecord,
  crashWal,
  createWalState,
  recoverWal,
} from "@/lib/simulations/wal";

const SAMPLE_WRITES = [
  { key: "acct:alice", value: "$420" },
  { key: "acct:bob", value: "$180" },
  { key: "acct:carol", value: "$910" },
];

/** Interactive Database Write-Ahead Logging (WAL) and crash-recovery demonstrator. */
export function WalLab() {
  const [wal, setWal] = useState(() => createWalState());
  const [writeIdx, setWriteIdx] = useState(0);

  const latestUncommitted = [...wal.wal].reverse().find((r) => !r.committed);

  const handleAppend = () => {
    const item = SAMPLE_WRITES[writeIdx % SAMPLE_WRITES.length];
    if (!item) return;
    setWal((prev) => appendWalWrite(prev, item.key, item.value));
    setWriteIdx((i) => i + 1);
  };

  return (
    <Demo
      title="Write-Ahead Log (WAL) & Crash Recovery"
      caption="Append writes to the WAL, optionally commit (fsync), trigger a sudden power crash, and replay committed records during recovery."
      onReset={() => {
        setWal(createWalState());
        setWriteIdx(0);
      }}
      statusText={
        wal.crashed
          ? "CRASHED: MemTable lost! Run Recover to replay committed WAL records."
          : `WAL records: ${wal.wal.length} | Committed: ${wal.wal.filter((r) => r.committed).length}`
      }
      controls={
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={wal.crashed}
            onClick={handleAppend}
          >
            1. Append Write
          </Button>
          <Button
            type="button"
            size="sm"
            variant="primary"
            disabled={wal.crashed || !latestUncommitted}
            onClick={() => {
              if (latestUncommitted) setWal((prev) => commitWalRecord(prev, latestUncommitted.lsn));
            }}
          >
            2. Fsync Commit
          </Button>
          <Button
            type="button"
            size="sm"
            variant="destructive"
            disabled={wal.crashed}
            onClick={() => setWal((prev) => crashWal(prev))}
          >
            3. Simulate Crash
          </Button>
          <Button
            type="button"
            size="sm"
            variant="primary"
            disabled={!wal.crashed}
            onClick={() => setWal((prev) => recoverWal(prev))}
          >
            4. Recover WAL
          </Button>
        </div>
      }
    >
      <div className="grid gap-3 sm:grid-cols-3 font-mono text-xs">
        <div className="rounded-lg border border-border bg-bg p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold text-fg">WAL (Disk)</span>
            <StateIndicator tone="active" label={`${wal.wal.length} LSN`} />
          </div>
          {wal.wal.length === 0 ? (
            <div className="text-fg-muted">Empty</div>
          ) : (
            <ul className="space-y-1">
              {wal.wal.map((r) => (
                <li key={r.lsn} className="flex items-center justify-between gap-2">
                  <span>
                    #{r.lsn} {r.key}={r.value}
                  </span>
                  <span
                    className={
                      r.committed ? "text-[var(--viz-success)]" : "text-[var(--viz-waiting)]"
                    }
                  >
                    {r.committed ? "COMMIT" : "UNCOMM"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-lg border border-border bg-bg p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold text-fg">MemTable (RAM)</span>
            <StateIndicator
              tone={wal.crashed ? "failure" : "waiting"}
              label={wal.crashed ? "WIPED" : "VOLATILE"}
            />
          </div>
          {Object.keys(wal.memTable).length === 0 ? (
            <div className="text-fg-muted">Empty</div>
          ) : (
            <ul className="space-y-1">
              {Object.entries(wal.memTable).map(([k, v]) => (
                <li key={k}>
                  {k} → {v}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-lg border border-border bg-bg p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold text-fg">Disk Pages</span>
            <StateIndicator tone="success" label="DURABLE" />
          </div>
          {Object.keys(wal.diskPages).length === 0 ? (
            <div className="text-fg-muted">No flushed pages</div>
          ) : (
            <ul className="space-y-1">
              {Object.entries(wal.diskPages).map(([k, v]) => (
                <li key={k}>
                  {k} → {v}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Demo>
  );
}
