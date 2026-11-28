import { createSeededRng } from "./prng";

export type LoadBalancerStrategy = "round-robin" | "least-connections" | "power-of-two";

export interface BackendServer {
  id: string;
  activeConnections: number;
  totalServed: number;
}

export interface LoadBalancerState {
  strategy: LoadBalancerStrategy;
  servers: BackendServer[];
  rrCursor: number;
  totalRequests: number;
  maxObservedQueue: number;
}

export function createLoadBalancer(
  serverCount: number,
  strategy: LoadBalancerStrategy,
): LoadBalancerState {
  return {
    strategy,
    servers: Array.from({ length: serverCount }, (_, i) => ({
      id: `srv-${i + 1}`,
      activeConnections: 0,
      totalServed: 0,
    })),
    rrCursor: 0,
    totalRequests: 0,
    maxObservedQueue: 0,
  };
}

/** Run N deterministic request arrivals and completions. */
export function simulateLoadBalancerTick(
  state: LoadBalancerState,
  seed: number,
  tick: number,
): LoadBalancerState {
  const rng = createSeededRng(seed + tick * 97);
  const servers = state.servers.map((s) => ({ ...s }));
  const n = servers.length;
  if (n === 0) return state;

  // Complete a random subset of active connections
  for (const s of servers) {
    if (s.activeConnections > 0 && rng() < 0.45) {
      s.activeConnections = Math.max(0, s.activeConnections - 1);
    }
  }

  let chosenIdx = 0;
  let nextCursor = state.rrCursor;

  if (state.strategy === "round-robin") {
    chosenIdx = state.rrCursor % n;
    nextCursor = (state.rrCursor + 1) % n;
  } else if (state.strategy === "least-connections") {
    let best = Number.POSITIVE_INFINITY;
    servers.forEach((s, idx) => {
      if (s.activeConnections < best) {
        best = s.activeConnections;
        chosenIdx = idx;
      }
    });
  } else {
    const a = Math.floor(rng() * n);
    const b = Math.floor(rng() * n);
    const sa = servers[a];
    const sb = servers[b];
    chosenIdx = (sa?.activeConnections ?? 0) <= (sb?.activeConnections ?? 0) ? a : b;
  }

  const target = servers[chosenIdx];
  if (target) {
    target.activeConnections += 1;
    target.totalServed += 1;
  }

  const maxQueue = Math.max(state.maxObservedQueue, ...servers.map((s) => s.activeConnections));

  return {
    strategy: state.strategy,
    servers,
    rrCursor: nextCursor,
    totalRequests: state.totalRequests + 1,
    maxObservedQueue: maxQueue,
  };
}
