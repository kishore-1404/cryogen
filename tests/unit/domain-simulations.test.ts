import { describe, expect, it } from "vitest";
import {
  computeScaledDotProductAttention,
  DEFAULT_ATTENTION_INPUT,
} from "../../src/lib/simulations/attention";
import { DEFAULT_CACHE_ADDRESSES, simulateCpuCache } from "../../src/lib/simulations/cpu-cache";
import { simulateKvCache } from "../../src/lib/simulations/kv-cache";

describe("CPU Cache Simulation Invariants", () => {
  it("preserves set bounds and produces deterministic hits/evictions for LRU vs FIFO", () => {
    const lruTrace = simulateCpuCache({
      numSets: 2,
      ways: 2,
      policy: "LRU",
      addresses: DEFAULT_CACHE_ADDRESSES,
    });
    const fifoTrace = simulateCpuCache({
      numSets: 2,
      ways: 2,
      policy: "FIFO",
      addresses: DEFAULT_CACHE_ADDRESSES,
    });

    expect(lruTrace).toHaveLength(DEFAULT_CACHE_ADDRESSES.length);
    for (const snap of lruTrace) {
      expect(snap.setIndex).toBeGreaterThanOrEqual(0);
      expect(snap.setIndex).toBeLessThan(2);
      expect(snap.hits + snap.misses).toBe(snap.step);
      for (const set of snap.sets) {
        expect(set).toHaveLength(2);
      }
    }

    // Step 4 accesses 0x00 again (HIT), updating LRU recency; at step 5 (index 4), 0x20 evicts 0x10 under LRU vs 0x00 under FIFO
    expect(lruTrace[3]?.outcome).toBe("HIT");
    expect(fifoTrace[3]?.outcome).toBe("HIT");
    expect(lruTrace[4]?.outcome).toBe("MISS_EVICT");
    expect(lruTrace[4]?.evictedAddressHex).toBe("0x10");
    expect(fifoTrace[4]?.evictedAddressHex).toBe("0x00");
  });
});

describe("Scaled Dot-Product Attention Invariants", () => {
  it("normalizes attention weights to 1.0 and zeroes masked future positions", () => {
    const result = computeScaledDotProductAttention(DEFAULT_ATTENTION_INPUT);
    expect(result.dk).toBe(4);
    expect(result.weights).toHaveLength(4);

    for (let i = 0; i < result.weights.length; i += 1) {
      const row = result.weights[i] ?? [];
      const sum = row.reduce((acc, v) => acc + v, 0);
      expect(sum).toBeCloseTo(1.0, 6);
      for (let j = i + 1; j < row.length; j += 1) {
        expect(row[j]).toBe(0);
      }
    }

    // Without causal mask, future positions receive positive weight
    const unmasked = computeScaledDotProductAttention({
      ...DEFAULT_ATTENTION_INPUT,
      causalMask: false,
    });
    expect(unmasked.weights[0]?.[3]).toBeGreaterThan(0);
  });
});

describe("Paged KV-Cache Simulation Invariants", () => {
  it("never double-allocates blocks and returns freed blocks on completion", () => {
    const trace = simulateKvCache({
      totalBlocks: 12,
      blockSizeTokens: 4,
      maxActiveBatch: 3,
      ticks: 12,
    });

    expect(trace.length).toBe(13);
    for (const snap of trace) {
      const ownedByBlocks = snap.blocks.filter((b) => b.ownerRequestId !== null).length;
      expect(ownedByBlocks + snap.freeBlocks).toBe(snap.totalBlocks);

      const seenBlockIds = new Set<number>();
      for (const req of snap.requests) {
        for (const blockId of req.allocatedBlocks) {
          expect(seenBlockIds.has(blockId)).toBe(false);
          seenBlockIds.add(blockId);
          expect(snap.blocks[blockId]?.ownerRequestId).toBe(req.id);
        }
      }
    }

    const finalSnap = trace[trace.length - 1]!;
    expect(finalSnap.requests.every((r) => r.phase === "DONE")).toBe(true);
    expect(finalSnap.freeBlocks).toBe(finalSnap.totalBlocks);
  });
});
