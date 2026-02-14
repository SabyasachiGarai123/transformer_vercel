"use client"

import Image from "next/image"
import { useMemo, useState } from "react"

/**
 * DuvalTriangle4ImageOverlay
 *
 * Background = your Triangle-4 image (public/duval4.png).
 * Overlays a point computed from H2, CH4, C2H6 ppm.
 *
 * Vertices for Triangle 4:
 *  - TOP    = 100% H2
 *  - RIGHT  = 100% CH4
 *  - LEFT   = 100% C2H6
 *
 * Mapping (fractions 0..1):
 *   x = CH4 + 0.5 * H2
 *   y = H * H2, where H = sqrt(3)/2
 */

const H = Math.sqrt(3) / 2

type Pt = { x: number; y: number }

function clamp(v: number, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v))
}

function ppmToFractions(h2: number, ch4: number, c2h6: number) {
  const s = Math.max(h2 + ch4 + c2h6, 1e-9)
  return {
    pH2: clamp(h2 / s),
    pCH4: clamp(ch4 / s),
    pC2H6: clamp(c2h6 / s),
  }
}

/** logical (x,y) in triangle space (base length=1, height=H) */
function logicalXY(pH2: number, pCH4: number) {
  const x = pCH4 + 0.5 * pH2
  const y = H * pH2
  return { x, y }
}

/** Affine map from logical triangle → image pixels using 3 anchors */
function logicalToPixelFactory(A: Pt, B: Pt, C: Pt) {
  // A = left base (0,0), B = right base (1,0), C = top (0.5,H)
  const e1x = B.x - A.x
  const e1y = B.y - A.y
  const e2x = C.x - A.x
  const e2y = C.y - A.y

  return (x: number, y: number): Pt => {
    // (x,y) = A + u*e1 + v*e2 with: y = H*v, x = u + 0.5*v
    const v = y / H
    const u = x - 0.5 * v
    return {
      x: A.x + u * e1x + v * e2x,
      y: A.y + u * e1y + v * e2y,
    }
  }
}

export default function DuvalTriangle4ImageOverlay({
  width = 760,
  height = 620,
  imgSrc = "/duval4.png",
  // Measure these three on YOUR image for perfect alignment:
  anchors = {
    A: { x: 60, y: 500 }, // left base (C2H6)  ← adjust
    B: { x: 700, y: 500 }, // right base (CH4)  ← adjust
    C: { x: 380, y: 80 }, // top (H2)         ← adjust
  },
}: {
  width?: number
  height?: number
  imgSrc?: string
  anchors?: { A: Pt; B: Pt; C: Pt }
}) {
  const [h2, setH2] = useState<number>(20)
  const [ch4, setCH4] = useState<number>(30)
  const [c2h6, setC2H6] = useState<number>(40)
  const [plotted, setPlotted] = useState(false)

  const { pH2, pCH4, pC2H6 } = useMemo(() => ppmToFractions(h2, ch4, c2h6), [h2, ch4, c2h6])

  const { x, y } = useMemo(() => logicalXY(pH2, pCH4), [pH2, pCH4])

  const toPixel = useMemo(() => logicalToPixelFactory(anchors.A, anchors.B, anchors.C), [anchors])

  const px = toPixel(x, y)
  const dot = { x: Math.round(px.x), y: Math.round(px.y) }

  return (
    <div className="w-full max-w-5xl mx-auto p-5">
      <h1 className="text-3xl font-bold mb-4">Duvals Triangle 2</h1>
      <p className="text-sm text-gray-600 mb-3">(Use after Triangle 1 indicates PD, T1, or T2. Not for D1/D2.)</p>

      {/* Inputs + Plot */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-3">
        <label className="text-sm flex flex-col">
          <span className="uppercase text-gray-500 mb-1">Hydrogen (H₂):</span>
          <input
            type="number"
            min={0}
            className="border rounded px-2 py-1"
            value={h2}
            onChange={(e) => setH2(Number.parseFloat(e.target.value || "0"))}
          />
        </label>
        <label className="text-sm flex flex-col">
          <span className="uppercase text-gray-500 mb-1">Methane (CH₄):</span>
          <input
            type="number"
            min={0}
            className="border rounded px-2 py-1"
            value={ch4}
            onChange={(e) => setCH4(Number.parseFloat(e.target.value || "0"))}
          />
        </label>
        <label className="text-sm flex flex-col">
          <span className="uppercase text-gray-500 mb-1">Ethane (C₂H₆):</span>
          <input
            type="number"
            min={0}
            className="border rounded px-2 py-1"
            value={c2h6}
            onChange={(e) => setC2H6(Number.parseFloat(e.target.value || "0"))}
          />
        </label>
        <div className="flex items-end">
          <button onClick={() => setPlotted(true)} className="px-4 py-2 border rounded shadow bg-white">
            Plot
          </button>
        </div>
      </div>

      {/* Diagnosis (placeholder until we add region polygons) */}
      <div className="mb-2 text-lg">
        Diagnosis: <span className="italic text-gray-600">— (PD / O / C / S after polygons)</span>
      </div>

      {/* Background image + overlay point */}
      <div className="relative rounded-xl shadow border overflow-hidden bg-white" style={{ width, height }}>
        <Image
          src={imgSrc || "/placeholder.svg"}
          alt="Duval's Triangle 4"
          fill
          sizes={`${width}px`}
          style={{ objectFit: "contain" }}
        />
        {plotted && (
          <>
            <div
              style={{
                position: "absolute",
                left: dot.x - 6,
                top: dot.y - 6,
                width: 12,
                height: 12,
                borderRadius: "9999px",
                background: "#0b5d1e",
                boxShadow: "0 0 0 2px white",
              }}
              title="Duval Point"
            />
            <div
              style={{
                position: "absolute",
                left: dot.x + 10,
                top: dot.y - 28,
                background: "rgba(255,255,255,0.95)",
                border: "1px solid #e5e7eb",
                borderRadius: 8,
                padding: "6px 8px",
                fontSize: 12,
                boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
              }}
            >
              <div>H₂: {(pH2 * 100).toFixed(2)}%</div>
              <div>CH₄: {(pCH4 * 100).toFixed(2)}%</div>
              <div>C₂H₆: {(pC2H6 * 100).toFixed(2)}%</div>
              <div style={{ marginTop: 4, fontWeight: 600 }}>Duval Point</div>
            </div>
          </>
        )}
      </div>

      {/* Legend matching Triangle 4 semantics */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <ul className="space-y-1">
          <Legend sw="#FFFF00" label="PD – Corona / Partial Discharges" />
          <Legend sw="#0000FF" label="O – Overheating (often T1 in Triangle 1)" />
        </ul>
        <ul className="space-y-1">
          <Legend sw="#00008B" label="C – Heating with possible carbonization (often T2)" />
          <Legend sw="#FF0000" label="S – Stray gassing" />
          <Legend sw="#FFFFFF" label="Undefined" />
          <Legend sw="#0b5d1e" label="Duval Point" round />
        </ul>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        If the point looks offset, tweak the <code>anchors</code> (A,B,C) to your image's exact corners.
      </p>
    </div>
  )
}

function Legend({ sw, label, round = false }: { sw: string; label: string; round?: boolean }) {
  return (
    <li className="flex items-center gap-2">
      <span
        style={{
          display: "inline-block",
          width: 14,
          height: 14,
          background: sw,
          borderRadius: round ? "9999px" : "2px",
          border: "1px solid #1113",
        }}
      />
      <span>{label}</span>
    </li>
  )
}
