import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Demo } from "@/components/viz/Demo";
import { buildHashRing, routeKeyOnRing } from "@/lib/simulations/consistent-hashing";

const INITIAL_NODES = [
  { id: "node-a", label: "A" },
  { id: "node-b", label: "B" },
  { id: "node-c", label: "C" },
];

/** Interactive consistent hashing ring with virtual nodes and key routing. */
export function ConsistentHashingLab() {
  const [vnodesPerNode, setVnodesPerNode] = useState(3);
  const [nodeCount, setNodeCount] = useState(3);
  const [sampleKey, setSampleKey] = useState("session:4821");

  const activeNodes = INITIAL_NODES.slice(0, nodeCount);
  const ring = buildHashRing(activeNodes, vnodesPerNode);
  const routed = routeKeyOnRing(sampleKey, ring);

  const pt = (deg: number, r: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: 110 + r * Math.cos(rad), y: 110 + r * Math.sin(rad) };
  };

  const keyPt = pt(routed.keyPosition, 76);

  return (
    <Demo
      title="Consistent Hashing Ring"
      caption="Adjust virtual nodes per server or remove Node C to observe how few keys remap compared to modulo hashing."
      legend={[
        { label: "Virtual Node", tone: "active" },
        { label: "Routed Key", tone: "waiting" },
        { label: "Target Owner", tone: "success" },
      ]}
      onReset={() => {
        setVnodesPerNode(3);
        setNodeCount(3);
        setSampleKey("session:4821");
      }}
      statusText={`Key "${sampleKey}" hashes to ${routed.keyPosition}° → owned by ${routed.targetNodeId ?? "none"}`}
      controls={
        <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
          <Slider
            label="Virtual Nodes / Server"
            value={vnodesPerNode}
            min={1}
            max={6}
            step={1}
            onChange={setVnodesPerNode}
          />
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2">
            <span className="text-xs font-medium text-fg">Active Nodes</span>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => setNodeCount((c) => (c === 3 ? 2 : 3))}
            >
              {nodeCount === 3 ? "Remove Node C" : "Restore Node C"}
            </Button>
          </div>
          <div className="flex gap-1.5">
            {["session:4821", "user:901", "cache:77"].map((k) => (
              <Button
                key={k}
                type="button"
                size="sm"
                variant={sampleKey === k ? "primary" : "secondary"}
                onClick={() => setSampleKey(k)}
              >
                {k.split(":")[0]}
              </Button>
            ))}
          </div>
        </div>
      }
    >
      <div className="grid items-center gap-4 sm:grid-cols-2">
        <svg
          viewBox="0 0 220 220"
          className="mx-auto w-full max-w-[210px]"
          role="img"
          aria-label="Consistent hashing ring"
        >
          <circle cx="110" cy="110" r="76" fill="none" stroke="var(--border)" strokeWidth="2" />
          {ring.map((vn) => {
            const p = pt(vn.position, 76);
            const isTarget = routed.targetVnode?.id === vn.id;
            return (
              <circle
                key={vn.id}
                cx={p.x}
                cy={p.y}
                r={isTarget ? 7 : 4.5}
                fill={isTarget ? "var(--viz-success)" : "var(--viz-active)"}
              />
            );
          })}
          <circle
            cx={keyPt.x}
            cy={keyPt.y}
            r="5.5"
            fill="var(--viz-waiting)"
            stroke="var(--surface)"
            strokeWidth="1.5"
          />
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fill="var(--fg)"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            {routed.keyPosition}°
          </text>
          <text
            x="110"
            y="124"
            textAnchor="middle"
            fill="var(--viz-success)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            → {routed.targetNodeId}
          </text>
        </svg>

        <div className="space-y-2 font-mono text-xs">
          <div className="rounded-lg border border-border bg-bg p-3">
            <div className="text-fg-muted">Ring Slots ({ring.length} vnodes)</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {ring.map((vn) => (
                <span
                  key={vn.id}
                  className={`rounded border px-1.5 py-0.5 text-[11px] ${
                    routed.targetVnode?.id === vn.id
                      ? "border-[var(--viz-success)] bg-[var(--viz-success-soft)] text-[var(--viz-success)]"
                      : "border-border bg-surface text-fg-muted"
                  }`}
                >
                  {vn.id}@{vn.position}°
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Demo>
  );
}
