import { Slider } from "@base-ui/react/slider";
import { useMemo, useState } from "react";
import {
  computeScaledDotProductAttention,
  DEFAULT_ATTENTION_INPUT,
} from "../../lib/simulations/attention";
import { Demo } from "./Demo";
import { MatrixView } from "./MatrixView";

export function AttentionLab() {
  const [causalMask, setCausalMask] = useState(true);
  const [temperature, setTemperature] = useState(1.0);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number }>({
    row: 2,
    col: 1,
  });

  const result = useMemo(
    () =>
      computeScaledDotProductAttention({
        ...DEFAULT_ATTENTION_INPUT,
        causalMask,
        temperature,
      }),
    [causalMask, temperature],
  );

  const r = selectedCell.row;
  const c = causalMask && selectedCell.col > r ? r : selectedCell.col;
  const rawScore = result.rawScores[r]?.[c] ?? 0;
  const scaledScore = result.scaledScores[r]?.[c] ?? 0;
  const weight = result.weights[r]?.[c] ?? 0;

  const statusText = `Query "${result.tokens[r]}" attending to Key "${result.tokens[c]}": raw dot=${rawScore.toFixed(2)}, scaled=${scaledScore.toFixed(2)}, softmax weight=${(weight * 100).toFixed(1)}%.`;

  return (
    <Demo
      title="Scaled Dot-Product Self-Attention"
      caption="Click any cell in the attention weight matrix to inspect how dot products, √d_k scaling, causal masking, and temperature shape token routing."
      breakout
      statusText={statusText}
      onReset={() => {
        setCausalMask(true);
        setTemperature(1.0);
        setSelectedCell({ row: 2, col: 1 });
      }}
      controls={
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-fg-muted">Masking:</span>
            <div className="flex rounded-md border border-border bg-bg p-0.5 font-mono text-xs">
              <button
                type="button"
                onClick={() => setCausalMask(true)}
                className={`rounded px-2.5 py-1 transition-colors ${
                  causalMask ? "bg-primary text-primary-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                Causal (Decoder)
              </button>
              <button
                type="button"
                onClick={() => setCausalMask(false)}
                className={`rounded px-2.5 py-1 transition-colors ${
                  !causalMask ? "bg-primary text-primary-fg" : "text-fg-muted hover:text-fg"
                }`}
              >
                Bidirectional
              </button>
            </div>
          </div>

          <div className="flex min-w-[200px] items-center gap-3">
            <span className="font-mono text-xs text-fg-muted tabular-nums">
              Temp τ = {temperature.toFixed(2)}
            </span>
            <Slider.Root
              value={temperature}
              min={0.5}
              max={2.0}
              step={0.1}
              onValueChange={(val) => {
                const next = Array.isArray(val) ? val[0] : val;
                if (typeof next === "number") setTemperature(next);
              }}
              className="relative flex w-32 touch-none items-center select-none"
            >
              <Slider.Control className="flex w-full items-center py-2">
                <Slider.Track className="h-1.5 w-full rounded-full bg-border">
                  <Slider.Indicator className="h-full rounded-full bg-primary" />
                  <Slider.Thumb
                    getAriaLabel={() => "Attention temperature"}
                    className="block h-4 w-4 rounded-full border-2 border-primary bg-surface shadow focus-visible:outline-2 focus-visible:outline-primary"
                  />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>
          </div>
        </div>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <MatrixView
          title="1. Scaled Logits (Q·Kᵀ / (√d_k · τ))"
          values={result.scaledScores}
          rowLabels={result.tokens}
          colLabels={result.tokens}
          maskUpperTriangle={causalMask}
          selectedCell={{ row: r, col: c }}
          onSelectCell={(row, col) => setSelectedCell({ row, col })}
        />

        <MatrixView
          title="2. Softmax Attention Weights (Row Sum = 1.00)"
          values={result.weights}
          rowLabels={result.tokens}
          colLabels={result.tokens}
          maxAbs={1}
          maskUpperTriangle={causalMask}
          selectedCell={{ row: r, col: c }}
          onSelectCell={(row, col) => setSelectedCell({ row, col })}
        />
      </div>

      <div className="mt-4 rounded-lg border border-border bg-surface p-3 font-mono text-xs text-fg tabular-nums">
        Selected pair:{" "}
        <span className="text-primary font-semibold">
          Q["{result.tokens[r]}"] · K["{result.tokens[c]}"]
        </span>{" "}
        = {rawScore.toFixed(2)} → scaled by √{result.dk}·{temperature.toFixed(1)} ={" "}
        {scaledScore.toFixed(2)} → softmax weight ={" "}
        <strong className="text-viz-success">{(weight * 100).toFixed(1)}%</strong>
      </div>
    </Demo>
  );
}
