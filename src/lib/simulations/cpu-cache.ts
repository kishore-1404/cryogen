export type EvictionPolicy = "LRU" | "FIFO";

export interface CacheLineState {
  way: number;
  valid: boolean;
  tag: number | null;
  addressHex: string | null;
  insertedAt: number;
  lastUsedAt: number;
}

export interface CacheStepSnapshot {
  step: number;
  address: number;
  addressHex: string;
  setIndex: number;
  tag: number;
  outcome: "HIT" | "MISS_FILL" | "MISS_EVICT";
  hitWay: number | null;
  evictedAddressHex: string | null;
  sets: CacheLineState[][];
  hits: number;
  misses: number;
}

export interface CpuCacheConfig {
  numSets: number;
  ways: number;
  policy: EvictionPolicy;
  addresses: number[];
}

export const DEFAULT_CACHE_ADDRESSES = [0x00, 0x04, 0x10, 0x00, 0x20, 0x04, 0x30, 0x00, 0x10];

function cloneSets(sets: CacheLineState[][]): CacheLineState[][] {
  return sets.map((set) => set.map((line) => ({ ...line })));
}

function formatHex(addr: number): string {
  return `0x${addr.toString(16).toUpperCase().padStart(2, "0")}`;
}

/**
 * Deterministic set-associative CPU cache simulator.
 * Assumes 4-byte cache lines (offset bits = 2) for compact educational traces.
 */
export function simulateCpuCache(config: CpuCacheConfig): CacheStepSnapshot[] {
  const { numSets, ways, policy, addresses } = config;
  if (numSets <= 0 || ways <= 0) {
    throw new Error("numSets and ways must be positive integers.");
  }

  const sets: CacheLineState[][] = Array.from({ length: numSets }, () =>
    Array.from({ length: ways }, (_, way) => ({
      way,
      valid: false,
      tag: null,
      addressHex: null,
      insertedAt: -1,
      lastUsedAt: -1,
    })),
  );

  let hits = 0;
  let misses = 0;
  const snapshots: CacheStepSnapshot[] = [];

  addresses.forEach((address, idx) => {
    const step = idx + 1;
    const blockAddr = Math.floor(address / 4);
    const setIndex = ((blockAddr % numSets) + numSets) % numSets;
    const tag = Math.floor(blockAddr / numSets);
    const addressHex = formatHex(address);
    const targetSet = sets[setIndex];
    if (!targetSet) return;

    const hitLine = targetSet.find((line) => line.valid && line.tag === tag);
    if (hitLine) {
      hits += 1;
      hitLine.lastUsedAt = step;
      snapshots.push({
        step,
        address,
        addressHex,
        setIndex,
        tag,
        outcome: "HIT",
        hitWay: hitLine.way,
        evictedAddressHex: null,
        sets: cloneSets(sets),
        hits,
        misses,
      });
      return;
    }

    misses += 1;
    const emptyLine = targetSet.find((line) => !line.valid);
    if (emptyLine) {
      emptyLine.valid = true;
      emptyLine.tag = tag;
      emptyLine.addressHex = addressHex;
      emptyLine.insertedAt = step;
      emptyLine.lastUsedAt = step;
      snapshots.push({
        step,
        address,
        addressHex,
        setIndex,
        tag,
        outcome: "MISS_FILL",
        hitWay: emptyLine.way,
        evictedAddressHex: null,
        sets: cloneSets(sets),
        hits,
        misses,
      });
      return;
    }

    const victim = targetSet.reduce((best, candidate) => {
      const bestKey = policy === "LRU" ? best.lastUsedAt : best.insertedAt;
      const candKey = policy === "LRU" ? candidate.lastUsedAt : candidate.insertedAt;
      return candKey < bestKey ? candidate : best;
    });

    const evictedAddressHex = victim.addressHex;
    victim.tag = tag;
    victim.addressHex = addressHex;
    victim.insertedAt = step;
    victim.lastUsedAt = step;

    snapshots.push({
      step,
      address,
      addressHex,
      setIndex,
      tag,
      outcome: "MISS_EVICT",
      hitWay: victim.way,
      evictedAddressHex,
      sets: cloneSets(sets),
      hits,
      misses,
    });
  });

  return snapshots;
}
