import { Pause, Play, ShieldAlert, ShieldCheck, StepForward } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Demo } from "@/components/viz/Demo";
import { StateIndicator } from "@/components/viz/StateIndicator";
import { Timeline } from "@/components/viz/Timeline";
import { CRYOGEN_SNAP } from "@/lib/motion";
import { type ActorId, simulateDistributedLock } from "@/lib/simulations/distributed-locks";

const ACTORS: { id: ActorId; label: string; y: number }[] = [
  { id: "client-a", label: "Client A", y: 46 },
  { id: "lock-service", label: "Lock Svc", y: 92 },
  { id: "client-b", label: "Client B", y: 138 },
  { id: "storage", label: "Storage", y: 184 },
];

const ACTOR_Y: Record<ActorId, number> = {
  "client-a": 46,
  "lock-service": 92,
  "client-b": 138,
  storage: 184,
};

const KIND_FILL: Record<string, string> = {
  acquire: "var(--viz-active)",
  pause: "var(--viz-waiting)",
  expire: "var(--viz-inactive)",
  "write-ok": "var(--viz-success)",
  "write-corrupt": "var(--viz-failure)",
  "write-rejected": "var(--viz-success)",
};

/**
 * Interactive visual swimlane simulation of a distributed lock under stop-the-world
 * GC pauses, contrasting unsafe lease-only locking with monotonic fencing tokens.
 */
export function DistributedLocksLab() {
  const [leaseTtlMs, setLeaseTtlMs] = useState(500);
  const [clientAPauseMs, setClientAPauseMs] = useState(650);
  const [fencingEnabled, setFencingEnabled] = useState(false);
  const [stepIdx, setStepIdx] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);

  const result = simulateDistributedLock({
    leaseTtlMs,
    clientAPauseMs,
    fencingEnabled,
  });

  const maxTimeMs = Math.max(1200, ...result.events.map((e) => e.timeMs + 150));
  const visibleCount = stepIdx === null ? result.events.length : stepIdx + 1;
  const visibleEvents = result.events.slice(0, visibleCount);
  const activeEvent = visibleEvents[visibleEvents.length - 1];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        const current = prev === null ? 0 : prev + 1;
        if (current >= result.events.length - 1) {
          setPlaying(false);
          return result.events.length - 1;
        }
        return current;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [playing, result.events.length]);

  const toX = (t: number) => 105 + (t / maxTimeMs) * 535;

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

  const pauseStartX = toX(200);
  const pauseEndX = toX(200 + clientAPauseMs);
  const pauseWidth = Math.max(10, pauseEndX - pauseStartX);

  return (
    <Demo
      title="Distributed Lock & Fencing Token Simulator"
      breakout
      caption="Push Client A's pause beyond the lease TTL to trigger a split-brain window, then toggle Fencing Tokens or step through the swimlane."
      legend={[
        { label: "Acquire", tone: "active" },
        { label: "GC Pause", tone: "waiting" },
        { label: "Safe / Rejected", tone: "success" },
        { label: "Corruption", tone: "failure" },
      ]}
      onReset={() => {
        setLeaseTtlMs(500);
        setClientAPauseMs(650);
        setFencingEnabled(false);
        setStepIdx(null);
        setPlaying(false);
      }}
      statusText={`Storage value: "${result.storageValue}" | Highest seen token: #${result.storageHighestToken} | Outcome: ${statusLabel}`}
      controls={
        <div className="cryogen-container space-y-4">
          <div className="grid gap-4 md:grid-cols-3 md:items-end">
            <Slider
              label="Lock Lease TTL"
              value={leaseTtlMs}
              min={200}
              max={1000}
              step={50}
              unit="ms"
              onChange={(v) => {
                setLeaseTtlMs(v);
                setStepIdx(null);
                setPlaying(false);
              }}
            />
            <Slider
              label="Client A GC Pause"
              value={clientAPauseMs}
              min={100}
              max={1200}
              step={50}
              unit="ms"
              onChange={(v) => {
                setClientAPauseMs(v);
                setStepIdx(null);
                setPlaying(false);
              }}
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

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => {
                  if (playing) {
                    setPlaying(false);
                  } else {
                    if (stepIdx === null || stepIdx >= result.events.length - 1) setStepIdx(0);
                    setPlaying(true);
                  }
                }}
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play Trace</span>
                  </>
                )}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((prev) => {
                    if (prev === null) return 0;
                    return prev >= result.events.length - 1 ? 0 : prev + 1;
                  });
                }}
              >
                <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Step</span>
              </Button>
              {stepIdx !== null && (
                <Button type="button" size="sm" variant="ghost" onClick={() => setStepIdx(null)}>
                  Show All
                </Button>
              )}
            </div>
            <span className="font-mono text-[11px] text-fg-muted tabular-nums">
              Showing {visibleEvents.length} / {result.events.length} events
            </span>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-bg/70 px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-fg-muted">Storage State:</span>
            <code className="rounded border border-border bg-surface px-2 py-0.5 text-fg">
              {result.storageValue}
            </code>
            <span className="text-fg-muted">max_token=</span>
            <code className="rounded border border-border bg-surface px-2 py-0.5 text-fg tabular-nums">
              #{result.storageHighestToken}
            </code>
          </div>
          <StateIndicator tone={statusTone} label={statusLabel} />
        </div>

        {/* Visual Multi-Actor Swimlane SVG with horizontal scroll on narrow mobile */}
        <section
          // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be keyboard focusable
          tabIndex={0}
          aria-label="Swimlane diagram"
          className="overflow-x-auto rounded-lg border border-border bg-bg/60 p-3"
        >
          <svg
            viewBox="0 0 670 228"
            className="h-auto w-full min-w-[540px]"
            role="img"
            aria-label="Multi-actor distributed lock swimlane diagram"
          >
            {/* Lease TTL boundary line */}
            <line
              x1={toX(leaseTtlMs)}
              y1={22}
              x2={toX(leaseTtlMs)}
              y2={198}
              stroke="var(--viz-inactive)"
              strokeDasharray="4 4"
              strokeWidth="1.25"
            />
            <text
              x={toX(leaseTtlMs)}
              y={16}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fill="var(--fg-muted)"
            >
              TTL ({leaseTtlMs}ms)
            </text>

            {/* Swimlane horizontal tracks */}
            {ACTORS.map((actor) => (
              <g key={actor.id}>
                <text
                  x="8"
                  y={actor.y + 4}
                  fontFamily="var(--font-mono)"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--fg)"
                >
                  {actor.label}
                </text>
                <line
                  x1="96"
                  y1={actor.y}
                  x2="652"
                  y2={actor.y}
                  stroke="var(--border)"
                  strokeWidth="1.5"
                />
              </g>
            ))}

            {/* Client A GC Pause Interval Bar */}
            <rect
              x={pauseStartX}
              y={ACTOR_Y["client-a"] - 10}
              width={pauseWidth}
              height={20}
              rx="4"
              fill="var(--viz-waiting-soft)"
              stroke="var(--viz-waiting)"
              strokeWidth="1.25"
            />
            <text
              x={pauseStartX + pauseWidth / 2}
              y={pauseWidth >= 105 ? ACTOR_Y["client-a"] + 3.5 : ACTOR_Y["client-a"] - 15}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="9.5"
              fill="var(--viz-waiting)"
            >
              Pause ({clientAPauseMs}ms)
            </text>

            {/* Event Nodes */}
            {visibleEvents.map((evt) => {
              const cx = toX(evt.timeMs);
              const cy = ACTOR_Y[evt.actor];
              const color = KIND_FILL[evt.kind] ?? "var(--viz-active)";
              const isCurrent = activeEvent?.id === evt.id;
              return (
                <g key={evt.id}>
                  {isCurrent && (
                    <motion.circle
                      layoutId="swimlane-active-ring"
                      transition={CRYOGEN_SNAP}
                      cx={cx}
                      cy={cy}
                      r={11}
                      fill="none"
                      stroke={color}
                      strokeWidth="2"
                      opacity={0.55}
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={6.5}
                    fill={color}
                    stroke="var(--surface)"
                    strokeWidth="2"
                  />
                  {evt.token !== undefined && (
                    <text
                      x={cx}
                      y={cy - 11}
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.5"
                      fontWeight="600"
                      fill={color}
                    >
                      #{evt.token}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Bottom Time Axis */}
            {[0, 500, 1000].map((tick) => (
              <g key={tick}>
                <line
                  x1={toX(tick)}
                  y1={198}
                  x2={toX(tick)}
                  y2={204}
                  stroke="var(--border)"
                  strokeWidth="1.25"
                />
                <text
                  x={toX(tick)}
                  y={218}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                  fill="var(--fg-muted)"
                >
                  {tick}ms
                </text>
              </g>
            ))}
          </svg>
        </section>

        <Timeline
          events={result.events}
          activeIndex={stepIdx === null ? undefined : stepIdx}
          onSelect={(idx) => {
            setPlaying(false);
            setStepIdx(idx);
          }}
        />
      </div>
    </Demo>
  );
}
