import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Demo } from "@/components/viz/Demo";

/** Interactive 2D linear transformation figure demonstrating rotation & scale on a unit basis. */
export function LinearTransformLab() {
  const [angleDeg, setAngleDeg] = useState(30);
  const [scale, setScale] = useState(1.2);

  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad) * scale;
  const sin = Math.sin(rad) * scale;

  const toSvg = (x: number, y: number) => ({
    cx: 150 + x * 45,
    cy: 150 - y * 45,
  });

  const iHat = toSvg(cos, sin);
  const jHat = toSvg(-sin, cos);
  const det = (cos * cos + sin * sin).toFixed(2);

  return (
    <Demo
      title="2D Linear Transformation Matrix"
      caption="Adjust rotation and uniform scale to inspect how basis vectors i-hat and j-hat transform and how determinant scales area."
      legend={[
        { label: "i-hat", tone: "active" },
        { label: "j-hat", tone: "success" },
      ]}
      onReset={() => {
        setAngleDeg(30);
        setScale(1.2);
      }}
      statusText={`Angle ${angleDeg} deg, scale ${scale.toFixed(1)}x, det(A) = ${det}`}
      controls={
        <div className="grid gap-4 sm:grid-cols-2">
          <Slider
            label="Rotation"
            value={angleDeg}
            min={-180}
            max={180}
            step={5}
            unit="°"
            onChange={setAngleDeg}
          />
          <Slider
            label="Scale"
            value={scale}
            min={0.4}
            max={2.0}
            step={0.1}
            formatValue={(v) => `${v.toFixed(1)}×`}
            onChange={setScale}
          />
        </div>
      }
    >
      <div className="grid items-center gap-4 sm:grid-cols-2">
        <svg
          viewBox="0 0 300 300"
          className="mx-auto w-full max-w-[260px] rounded-lg border border-border bg-bg"
          role="img"
          aria-label="2D Cartesian plane showing transformed basis vectors"
        >
          {[-2, -1, 0, 1, 2].map((g) => (
            <g key={g} stroke="var(--border)" strokeWidth={g === 0 ? 1.5 : 0.75}>
              <line x1={150 + g * 45} y1={15} x2={150 + g * 45} y2={285} />
              <line x1={15} y1={150 - g * 45} x2={285} y2={150 - g * 45} />
            </g>
          ))}
          <polygon
            points={`150,150 ${iHat.cx},${iHat.cy} ${iHat.cx + jHat.cx - 150},${iHat.cy + jHat.cy - 150} ${jHat.cx},${jHat.cy}`}
            fill="var(--viz-active-soft)"
            stroke="var(--viz-active)"
            strokeWidth="1"
          />
          <line
            x1="150"
            y1="150"
            x2={iHat.cx}
            y2={iHat.cy}
            stroke="var(--viz-active)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="150"
            y1="150"
            x2={jHat.cx}
            y2={jHat.cy}
            stroke="var(--viz-success)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx={iHat.cx} cy={iHat.cy} r="4" fill="var(--viz-active)" />
          <circle cx={jHat.cx} cy={jHat.cy} r="4" fill="var(--viz-success)" />
        </svg>

        <div className="space-y-3 font-mono text-xs">
          <div className="rounded-lg border border-border bg-bg p-3">
            <div className="mb-1.5 text-fg-muted">Transformation Matrix A</div>
            <div className="grid grid-cols-2 gap-2 text-sm tabular-nums text-fg">
              <span>{cos.toFixed(2)}</span>
              <span>{(-sin).toFixed(2)}</span>
              <span>{sin.toFixed(2)}</span>
              <span>{cos.toFixed(2)}</span>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-bg p-3 tabular-nums">
            <span className="text-fg-muted">Area scale |det(A)| = </span>
            <span className="font-semibold text-primary">{det}</span>
          </div>
        </div>
      </div>
    </Demo>
  );
}
