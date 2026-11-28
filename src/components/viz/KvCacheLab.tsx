import { Slider } from "@base-ui/react/slider";
import { Pause, Play, RotateCcw, StepBack, StepForward } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { type RequestPhase, simulateKvCache } from "../../lib/simulations/kv-cache";
import { Button } from "../ui/button";
import { Demo } from "./Demo";
import { type MemoryCell, MemoryGrid } from "./MemoryGrid";
import { type QueueItem, QueueLane } from "./QueueLane";
import type { SemanticTone } from "./StateIndicator";

const PHASE_TONE: Record<RequestPhase, SemanticTone> = {
  WAITING: "waiting",
  PREFILL: "alternate",
  DECODE: "active",
  DONE: "success",
};

export function KvCacheLab() {
  const [maxActiveBatch, setMaxActiveBatch] = useState(3);
  const [tickIdx, setTickIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const trace = useMemo(
    () =>
      simulateKvCache({
        totalBlocks: 12,
        blockSizeTokens: 4,
        maxActiveBatch,
        ticks: 12,
      }),
    [maxActiveBatch],
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTickIdx((prev) => {
        if (prev >= trace.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 900);
    return () => window.clearInterval(id);
  }, [playing, trace.length]);

  const current = trace[Math.min(tickIdx, trace.length - 1)]!;
  const pctUsed = Math.round(current.utilization * 100);

  const queueItems: QueueItem[] = current.requests.map((req) => ({
    id: req.id,
    label: req.id,
    meta: `${req.phase} · ${req.promptTokens}+${req.generatedTokens}/${req.maxDecodeTokens} tok · ${req.allocatedBlocks.length} blk`,
    tone: PHASE_TONE[req.phase],
    progress:
      req.phase === "DONE"
        ? 1
        : req.phase === "WAITING"
          ? 0
          : req.generatedTokens / Math.max(1, req.maxDecodeTokens),
  }));

  const memoryCells: MemoryCell[] = current.blocks.map((blk) => ({
    id: `blk-${blk.blockId}`,
    label: `Block #${blk.blockId}`,
    badge: blk.ownerRequestId ?? "FREE",
    sublabel: blk.ownerRequestId
      ? `${blk.usedSlots}/${blk.capacitySlots} slots`
      : `0/${blk.capacitySlots} slots`,
    tone: blk.ownerRequestId ? "active" : "inactive",
  }));

  const statusText = `Tick ${current.tick}: ${current.eventSummary}. KV-cache utilization ${pctUsed}% (${current.freeBlocks}/${current.totalBlocks} blocks free).`;

  return (
    <Demo
      title="LLM Inference: Paged KV-Cache & Continuous Batching"
      caption="Reuses MemoryGrid and QueueLane to show how paged KV-cache blocks (4 tokens/block) are allocated on demand during prefill/decode and freed immediately upon EOS."
      breakout
      statusText={statusText}
      onReset={() => {
        setPlaying(false);
        setTickIdx(0);
      }}
      legend={[
        { tone: "waiting", label: "Waiting" },
        { tone: "alternate", label: "Prefill" },
        { tone: "active", label: "Decode / Allocated" },
        { tone: "success", label: "Completed (Freed)" },
      ]}
      controls={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                if (tickIdx >= trace.length - 1) setTickIdx(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause" : "Play"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={tickIdx === 0}
              onClick={() => {
                setPlaying(false);
                setTickIdx((t) => Math.max(0, t - 1));
              }}
            >
              <StepBack className="h-3.5 w-3.5" />
              Prev
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={tickIdx >= trace.length - 1}
              onClick={() => {
                setPlaying(false);
                setTickIdx((t) => Math.min(trace.length - 1, t + 1));
              }}
            >
              Next
              <StepForward className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setPlaying(false);
                setTickIdx(0);
              }}
              aria-label="Reset KV cache simulation"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-fg-muted tabular-nums">
              Max Batch: {maxActiveBatch}
            </span>
            <Slider.Root
              value={maxActiveBatch}
              min={1}
              max={3}
              step={1}
              onValueChange={(val) => {
                const next = Array.isArray(val) ? val[0] : val;
                if (typeof next === "number") {
                  setPlaying(false);
                  setMaxActiveBatch(next);
                  setTickIdx(0);
                }
              }}
              className="relative flex w-24 touch-none items-center select-none"
            >
              <Slider.Control className="flex w-full items-center py-2">
                <Slider.Track className="h-1.5 w-full rounded-full bg-border">
                  <Slider.Indicator className="h-full rounded-full bg-primary" />
                  <Slider.Thumb
                    getAriaLabel={() => "Max active batch size"}
                    className="block h-4 w-4 rounded-full border-2 border-primary bg-surface shadow focus-visible:outline-2 focus-visible:outline-primary"
                  />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs tabular-nums">
          <span>
            Tick <strong className="text-fg">{current.tick}/12</strong> · {current.eventSummary}
          </span>
          <span className="text-primary">
            GPU KV Pool: {pctUsed}% used ({current.freeBlocks} free)
          </span>
        </div>

        <QueueLane title="Continuous Batching Request Scheduler" items={queueItems} />

        <MemoryGrid
          title="Physical GPU KV-Cache Block Pool (12 Blocks × 4 Tokens/Block)"
          cells={memoryCells}
          columns={4}
          ariaLabel="Physical KV-cache blocks"
        />
      </div>
    </Demo>
  );
}
