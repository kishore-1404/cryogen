import { Pause, Play, RotateCcw, StepBack, StepForward } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Arrow, Group, Layer, Rect, Text } from "react-konva";
import {
  DEFAULT_CACHE_ADDRESSES,
  type EvictionPolicy,
  simulateCpuCache,
} from "../../lib/simulations/cpu-cache";
import { Button } from "../ui/button";
import { CanvasScene } from "./CanvasScene";
import { Demo } from "./Demo";

export function CpuCacheKonvaLab() {
  const [policy, setPolicy] = useState<EvictionPolicy>("LRU");
  const [ways, setWays] = useState<2 | 4>(2);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const trace = useMemo(
    () =>
      simulateCpuCache({
        numSets: 2,
        ways,
        policy,
        addresses: DEFAULT_CACHE_ADDRESSES,
      }),
    [ways, policy],
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= trace.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(id);
  }, [playing, trace.length]);

  const current = trace[Math.min(stepIdx, trace.length - 1)]!;
  const hitRate = Math.round((current.hits / current.step) * 100);

  const outcomeTone =
    current.outcome === "HIT"
      ? "text-viz-success"
      : current.outcome === "MISS_EVICT"
        ? "text-viz-failure"
        : "text-viz-active";

  const statusText = `Step ${current.step}/${trace.length}: Access ${current.addressHex} -> Set ${current.setIndex}, Tag ${current.tag} (${current.outcome}${current.evictedAddressHex ? `, evicted ${current.evictedAddressHex}` : ""}). Hit rate ${hitRate}%.`;

  return (
    <Demo
      title="Interactive Konva Canvas: Set-Associative CPU Cache Eviction"
      caption="Trace how 4-byte aligned memory addresses map to Set 0 or Set 1, and compare how LRU vs. FIFO chooses a victim line on capacity conflict."
      breakout
      statusText={statusText}
      onReset={() => {
        setPlaying(false);
        setStepIdx(0);
      }}
      legend={[
        { tone: "success", label: "Cache Hit" },
        { tone: "active", label: "Cold Fill" },
        { tone: "failure", label: "Conflict Evict" },
        { tone: "inactive", label: "Empty Way" },
      ]}
      controls={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                if (stepIdx >= trace.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause" : "Play"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={stepIdx === 0}
              onClick={() => {
                setPlaying(false);
                setStepIdx((s) => Math.max(0, s - 1));
              }}
            >
              <StepBack className="h-3.5 w-3.5" />
              Prev
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={stepIdx >= trace.length - 1}
              onClick={() => {
                setPlaying(false);
                setStepIdx((s) => Math.min(trace.length - 1, s + 1));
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
                setStepIdx(0);
              }}
              aria-label="Reset cache trace"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-md border border-border bg-bg p-0.5 font-mono text-xs">
              {(["LRU", "FIFO"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setPolicy(p);
                  }}
                  className={`rounded px-2 py-1 transition-colors ${
                    policy === p ? "bg-primary text-primary-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex items-center rounded-md border border-border bg-bg p-0.5 font-mono text-xs">
              {([2, 4] as const).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setWays(w);
                  }}
                  className={`rounded px-2 py-1 transition-colors ${
                    ways === w ? "bg-primary text-primary-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {w}-Way
                </button>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs tabular-nums">
          <span>
            Access{" "}
            <strong className="text-fg">
              {current.step}/{trace.length}
            </strong>
            : <span className="text-primary">{current.addressHex}</span>
          </span>
          <span className={outcomeTone}>
            {current.outcome}
            {current.evictedAddressHex ? ` (evicted ${current.evictedAddressHex})` : ""}
          </span>
          <span className="text-fg-muted">
            Hits {current.hits} · Misses {current.misses} · Hit Rate {hitRate}%
          </span>
        </div>

        <CanvasScene
          logicalWidth={760}
          logicalHeight={290}
          ariaLabel="CPU set-associative cache diagram"
          srSummary={statusText}
          minHeight={210}
        >
          {({ palette }) => {
            const setBoxX = 250;
            const setBoxW = 480;
            const setH = 110;
            const wayW = (setBoxW - 36 - (ways - 1) * 10) / ways;
            const targetSetY = current.setIndex === 0 ? 24 : 156;

            return (
              <Layer>
                <Rect x={0} y={0} width={760} height={290} fill={palette.bg} />

                {/* Address Decoder Box */}
                <Group x={24} y={82}>
                  <Rect
                    width={174}
                    height={126}
                    cornerRadius={10}
                    fill={palette.surface}
                    stroke={palette.border}
                    strokeWidth={1.5}
                  />
                  <Text
                    x={14}
                    y={14}
                    text="CPU REQUEST"
                    fontFamily={palette.fontMono}
                    fontSize={11}
                    fontStyle="bold"
                    fill={palette.fgMuted}
                  />
                  <Text
                    x={14}
                    y={38}
                    text={current.addressHex}
                    fontFamily={palette.fontMono}
                    fontSize={24}
                    fontStyle="bold"
                    fill={palette.primary}
                  />
                  <Text
                    x={14}
                    y={76}
                    text={`Set Index: ${current.setIndex}`}
                    fontFamily={palette.fontMono}
                    fontSize={12}
                    fill={palette.fg}
                  />
                  <Text
                    x={14}
                    y={96}
                    text={`Tag: ${current.tag} · Policy: ${policy}`}
                    fontFamily={palette.fontMono}
                    fontSize={12}
                    fill={palette.fgMuted}
                  />
                </Group>

                {/* Lookup Arrow */}
                <Arrow
                  points={[198, 145, setBoxX - 8, targetSetY + setH / 2]}
                  stroke={
                    current.outcome === "HIT"
                      ? palette.success
                      : current.outcome === "MISS_EVICT"
                        ? palette.failure
                        : palette.active
                  }
                  fill={
                    current.outcome === "HIT"
                      ? palette.success
                      : current.outcome === "MISS_EVICT"
                        ? palette.failure
                        : palette.active
                  }
                  strokeWidth={2.5}
                  pointerLength={8}
                  pointerWidth={8}
                />

                {/* Cache Sets */}
                {current.sets.map((setLines, setIdx) => {
                  const sy = setIdx === 0 ? 24 : 156;
                  const isTargetSet = current.setIndex === setIdx;
                  const setId = `set-${sy}`;
                  return (
                    <Group key={setId} x={setBoxX} y={sy}>
                      <Rect
                        width={setBoxW}
                        height={setH}
                        cornerRadius={10}
                        fill={palette.surface}
                        stroke={isTargetSet ? palette.primary : palette.border}
                        strokeWidth={isTargetSet ? 2 : 1}
                      />
                      <Text
                        x={14}
                        y={10}
                        text={`SET ${setIdx}`}
                        fontFamily={palette.fontMono}
                        fontSize={11}
                        fontStyle="bold"
                        fill={isTargetSet ? palette.primary : palette.fgMuted}
                      />

                      {setLines.map((line, wayIdx) => {
                        const wx = 14 + wayIdx * (wayW + 10);
                        const isActiveWay = isTargetSet && current.hitWay === line.way;
                        const fill = !line.valid
                          ? palette.bg
                          : isActiveWay && current.outcome === "HIT"
                            ? palette.successSoft
                            : isActiveWay && current.outcome === "MISS_EVICT"
                              ? palette.failureSoft
                              : isActiveWay
                                ? palette.activeSoft
                                : palette.surfaceElevated;
                        const stroke = !line.valid
                          ? palette.border
                          : isActiveWay && current.outcome === "HIT"
                            ? palette.success
                            : isActiveWay && current.outcome === "MISS_EVICT"
                              ? palette.failure
                              : isActiveWay
                                ? palette.active
                                : palette.border;

                        return (
                          <Group key={`way-${line.way}`} x={wx} y={30}>
                            <Rect
                              width={wayW}
                              height={66}
                              cornerRadius={8}
                              fill={fill}
                              stroke={stroke}
                              strokeWidth={isActiveWay ? 2 : 1}
                              dash={!line.valid ? [4, 4] : undefined}
                            />
                            <Text
                              x={10}
                              y={8}
                              text={`Way ${line.way}`}
                              fontFamily={palette.fontMono}
                              fontSize={10}
                              fill={palette.fgMuted}
                            />
                            <Text
                              x={10}
                              y={24}
                              text={line.valid ? `${line.addressHex}` : "EMPTY"}
                              fontFamily={palette.fontMono}
                              fontSize={14}
                              fontStyle="bold"
                              fill={line.valid ? palette.fg : palette.fgMuted}
                            />
                            <Text
                              x={10}
                              y={45}
                              text={
                                line.valid
                                  ? `Tag ${line.tag} · t=${policy === "LRU" ? line.lastUsedAt : line.insertedAt}`
                                  : "—"
                              }
                              fontFamily={palette.fontMono}
                              fontSize={10}
                              fill={palette.fgMuted}
                            />
                          </Group>
                        );
                      })}
                    </Group>
                  );
                })}
              </Layer>
            );
          }}
        </CanvasScene>
      </div>
    </Demo>
  );
}
