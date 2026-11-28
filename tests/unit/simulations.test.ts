import { describe, expect, it } from "vitest";
import {
  collectBTreeKeys,
  collectLeafDepths,
  createBTree,
  insertBTreeKey,
} from "../../src/lib/simulations/btree";
import { buildHashRing, routeKeyOnRing } from "../../src/lib/simulations/consistent-hashing";
import { simulateDistributedLock } from "../../src/lib/simulations/distributed-locks";
import {
  advanceQueueClock,
  claimNextJob,
  completeJob,
  createJobQueue,
} from "../../src/lib/simulations/job-queue";
import {
  createLoadBalancer,
  simulateLoadBalancerTick,
} from "../../src/lib/simulations/load-balancer";
import {
  appendWalWrite,
  commitWalRecord,
  crashWal,
  createWalState,
  recoverWal,
} from "../../src/lib/simulations/wal";

describe("Distributed Lock Simulation Invariants", () => {
  it("corrupts storage when pause exceeds TTL and fencing is disabled", () => {
    const res = simulateDistributedLock({
      leaseTtlMs: 500,
      clientAPauseMs: 650,
      fencingEnabled: false,
    });
    expect(res.staleWriteSucceeded).toBe(true);
    expect(res.staleWriteRejected).toBe(false);
    expect(res.storageValue).toBe("corrupted-by-stale-A");
  });

  it("rejects stale writes when fencing tokens are enabled", () => {
    const res = simulateDistributedLock({
      leaseTtlMs: 500,
      clientAPauseMs: 650,
      fencingEnabled: true,
    });
    expect(res.staleWriteSucceeded).toBe(false);
    expect(res.staleWriteRejected).toBe(true);
    expect(res.storageHighestToken).toBe(res.clientBToken);
    expect(res.clientBToken).toBeGreaterThan(res.clientAToken);
    expect(res.storageValue).toBe("written-by-B");
  });

  it("writes safely when pause stays within lease TTL", () => {
    const res = simulateDistributedLock({
      leaseTtlMs: 500,
      clientAPauseMs: 200,
      fencingEnabled: false,
    });
    expect(res.staleWriteSucceeded).toBe(false);
    expect(res.storageValue).toBe("written-by-A");
  });
});

describe("B-Tree Invariants", () => {
  it("preserves sorted order and uniform leaf depth across splits", () => {
    const keys = [10, 20, 5, 6, 12, 30, 7, 17, 25, 40, 2, 15];
    let tree = createBTree(2);
    for (const k of keys) {
      tree = insertBTreeKey(tree, k);
    }
    const collected = collectBTreeKeys(tree.root);
    expect(collected).toEqual([...keys].sort((a, b) => a - b));

    const depths = new Set(collectLeafDepths(tree.root));
    expect(depths.size).toBe(1);
  });
});

describe("Load Balancer Determinism", () => {
  it("produces identical state for identical seeds and ticks", () => {
    let a = createLoadBalancer(4, "power-of-two");
    let b = createLoadBalancer(4, "power-of-two");
    for (let t = 0; t < 15; t++) {
      a = simulateLoadBalancerTick(a, 42, t);
      b = simulateLoadBalancerTick(b, 42, t);
    }
    expect(a).toEqual(b);
    expect(a.totalRequests).toBe(15);
  });
});

describe("WAL Crash Recovery Invariants", () => {
  it("recovers committed writes and discards uncommitted writes after crash", () => {
    let wal = createWalState();
    wal = appendWalWrite(wal, "k1", "v1");
    wal = commitWalRecord(wal, 1);
    wal = appendWalWrite(wal, "k2", "v2-uncommitted");
    wal = crashWal(wal);
    expect(wal.memTable).toEqual({});

    const recovered = recoverWal(wal);
    expect(recovered.crashed).toBe(false);
    expect(recovered.diskPages).toEqual({ k1: "v1" });
    expect(recovered.wal).toHaveLength(1);
  });
});

describe("Job Queue Lease Expiry", () => {
  it("returns expired claimed jobs to pending while keeping completed jobs durable", () => {
    let q = createJobQueue(4);
    q = claimNextJob(q, "worker-A");
    q = claimNextJob(q, "worker-B");
    q = completeJob(q, "job-2", "worker-B");
    q = advanceQueueClock(q, 5);

    const job1 = q.jobs.find((j) => j.id === "job-1");
    const job2 = q.jobs.find((j) => j.id === "job-2");
    expect(job1?.status).toBe("pending");
    expect(job1?.attempts).toBe(1);
    expect(job2?.status).toBe("completed");
  });
});

describe("Consistent Hashing Ring", () => {
  it("routes keys deterministically and only remaps affected keys on node removal", () => {
    const nodes3 = [
      { id: "node-a", label: "A" },
      { id: "node-b", label: "B" },
      { id: "node-c", label: "C" },
    ];
    const ring3 = buildHashRing(nodes3, 4);
    const r1 = routeKeyOnRing("session:4821", ring3);
    expect(r1.targetNodeId).toBeTruthy();

    const ring2 = buildHashRing(nodes3.slice(0, 2), 4);
    const r2 = routeKeyOnRing("session:4821", ring2);
    if (r1.targetNodeId !== "node-c") {
      expect(r2.targetNodeId).toBe(r1.targetNodeId);
    }
  });
});
