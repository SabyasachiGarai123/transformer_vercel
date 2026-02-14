"use client"

import Image from "next/image"
import { useMemo, useState } from "react"

/**
 * DuvalTriangleImageOverlay
 *
 * Renders your Duval Triangle background image and overlays a point computed from gas inputs.
 * You can fine-tune the 3 anchor pixels (triangle corners) to match any image.
 *
 * Geometry (Triangle 1):
 *  - CH4 at the TOP vertex
 *  - C2H4 at RIGHT base vertex
 *  - C2H2 at LEFT base vertex
 *
 * Mapping (fractions 0..1):
 *   x = C2H4 + 0.5 * CH4
 *   y = H * CH4, where H = sqrt(3)/2
 */

const H = Math.sqrt(3) / 2

type Pt = { x: number; y: number }

function clamp(v: number, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v))
}

function ppmToFractions(ch4: number, c2h4: number, c2h2: number) {
  const s = Math.max(ch4 + c2h4 + c2h2, 1e-9)
  return {
    pCH4: clamp(ch4 / s),
    pC2H4: clamp(c2h4 / s),
    pC2H2: clamp(c2h2 / s),
  }
}

/** logical (x,y) in triangle space (base length=1, height=H) */
function logicalXY(pCH4: number, pC2H4: number) {
  const x = pC2H4 + 0.5 * pCH4
  const y = H * pCH4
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
    // Express (x,y) as A + u*e1 + v*e2 with:
    // x = u + 0.5*v, y = H*v ⇒ v = y/H, u = x - 0.5*v
    const v = y / H
    const u = x - 0.5 * v
    return {
      x: A.x + u * e1x + v * e2x,
      y: A.y + u * e1y + v * e2y,
    }
  }
}

export default function DuvalTriangleImageOverlay({
  width = 700,
  height = 560,
  imgSrc = "/duval1.png",
  anchors = {
    A: { x: 50, y: 600 }, // left base (C2H2) - bottom left corner
    B: { x: 650, y: 600 }, // right base (C2H4) - bottom right corner
    C: { x: 350, y: 50 }, // top (CH4) - top corner
  },
}: {
  width?: number
  height?: number
  imgSrc?: string
  anchors?: { A: Pt; B: Pt; C: Pt }
}) {
  const [ch4, setCH4] = useState<number>(20)
  const [c2h4, setC2H4] = useState<number>(30)
  const [c2h2, setC2H2] = useState<number>(40)
  const [plotted, setPlotted] = useState(false)

  const { pCH4, pC2H4, pC2H2 } = useMemo(() => ppmToFractions(ch4, c2h4, c2h2), [ch4, c2h4, c2h2])

  const { x, y } = useMemo(() => logicalXY(pCH4, pC2H4), [pCH4, pC2H4])

  // Build mapper from triangle space to pixels
  const toPixel = useMemo(() => logicalToPixelFactory(anchors.A, anchors.B, anchors.C), [anchors])

  const px = toPixel(x, y)

  // optional: round to integer pixels for crisp dot
  const dot = { x: Math.round(px.x), y: Math.round(px.y) }

  return (
    <div className="w-full max-w-5xl mx-auto p-5">
      <h1 className="text-3xl font-bold mb-4">Duvals Triangle 1</h1>

      {/* Inputs + Plot button */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-3">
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
          <span className="uppercase text-gray-500 mb-1">Ethylene (C₂H₄):</span>
          <input
            type="number"
            min={0}
            className="border rounded px-2 py-1"
            value={c2h4}
            onChange={(e) => setC2H4(Number.parseFloat(e.target.value || "0"))}
          />
        </label>
        <label className="text-sm flex flex-col">
          <span className="uppercase text-gray-500 mb-1">Acetylene (C₂H₂):</span>
          <input
            type="number"
            min={0}
            className="border rounded px-2 py-1"
            value={c2h2}
            onChange={(e) => setC2H2(Number.parseFloat(e.target.value || "0"))}
          />
        </label>
        <div className="flex items-end">
          <button onClick={() => setPlotted(true)} className="px-4 py-2 border rounded shadow bg-white">
            Plot
          </button>
        </div>
      </div>

      {/* Diagnosis line (placeholder until region polys are added) */}
      <div className="mb-2 text-lg">
        Diagnosis: <span className="italic text-gray-600">— (enable after region polygons)</span>
      </div>

      {/* Canvas: background image + overlay dot */}
      <div className="relative rounded-xl shadow border overflow-hidden bg-white" style={{ width, height }}>
        {/* Background Duval triangle image */}
        <Image
          src={imgSrc || "/placeholder.svg"}
          alt="Duval's Triangle 1"
          fill
          sizes={`${width}px`}
          style={{ objectFit: "contain" }}
        />

        {/* Overlay sample point + tooltip */}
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
                background: "#14532d", // dark green like your screenshot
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
              <div>A: {(pCH4 * 100).toFixed(2)}%</div>
              <div>B: {(pC2H4 * 100).toFixed(2)}%</div>
              <div>C: {(pC2H2 * 100).toFixed(2)}%</div>
              <div style={{ marginTop: 4, fontWeight: 600 }}>Duval Point</div>
            </div>
          </>
        )}
      </div>

      {/* Legend similar to your image */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <ul className="space-y-1">
          <Li sw="#d9d000" label="PD - Partial Discharge" />
          <Li sw="#a0c5ff" label="T1 - Thermal Fault, T < 300°C" />
          <Li sw="#002aff" label="T2 - Thermal Fault, 300°C < T < 700°C" />
          <Li sw="#00134f" label="T3 - Thermal Fault, T > 700°C" />
        </ul>
        <ul className="space-y-1">
          <Li sw="#ffbf00" label="DT - Electrical and Thermal Fault" />
          <Li sw="#001f5c" label="D2 - Discharges of High Energy (Arcing)" />
          <Li sw="#ff0000" label="D1 - Discharges of Low Energy (Sparking)" />
          <Li sw="#0b5d1e" shape label="Duval Point" />
        </ul>
      </div>

      {/* Helper text to calibrate anchors */}
      <p className="text-xs text-gray-500 mt-4">
        Tip: If the point doesn’t land exactly where you expect on your image, tweak{" "}
        <code>anchors.A / anchors.B / anchors.C</code> to the exact pixel coordinates of the triangle’s corners in{" "}
        <code>public/duval1.png</code>.
      </p>
    </div>
  )
}

function Li({ sw, label, shape = false }: { sw: string; label: string; shape?: boolean }) {
  return (
    <li className="flex items-center gap-2">
      <span
        style={{
          display: "inline-block",
          width: 14,
          height: 14,
          background: sw,
          borderRadius: shape ? "9999px" : "2px",
          border: "1px solid #1113",
        }}
      />
      <span>{label}</span>
    </li>
  )
}
