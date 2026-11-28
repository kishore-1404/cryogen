export type RequestPhase = "WAITING" | "PREFILL" | "DECODE" | "DONE";

export interface InferenceRequest {
  id: string;
  arrivalTick: number;
  promptTokens: number;
  maxDecodeTokens: number;
  generatedTokens: number;
  phase: RequestPhase;
  allocatedBlocks: number[];
}

export interface KvBlock {
  blockId: number;
  ownerRequestId: string | null;
  usedSlots: number;
  capacitySlots: number;
}

export interface KvCacheTickSnapshot {
  tick: number;
  requests: InferenceRequest[];
  blocks: KvBlock[];
  freeBlocks: number;
  totalBlocks: number;
  utilization: number;
  eventSummary: string;
}

export interface KvCacheConfig {
  totalBlocks: number;
  blockSizeTokens: number;
  maxActiveBatch: number;
  ticks: number;
}

const WORKLOAD_TEMPLATE = [
  { id: "req-1", arrivalTick: 0, promptTokens: 7, maxDecodeTokens: 4 },
  { id: "req-2", arrivalTick: 1, promptTokens: 4, maxDecodeTokens: 3 },
  { id: "req-3", arrivalTick: 2, promptTokens: 9, maxDecodeTokens: 4 },
  { id: "req-4", arrivalTick: 4, promptTokens: 5, maxDecodeTokens: 3 },
];

/**
 * Deterministic PagedAttention + Continuous Batching simulator.
 * Allocates fixed-size KV blocks on demand as prompt/decode tokens grow,
 * and returns blocks immediately on request completion.
 */
export function simulateKvCache(config: KvCacheConfig): KvCacheTickSnapshot[] {
  const { totalBlocks, blockSizeTokens, maxActiveBatch, ticks } = config;
  const blocks: KvBlock[] = Array.from({ length: totalBlocks }, (_, blockId) => ({
    blockId,
    ownerRequestId: null,
    usedSlots: 0,
    capacitySlots: blockSizeTokens,
  }));

  const requests: InferenceRequest[] = WORKLOAD_TEMPLATE.map((r) => ({
    ...r,
    generatedTokens: 0,
    phase: "WAITING",
    allocatedBlocks: [],
  }));

  const snapshots: KvCacheTickSnapshot[] = [];

  const allocateBlock = (reqId: string, slotsUsed: number): number | null => {
    const free = blocks.find((b) => b.ownerRequestId === null);
    if (!free) return null;
    free.ownerRequestId = reqId;
    free.usedSlots = slotsUsed;
    return free.blockId;
  };

  const freeRequestBlocks = (req: InferenceRequest) => {
    for (const blockId of req.allocatedBlocks) {
      const blk = blocks[blockId];
      if (blk) {
        blk.ownerRequestId = null;
        blk.usedSlots = 0;
      }
    }
    req.allocatedBlocks = [];
  };

  for (let tick = 0; tick <= ticks; tick += 1) {
    const events: string[] = [];

    // 1. Free completed requests from previous tick
    for (const req of requests) {
      if (req.phase === "DECODE" && req.generatedTokens >= req.maxDecodeTokens) {
        req.phase = "DONE";
        freeRequestBlocks(req);
        events.push(`${req.id} finished & freed KV blocks`);
      }
    }

    // 2. Advance active decode requests by 1 token
    for (const req of requests) {
      if (req.phase === "DECODE") {
        req.generatedTokens += 1;
        const lastBlockId = req.allocatedBlocks[req.allocatedBlocks.length - 1];
        const lastBlock = lastBlockId !== undefined ? blocks[lastBlockId] : undefined;
        if (lastBlock && lastBlock.usedSlots < lastBlock.capacitySlots) {
          lastBlock.usedSlots += 1;
        } else {
          const nextBlock = allocateBlock(req.id, 1);
          if (nextBlock !== null) {
            req.allocatedBlocks.push(nextBlock);
            events.push(`${req.id} allocated block #${nextBlock}`);
          }
        }
      } else if (req.phase === "PREFILL") {
        req.phase = "DECODE";
      }
    }

    // 3. Admit waiting requests up to maxActiveBatch if blocks are available
    let activeCount = requests.filter((r) => r.phase === "PREFILL" || r.phase === "DECODE").length;
    for (const req of requests) {
      if (activeCount >= maxActiveBatch) break;
      if (req.phase !== "WAITING" || req.arrivalTick > tick) continue;

      const neededBlocks = Math.ceil(req.promptTokens / blockSizeTokens);
      const available = blocks.filter((b) => b.ownerRequestId === null).length;
      if (available < neededBlocks) {
        events.push(`${req.id} waiting (needs ${neededBlocks} blocks, ${available} free)`);
        continue;
      }

      let remaining = req.promptTokens;
      for (let b = 0; b < neededBlocks; b += 1) {
        const used = Math.min(blockSizeTokens, remaining);
        remaining -= used;
        const blockId = allocateBlock(req.id, used);
        if (blockId !== null) req.allocatedBlocks.push(blockId);
      }
      req.phase = "PREFILL";
      activeCount += 1;
      events.push(`${req.id} prefilled (${neededBlocks} blocks)`);
    }

    const freeBlocks = blocks.filter((b) => b.ownerRequestId === null).length;
    snapshots.push({
      tick,
      requests: requests.map((r) => ({ ...r, allocatedBlocks: [...r.allocatedBlocks] })),
      blocks: blocks.map((b) => ({ ...b })),
      freeBlocks,
      totalBlocks,
      utilization: totalBlocks > 0 ? (totalBlocks - freeBlocks) / totalBlocks : 0,
      eventSummary: events.length > 0 ? events.join("; ") : "Idle / steady decode",
    });
  }

  return snapshots;
}
