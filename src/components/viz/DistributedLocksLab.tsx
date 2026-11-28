import { ShieldAlert, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Demo } from "@/components/viz/Demo";
import { StateIndicator } from "@/components/viz/StateIndicator";
import { Timeline } from "@/components/viz/Timeline";
import { simulateDistributedLock } from "@/lib/simulations/distributed-locks";

/**
 * Interactive simulation of a distributed lock under stop-the-world GC pauses,
 * contrasting unsafe lease-only locking with monotonic fencing tokens.
 */
export function DistributedLocksLab() {
  const [leaseTtlMs, setLeaseTtlMs] = useState(500);
  const [clientAPauseMs, setClientAPauseMs] = useState(650);
  const [fencingEnabled, setFencingEnabled] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<number | undefined>(undefined);

  const result = simulateDistributedLock({
    leaseTtlMs,
    clientAPauseMs,
    fencingEnabled,
  });

  const statusTone = result.staleWriteSucceeded
    ? "failure"
    : result.staleWriteRejected
      ? "success"
      : "active";

  const statusLabel = result.staleWriteSucceeded
    ? "Data Corrupted (Stale Write Accepted)"
    : result.staleWriteRejected
      ? "Safe (Stale Write Rejected by Token)"
      : "Safe (Lease Held Within TTL)";

  return (
    <Demo
      title="Distributed Lock & Fencing Token Simulator"
      breakout
      caption="Increase Client A's pause beyond the lease TTL to trigger a split-brain window. Enable fencing tokens to verify how storage rejects stale token #33."
      legend={[
        { label: "Acquire", tone: "active" },
        { label: "Pause", tone: "waiting" },
        { label: "Safe / Rejected", tone: "success" },
        { label: "Corruption", tone: "failure" },
      ]}
      onReset={() => {
        setLeaseTtlMs(500);
        setClientAPauseMs(650);
        setFencingEnabled(false);
        setSelectedEvent(undefined);
      }}
      statusText={`Storage value: "${result.storageValue}" | Highest seen token: #${result.storageHighestToken} | Outcome: ${statusLabel}`}
      controls={
        <div className="grid gap-4 md:grid-cols-3 md:items-end">
          <Slider
            label="Lock Lease TTL"
            value={leaseTtlMs}
            min={200}
            max={1000}
            step={50}
            unit="ms"
            onChange={setLeaseTtlMs}
          />
          <Slider
            label="Client A GC Pause"
            value={clientAPauseMs}
            min={100}
            max={1200}
            step={50}
            unit="ms"
            onChange={setClientAPauseMs}
          />
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2">
            <span className="text-xs font-medium text-fg">Fencing Tokens</span>
            <Button
              type="button"
              size="sm"
              variant={fencingEnabled ? "primary" : "secondary"}
              onClick={() => setFencingEnabled((v) => !v)}
              aria-pressed={fencingEnabled}
            >
              {fencingEnabled ? (
                <>
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Enabled</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Disabled</span>
                </>
              )}
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-bg/70 px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-fg-muted">Storage State:</span>
            <code className="rounded bg-surface px-2 py-0.5 text-fg border border-border">
              {result.storageValue}
            </code>
            <span className="text-fg-muted">max_token=</span>
            <code className="rounded bg-surface px-2 py-0.5 text-fg border border-border tabular-nums">
              #{result.storageHighestToken}
            </code>
          </div>
          <StateIndicator tone={statusTone} label={statusLabel} />
        </div>

        <Timeline events={result.events} activeIndex={selectedEvent} onSelect={setSelectedEvent} />
      </div>
    </Demo>
  );
}
