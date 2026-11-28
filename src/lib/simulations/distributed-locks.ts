export interface LockScenarioParams {
  /** Lease duration granted by the lock service (ms). */
  leaseTtlMs: number;
  /** Stop-the-world GC or network pause experienced by Client A (ms). */
  clientAPauseMs: number;
  /** Whether the storage server validates monotonic fencing tokens. */
  fencingEnabled: boolean;
}

export type ActorId = "client-a" | "lock-service" | "client-b" | "storage";

export interface LockTimelineEvent {
  id: string;
  timeMs: number;
  actor: ActorId;
  label: string;
  kind: "acquire" | "pause" | "expire" | "write-ok" | "write-corrupt" | "write-rejected";
  token?: number;
}

export interface LockSimulationResult {
  events: LockTimelineEvent[];
  storageValue: string;
  storageHighestToken: number;
  staleWriteSucceeded: boolean;
  staleWriteRejected: boolean;
  clientAToken: number;
  clientBToken: number;
}

/**
 * Deterministic timeline simulation of two clients competing for a distributed lock
 * under a stop-the-world GC pause, with or without monotonic fencing tokens.
 */
export function simulateDistributedLock(params: LockScenarioParams): LockSimulationResult {
  const { leaseTtlMs, clientAPauseMs, fencingEnabled } = params;
  const events: LockTimelineEvent[] = [];

  const clientAToken = 33;
  const clientBToken = 34;

  // t=0: Client A acquires lease
  events.push({
    id: "evt-a-acquire",
    timeMs: 0,
    actor: "client-a",
    label: `Client A acquires lock (token #${clientAToken}, TTL ${leaseTtlMs}ms)`,
    kind: "acquire",
    token: clientAToken,
  });

  // t=200: Client A enters GC pause
  const pauseStart = 200;
  const pauseEnd = pauseStart + clientAPauseMs;
  events.push({
    id: "evt-a-pause",
    timeMs: pauseStart,
    actor: "client-a",
    label: `Client A stalls for ${clientAPauseMs}ms (GC / process pause)`,
    kind: "pause",
  });

  const leaseExpiredBeforeResume = pauseEnd > leaseTtlMs;
  let storageValue = "initial";
  let storageHighestToken = 0;
  let staleWriteSucceeded = false;
  let staleWriteRejected = false;

  if (leaseExpiredBeforeResume) {
    events.push({
      id: "evt-lease-expire",
      timeMs: leaseTtlMs,
      actor: "lock-service",
      label: `Lease #${clientAToken} expires at ${leaseTtlMs}ms`,
      kind: "expire",
    });

    const bAcquireTime = leaseTtlMs + 100;
    events.push({
      id: "evt-b-acquire",
      timeMs: bAcquireTime,
      actor: "client-b",
      label: `Client B acquires lock (token #${clientBToken})`,
      kind: "acquire",
      token: clientBToken,
    });

    const bWriteTime = bAcquireTime + 150;
    storageValue = "written-by-B";
    storageHighestToken = clientBToken;
    events.push({
      id: "evt-b-write",
      timeMs: bWriteTime,
      actor: "storage",
      label: `Storage accepts write from Client B (token #${clientBToken})`,
      kind: "write-ok",
      token: clientBToken,
    });

    // Client A wakes up unaware its lease expired
    const aWriteTime = Math.max(pauseEnd + 80, bWriteTime + 120);
    if (fencingEnabled) {
      staleWriteRejected = true;
      events.push({
        id: "evt-a-rejected",
        timeMs: aWriteTime,
        actor: "storage",
        label: `Storage REJECTS stale write from Client A (token #${clientAToken} < #${storageHighestToken})`,
        kind: "write-rejected",
        token: clientAToken,
      });
    } else {
      staleWriteSucceeded = true;
      storageValue = "corrupted-by-stale-A";
      events.push({
        id: "evt-a-corrupt",
        timeMs: aWriteTime,
        actor: "storage",
        label: `Storage OVERWRITES data with stale Client A write (no token check!)`,
        kind: "write-corrupt",
        token: clientAToken,
      });
    }
  } else {
    // Client A resumes before lease expires
    const aWriteTime = pauseEnd + 80;
    storageValue = "written-by-A";
    storageHighestToken = clientAToken;
    events.push({
      id: "evt-a-write",
      timeMs: aWriteTime,
      actor: "storage",
      label: `Client A resumes in time and writes safely (token #${clientAToken})`,
      kind: "write-ok",
      token: clientAToken,
    });
  }

  events.sort((a, b) => a.timeMs - b.timeMs);

  return {
    events,
    storageValue,
    storageHighestToken,
    staleWriteSucceeded,
    staleWriteRejected,
    clientAToken,
    clientBToken,
  };
}
