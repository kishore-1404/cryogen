import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Demo } from "@/components/viz/Demo";
import {
  createLoadBalancer,
  type LoadBalancerStrategy,
  simulateLoadBalancerTick,
} from "@/lib/simulations/load-balancer";

const STRATEGIES: { id: LoadBalancerStrategy; label: string }[] = [
  { id: "round-robin", label: "Round Robin" },
  { id: "least-connections", label: "Least Connections" },
  { id: "power-of-two", label: "Power of Two Choices" },
];

/** Interactive comparison of request-routing algorithms across 4 backend nodes. */
export function LoadBalancerLab() {
  const [strategy, setStrategy] = useState<LoadBalancerStrategy>("power-of-two");
  const [state, setState] = useState(() => createLoadBalancer(4, "power-of-two"));
  const [tick, setTick] = useState(0);

  const switchStrategy = (next: LoadBalancerStrategy) => {
    setStrategy(next);
    setState(createLoadBalancer(4, next));
    setTick(0);
  };

  const stepBurst = (count: number) => {
    setState((prev) => {
      let cur = prev;
      for (let i = 0; i < count; i++) {
        cur = simulateLoadBalancerTick(cur, 42, tick + i);
      }
      return cur;
    });
    setTick((t) => t + count);
  };

  return (
    <Demo
      title="Load Balancing Strategy Simulator"
      caption="Send request bursts and compare active queue depth across Round Robin, Least Connections, and Power of Two Choices."
      onReset={() => switchStrategy(strategy)}
      statusText={`Strategy: ${strategy} | Total requests: ${state.totalRequests} | Peak queue: ${state.maxObservedQueue}`}
      controls={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {STRATEGIES.map((s) => (
              <Button
                key={s.id}
                type="button"
                size="sm"
                variant={strategy === s.id ? "primary" : "secondary"}
                onClick={() => switchStrategy(s.id)}
              >
                {s.label}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button type="button" size="sm" variant="secondary" onClick={() => stepBurst(1)}>
              +1 Req
            </Button>
            <Button type="button" size="sm" variant="primary" onClick={() => stepBurst(10)}>
              +10 Burst
            </Button>
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {state.servers.map((srv) => {
          const fillPct = Math.min(100, srv.activeConnections * 16);
          return (
            <div
              key={srv.id}
              className="rounded-lg border border-border bg-bg p-3 font-mono text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-fg">{srv.id}</span>
                <span className="tabular-nums text-primary">{srv.activeConnections} active</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full bg-[var(--viz-active)] transition-all"
                  style={{ width: `${fillPct}%` }}
                />
              </div>
              <div className="mt-2 text-[11px] text-fg-muted tabular-nums">
                Served: {srv.totalServed}
              </div>
            </div>
          );
        })}
      </div>
    </Demo>
  );
}
