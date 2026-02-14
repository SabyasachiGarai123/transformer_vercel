"use client"

import { useState } from "react"
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis, // Added ZAxis import
  ReferenceLine,
} from "recharts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
import { Info, HelpCircle } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// Generate scatter plot data
const generateScatterData = () => {
  const data = []
  for (let i = 0; i < 50; i++) {
    const x = Math.random() * 100
    const y = Math.random() * 100
    const size = Math.random() * 10 + 5

    let status = "normal"
    if (x > 70 && y > 70) status = "critical"
    else if (x > 50 || y > 50) status = "warning"

    data.push({ x, y, size, status })
  }
  return data
}

// Generate intensity data
const generateIntensityData = () => {
  const data = []
  for (let i = 0; i < 24; i++) {
    data.push({
      hour: i,
      phaseA: Math.floor(Math.random() * 50),
      phaseB: Math.floor(Math.random() * 50),
      phaseC: Math.floor(Math.random() * 50),
    })
  }
  return data
}

const scatterData = generateScatterData()
const intensityData = generateIntensityData()

export function BushingPDMonitoring() {
  const [activeTab, setActiveTab] = useState("scatter")

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="scatter">PD Distribution</TabsTrigger>
        <TabsTrigger value="intensity">PD Intensity</TabsTrigger>
      </TabsList>
      <TabsContent value="scatter" className="pt-4">
        <div className="flex justify-between items-start mb-2">
          <div className="text-xs text-muted-foreground flex items-start gap-1">
            <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Shows where and how strong partial discharges occur in bushings</span>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <button className="inline-flex">
                <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-3 text-xs">
              <h4 className="font-medium mb-1">Understanding Bushing PD</h4>
              <p className="mb-2">This chart shows electrical discharges (sparks) in transformer bushings:</p>
              <ul className="space-y-1 list-disc pl-4 mb-2">
                <li>
                  <strong>Phase Angle (°)</strong>: Shows when in the AC cycle the discharge happens (0-360°)
                </li>
                <li>
                  <strong>Magnitude (pC)</strong>: Shows how strong the discharge is (picocoulombs)
                </li>
                <li>
                  <strong>Status</strong>: Indicates if the discharge level is concerning
                </li>
              </ul>
              <div className="grid grid-cols-3 gap-1 mt-2">
                <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded text-center">
                  <div className="font-medium">&lt;30 pC</div>
                  <div className="text-green-700 dark:text-green-400">Normal</div>
                </div>
                <div className="bg-orange-100 dark:bg-orange-900/30 p-1 rounded text-center">
                  <div className="font-medium">30-70 pC</div>
                  <div className="text-orange-700 dark:text-orange-400">Warning</div>
                </div>
                <div className="bg-red-100 dark:bg-red-900/30 p-1 rounded text-center">
                  <div className="font-medium">&gt;70 pC</div>
                  <div className="text-red-700 dark:text-red-400">Critical</div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="x"
                name="Phase Angle"
                unit="°"
                label={{ value: "Phase Angle (°)", position: "insideBottom", offset: -10 }}
              />
              <YAxis
                type="number"
                dataKey="y"
                name="Magnitude"
                unit="pC"
                label={{ value: "Magnitude (pC)", angle: -90, position: "insideLeft" }}
              />
              <ReferenceLine y={30} stroke="#f59e0b" strokeDasharray="3 3" />
              <ReferenceLine y={70} stroke="#ef4444" strokeDasharray="3 3" />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Phase Angle</span>
                            <span className="font-bold text-muted-foreground">{data.x.toFixed(1)}°</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Magnitude</span>
                            <span className="font-bold">{data.y.toFixed(1)} pC</span>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                            <span
                              className={`font-bold ${
                                data.status === "normal"
                                  ? "text-green-500"
                                  : data.status === "warning"
                                    ? "text-orange-500"
                                    : "text-red-500"
                              }`}
                            >
                              {data.status.charAt(0).toUpperCase() + data.status.slice(1)}
                            </span>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">What This Means</span>
                            <span className="text-muted-foreground">
                              {data.status === "normal" &&
                                `Discharge at ${data.x.toFixed(1)}° with strength ${data.y.toFixed(1)} pC is within normal limits.`}
                              {data.status === "warning" &&
                                `Moderate discharge detected. Monitor this bushing closely.`}
                              {data.status === "critical" &&
                                `High discharge detected. Immediate inspection recommended.`}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <ZAxis type="number" dataKey="size" range={[20, 400]} />
              <Scatter
                name="PD Events"
                data={scatterData}
                fill="#8884d8"
                shape={(props) => {
                  const { cx, cy, payload } = props
                  const { status } = payload

                  let color = "rgb(34 197 94)" // green-500
                  if (status === "warning") color = "rgb(249 115 22)" // orange-500
                  if (status === "critical") color = "rgb(239 68 68)" // red-500

                  return <circle cx={cx} cy={cy} r={4} fill={color} fillOpacity={0.7} stroke={color} strokeWidth={1} />
                }}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-green-500"></div>
            <span>Normal (&lt;30 pC)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-orange-500"></div>
            <span>Warning (30-70 pC)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-red-500"></div>
            <span>Critical (&gt;70 pC)</span>
          </div>
        </div>
      </TabsContent>
      <TabsContent value="intensity" className="pt-4">
        <div className="flex justify-between items-start mb-2">
          <div className="text-xs text-muted-foreground flex items-start gap-1">
            <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Shows discharge intensity over time for each phase</span>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <button className="inline-flex">
                <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-3 text-xs">
              <h4 className="font-medium mb-1">Understanding PD Intensity</h4>
              <p className="mb-2">
                This chart shows how discharge intensity changes throughout the day for each phase (A, B, C) of the
                transformer.
              </p>
              <p>
                <strong>What to look for:</strong> Consistent low values are good. Sudden spikes or steady increases may
                indicate developing problems in the bushing insulation.
              </p>
            </PopoverContent>
          </Popover>
        </div>
        <div className="h-[250px]">
          <ChartContainer
            config={{
              phaseA: {
                label: "Phase A",
                color: "hsl(var(--chart-1))",
              },
              phaseB: {
                label: "Phase B",
                color: "hsl(var(--chart-2))",
              },
              phaseC: {
                label: "Phase C",
                color: "hsl(var(--chart-3))",
              },
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={intensityData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" name="Hour" label={{ value: "Hour", position: "insideBottom", offset: -5 }} />
                <YAxis name="Intensity" label={{ value: "Intensity (pC)", angle: -90, position: "insideLeft" }} />
                <ReferenceLine y={30} stroke="#f59e0b" strokeDasharray="3 3" />
                <ReferenceLine y={70} stroke="#ef4444" strokeDasharray="3 3" />
                <ChartTooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="mb-2 font-medium">Hour: {label}:00</div>
                          {payload.map((entry, index) => (
                            <div key={`item-${index}`} className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1">
                                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                                <span>{entry.name}: </span>
                              </div>
                              <span className="font-medium">{entry.value} pC</span>
                            </div>
                          ))}
                          <div className="mt-2 text-xs text-muted-foreground">Values below 30 pC are normal</div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="phaseA"
                  strokeWidth={2}
                  activeDot={{ r: 6, style: { fill: "var(--color-phaseA)", opacity: 0.8 } }}
                  style={{ stroke: "var(--color-phaseA)" }}
                />
                <Line
                  type="monotone"
                  dataKey="phaseB"
                  strokeWidth={2}
                  activeDot={{ r: 6, style: { fill: "var(--color-phaseB)", opacity: 0.8 } }}
                  style={{ stroke: "var(--color-phaseB)" }}
                />
                <Line
                  type="monotone"
                  dataKey="phaseC"
                  strokeWidth={2}
                  activeDot={{ r: 6, style: { fill: "var(--color-phaseC)", opacity: 0.8 } }}
                  style={{ stroke: "var(--color-phaseC)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </TabsContent>
    </Tabs>
  )
}
