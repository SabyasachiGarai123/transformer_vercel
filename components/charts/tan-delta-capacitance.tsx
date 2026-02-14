"use client"
import { useState } from "react"
import {
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from "@/components/ui/chart"
import { Info, HelpCircle } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// Function to analyze tan delta data and provide actionable insights
function analyzeTanDeltaData(data) {
  // Find phases with concerning values
  const criticalPhases = data.filter((item) => item.value > 0.05)
  const warningPhases = data.filter((item) => item.value >= 0.02 && item.value <= 0.05)
  const healthyPhases = data.filter((item) => item.value < 0.02)

  // Find the worst phase
  const worstPhase = [...data].sort((a, b) => b.value - a.value)[0]

  // Calculate average tan delta
  const avgTanDelta = data.reduce((sum, item) => sum + item.value, 0) / data.length

  // Check for imbalance between phases
  const highVoltageValues = data.filter((item) => item.phase.includes("1")).map((item) => item.value)
  const lowVoltageValues = data.filter((item) => item.phase.includes("2")).map((item) => item.value)

  const hvAvg = highVoltageValues.reduce((sum, val) => sum + val, 0) / highVoltageValues.length
  const lvAvg = lowVoltageValues.reduce((sum, val) => sum + val, 0) / lowVoltageValues.length

  const imbalance = Math.abs(hvAvg - lvAvg) > 0.01

  return {
    criticalPhases,
    warningPhases,
    healthyPhases,
    worstPhase,
    avgTanDelta,
    imbalance,
    hvAvg,
    lvAvg,
  }
}

// Function to analyze capacitance data and provide actionable insights
function analyzeCapacitanceData(data) {
  // Get the latest month's data
  const latestData = data[data.length - 1]

  // Check for concerning deviations
  const criticalDeviations = []
  const warningDeviations = []

  if (Math.abs(latestData.deviationA) > 10) criticalDeviations.push("Phase A")
  else if (Math.abs(latestData.deviationA) > 5) warningDeviations.push("Phase A")

  if (Math.abs(latestData.deviationB) > 10) criticalDeviations.push("Phase B")
  else if (Math.abs(latestData.deviationB) > 5) warningDeviations.push("Phase B")

  if (Math.abs(latestData.deviationC) > 10) criticalDeviations.push("Phase C")
  else if (Math.abs(latestData.deviationC) > 5) warningDeviations.push("Phase C")

  // Check for trend (increasing or decreasing)
  const firstData = data[0]
  const trendA = latestData.phaseA > firstData.phaseA ? "increasing" : "decreasing"
  const trendB = latestData.phaseB > firstData.phaseB ? "increasing" : "decreasing"
  const trendC = latestData.phaseC > firstData.phaseC ? "increasing" : "decreasing"

  // Calculate rate of change (% per month)
  const monthsElapsed = data.length - 1
  const rateOfChangeA = (((latestData.phaseA - firstData.phaseA) / firstData.phaseA) * 100) / monthsElapsed
  const rateOfChangeB = (((latestData.phaseB - firstData.phaseB) / firstData.phaseB) * 100) / monthsElapsed
  const rateOfChangeC = (((latestData.phaseC - firstData.phaseC) / firstData.phaseC) * 100) / monthsElapsed

  return {
    criticalDeviations,
    warningDeviations,
    trends: { A: trendA, B: trendB, C: trendC },
    rateOfChange: { A: rateOfChangeA, B: rateOfChangeB, C: rateOfChangeC },
  }
}

// ATR-1 specific data
const atr1TanDeltaData = [
  { phase: "R", value: 0.45, fullName: "Phase R", status: "Normal", action: "No action required" },
  { phase: "Y", value: 0.67, fullName: "Phase Y", status: "Normal", action: "Routine monitoring" },
  { phase: "B", value: 0.79, fullName: "Phase B", status: "Slightly High", action: "Monitor trend, retest in 1 month" },
]

const atr1CapacitanceData = [
  { phase: "R", value: 285, fullName: "Phase R", status: "Within Limit", action: "No action needed" },
  { phase: "Y", value: 298, fullName: "Phase Y", status: "Within Limit", action: "Routine monitoring" },
  { phase: "B", value: 312, fullName: "Phase B", status: "Within Limit", action: "Routine monitoring" },
]

const atr1IRData = [
  { phase: "R", value: 480, fullName: "Phase R", status: "Within Limit", action: "No action needed" },
  { phase: "Y", value: 390, fullName: "Phase Y", status: "Slightly Low", action: "Drying recommended; retest soon" },
  { phase: "B", value: 250, fullName: "Phase B", status: "Below Limit", action: "Immediate insulation checkup" },
]

// Function to get status color for ATR-1 data
const getATR1StatusColor = (status) => {
  if (status === "Normal" || status === "Within Limit") return "text-green-500"
  if (status === "Slightly High" || status === "Slightly Low") return "text-orange-500"
  if (status === "Below Limit") return "text-red-500"
  return "text-gray-500"
}

// Tan Delta data remains unchanged
const tanDeltaData = [
  { phase: "A1", value: 0.0035, fullName: "Phase A - HV" },
  { phase: "A2", value: 0.042, fullName: "Phase A - LV" },
  { phase: "B1", value: 0.0028, fullName: "Phase B - HV" },
  { phase: "B2", value: 0.031, fullName: "Phase B - LV" },
  { phase: "C1", value: 0.039, fullName: "Phase C - HV" },
  { phase: "C2", value: 0.045, fullName: "Phase C - LV" },
]

// Original capacitance data
const rawCapacitanceData = [
  { date: "Jan", phaseA: 245, phaseB: 240, phaseC: 242 },
  { date: "Feb", phaseA: 246, phaseB: 241, phaseC: 243 },
  { date: "Mar", phaseA: 247, phaseB: 242, phaseC: 244 },
  { date: "Apr", phaseA: 248, phaseB: 243, phaseC: 245 },
  { date: "May", phaseA: 249, phaseB: 244, phaseC: 246 },
  { date: "Jun", phaseA: 250, phaseB: 245, phaseC: 247 },
  { date: "Jul", phaseA: 251, phaseB: 246, phaseC: 248 },
  { date: "Aug", phaseA: 252, phaseB: 247, phaseC: 249 },
  { date: "Sep", phaseA: 253, phaseB: 248, phaseC: 250 },
  { date: "Oct", phaseA: 254, phaseB: 249, phaseC: 251 },
  { date: "Nov", phaseA: 255, phaseB: 250, phaseC: 252 },
  { date: "Dec", phaseA: 256, phaseB: 251, phaseC: 253 },
]

// Calculate baseline values (January values)
const baselineA = rawCapacitanceData[0].phaseA
const baselineB = rawCapacitanceData[0].phaseB
const baselineC = rawCapacitanceData[0].phaseC

// Enhanced capacitance data with deviation calculations
const capacitanceData = rawCapacitanceData.map((item) => {
  const deviationA = ((item.phaseA - baselineA) / baselineA) * 100
  const deviationB = ((item.phaseB - baselineB) / baselineB) * 100
  const deviationC = ((item.phaseC - baselineC) / baselineC) * 100

  return {
    ...item,
    deviationA: Number.parseFloat(deviationA.toFixed(2)),
    deviationB: Number.parseFloat(deviationB.toFixed(2)),
    deviationC: Number.parseFloat(deviationC.toFixed(2)),
    statusA: getDeviationStatus(deviationA),
    statusB: getDeviationStatus(deviationB),
    statusC: getDeviationStatus(deviationC),
  }
})

// Function to determine status based on deviation percentage
function getDeviationStatus(deviation) {
  const absDeviation = Math.abs(deviation)
  if (absDeviation < 5) return { condition: "Good", color: "text-green-500" }
  if (absDeviation < 10) return { condition: "Alert", color: "text-orange-500" }
  return { condition: "Critical", color: "text-red-500" }
}

// Function to get condition based on tan delta value
const getTanDeltaCondition = (value) => {
  if (value < 0.005) return { condition: "Good", color: "text-green-500" }
  if (value < 0.05) return { condition: "Alert", color: "text-orange-500" }
  return { condition: "Critical", color: "text-red-500" }
}

export function TanDeltaCapacitance({ selectedTransformer = "ATR-1" }) {
  const [activeTab, setActiveTab] = useState("tanDelta")
  const isATR1 = selectedTransformer === "ATR-1"

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className={`grid w-full ${isATR1 ? "grid-cols-3" : "grid-cols-2"}`}>
        <TabsTrigger value="tanDelta">Tan Delta</TabsTrigger>
        <TabsTrigger value="capacitance">Capacitance</TabsTrigger>
        {isATR1 && <TabsTrigger value="ir">IR</TabsTrigger>}
      </TabsList>

      <TabsContent value="tanDelta" className="pt-4">
        <div className="flex justify-between items-start mb-2">
          <div className="text-xs text-muted-foreground flex items-start gap-1">
            <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Tan Delta measures insulation quality for each phase</span>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <button className="inline-flex">
                <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              className="w-[400px] p-4 text-sm fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              side="top"
              align="center"
              sideOffset={0}
            >
              <h4 className="font-medium mb-3 text-base">Key Insights</h4>
              <div className="space-y-3">
                {isATR1 ? (
                  <>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-red-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">!</span>
                      </div>
                      <div>
                        <p className="font-medium">Phase B slightly high (0.79)</p>
                        <p className="text-muted-foreground">Monitor trend, retest in 1 month</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-green-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">✓</span>
                      </div>
                      <div>
                        <p className="font-medium">Phases R and Y are normal</p>
                        <p className="text-muted-foreground">No immediate action required</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-red-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">!</span>
                      </div>
                      <div>
                        <p className="font-medium">Phase C - LV has highest risk (0.045)</p>
                        <p className="text-muted-foreground">
                          Indicates moderate insulation aging, requires monitoring
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-orange-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">⚠</span>
                      </div>
                      <div>
                        <p className="font-medium">HV/LV Imbalance</p>
                        <p className="text-muted-foreground">
                          HV avg: 0.015, LV avg: 0.039 - May indicate uneven aging
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-green-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">✓</span>
                      </div>
                      <div>
                        <p className="font-medium">Phases A1 and B1 are healthy</p>
                        <p className="text-muted-foreground">Values below 0.005 indicate good insulation condition</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              data={isATR1 ? atr1TanDeltaData : tanDeltaData}
              margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
            >
              <PolarGrid />
              <PolarAngleAxis dataKey="phase" />
              <Radar
                name="Tan Delta"
                dataKey="value"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.5}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    const condition = getTanDeltaCondition(data.value)
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Phase</span>
                            <span className="font-bold text-muted-foreground">{data.fullName}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Tan Delta</span>
                            <span className="font-bold">{data.value.toFixed(3)}</span>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Insulation Condition</span>
                            <span className={`font-bold ${isATR1 ? getATR1StatusColor(data.status) : condition.color}`}>
                              {isATR1 ? data.status : condition.condition}
                              {!isATR1 && condition.condition === "Good" && " (healthy insulation)"}
                              {!isATR1 && condition.condition === "Alert" && " (monitor regularly)"}
                              {!isATR1 && condition.condition === "Critical" && " (needs attention)"}
                            </span>
                          </div>
                          {isATR1 && (
                            <div className="flex flex-col col-span-2">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Action</span>
                              <span className="font-bold text-muted-foreground text-xs">{data.action}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        {!isATR1 && (
          <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
            <div className="flex items-center justify-center gap-1">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>Good (&lt;0.005)</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span>Alert (0.02-0.05)</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              <span>Critical (&gt;0.05)</span>
            </div>
          </div>
        )}
      </TabsContent>

      <TabsContent value="capacitance" className="pt-4">
        <div className="flex justify-between items-start mb-2">
          <div className="text-xs text-muted-foreground flex items-start gap-1">
            <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Capacitance trends and deviation from baseline (Jan)</span>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <button className="inline-flex">
                <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              className="w-[400px] p-4 text-sm fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              side="top"
              align="center"
              sideOffset={0}
            >
              <h4 className="font-medium mb-3 text-base">Key Insights</h4>
              <div className="space-y-3">
                {isATR1 ? (
                  <>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-green-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">✓</span>
                      </div>
                      <div>
                        <p className="font-medium">All phases within acceptable limits</p>
                        <p className="text-muted-foreground">No immediate action required</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-blue-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">i</span>
                      </div>
                      <div>
                        <p className="font-medium">Routine monitoring recommended</p>
                        <p className="text-muted-foreground">Phases Y and B require routine monitoring</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-green-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">✓</span>
                      </div>
                      <div>
                        <p className="font-medium">All phases within normal range</p>
                        <p className="text-muted-foreground">Deviations less than 5% from baseline (Jan values)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-blue-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">i</span>
                      </div>
                      <div>
                        <p className="font-medium">Consistent upward trend</p>
                        <p className="text-muted-foreground">
                          All phases increasing at ~0.4% per month, within normal limits
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="h-4 w-4 rounded-full bg-orange-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <span className="text-white text-[8px]">⚠</span>
                      </div>
                      <div>
                        <p className="font-medium">Monitor for 5% threshold</p>
                        <p className="text-muted-foreground">
                          Current max deviation: 4.5% (Dec) - approaching alert level
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <div className="h-[250px]">
          {isATR1 ? (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={atr1CapacitanceData} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                <PolarGrid />
                <PolarAngleAxis dataKey="phase" />
                <Radar
                  name="Capacitance"
                  dataKey="value"
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2))"
                  fillOpacity={0.5}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Phase</span>
                              <span className="font-bold text-muted-foreground">{data.fullName}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Capacitance</span>
                              <span className="font-bold">{data.value} nF</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                              <span className={`font-bold ${getATR1StatusColor(data.status)}`}>{data.status}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Action</span>
                              <span className="font-bold text-muted-foreground text-xs">{data.action}</span>
                            </div>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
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
                <LineChart data={capacitanceData} margin={{ top: 20, right: 10, bottom: 10, left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" />
                  <YAxis
                    domain={[235, 260]}
                    label={{ value: "Capacitance (pF)", angle: -90, position: "insideLeft", offset: 0, fontSize: 12 }}
                  />
                  {/* Add reference lines for deviation thresholds */}
                  <ReferenceLine
                    y={baselineA * 1.05}
                    stroke="#f97316"
                    strokeDasharray="3 3"
                    label={{ value: "+5% (A)", position: "right", fontSize: 10, fill: "#f97316" }}
                  />
                  <ReferenceLine
                    y={baselineA * 1.1}
                    stroke="#ef4444"
                    strokeDasharray="3 3"
                    label={{ value: "+10% (A)", position: "right", fontSize: 10, fill: "#ef4444" }}
                  />
                  <ChartTooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border bg-background p-2 shadow-sm">
                            <div className="mb-2 font-medium">{label}</div>
                            {payload.map((entry, index) => {
                              const dataKey = entry.dataKey
                              const phaseChar = dataKey.slice(-1)
                              const deviationKey = `deviation${phaseChar}`
                              const statusKey = `status${phaseChar}`
                              const deviation = payload[0].payload[deviationKey]
                              const status = payload[0].payload[statusKey]
                              return (
                                <div key={`item-${index}`} className="flex flex-col mb-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-1">
                                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                                      <span>{entry.name}: </span>
                                    </div>
                                    <span className="font-medium">{entry.value} pF</span>
                                  </div>
                                  <div className="flex items-center justify-between gap-2 pl-3">
                                    <span className="text-xs">Deviation from baseline:</span>
                                    <span className={`text-xs font-medium ${status.color}`}>
                                      {deviation > 0 ? "+" : ""}
                                      {deviation}%
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between gap-2 pl-3">
                                    <span className="text-xs">Status:</span>
                                    <span className={`text-xs font-medium ${status.color}`}>{status.condition}</span>
                                  </div>
                                </div>
                              )
                            })}
                            <div className="mt-2 text-xs text-muted-foreground">Baseline: January values</div>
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
                    activeDot={{
                      r: 6,
                      style: {
                        fill: (props) => {
                          const status = props.payload.statusA.condition
                          if (status === "Critical") return "#ef4444"
                          if (status === "Alert") return "#f97316"
                          return "#22c55e"
                        },
                        opacity: 0.8,
                      },
                    }}
                    style={{ stroke: "var(--color-phaseA)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="phaseB"
                    strokeWidth={2}
                    activeDot={{
                      r: 6,
                      style: {
                        fill: (props) => {
                          const status = props.payload.statusB.condition
                          if (status === "Critical") return "#ef4444"
                          if (status === "Alert") return "#f97316"
                          return "#22c55e"
                        },
                        opacity: 0.8,
                      },
                    }}
                    style={{ stroke: "var(--color-phaseB)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="phaseC"
                    strokeWidth={2}
                    activeDot={{
                      r: 6,
                      style: {
                        fill: (props) => {
                          const status = props.payload.statusC.condition
                          if (status === "Critical") return "#ef4444"
                          if (status === "Alert") return "#f97316"
                          return "#22c55e"
                        },
                        opacity: 0.8,
                      },
                    }}
                    style={{ stroke: "var(--color-phaseC)" }}
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          )}
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
          <div className="flex items-center justify-center gap-1">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span>Good (&lt;5% deviation)</span>
          </div>
          <div className="flex items-center justify-center gap-1">
            <div className="h-2 w-2 rounded-full bg-orange-500"></div>
            <span>Alert (5-10% deviation)</span>
          </div>
          <div className="flex items-center justify-center gap-1">
            <div className="h-2 w-2 rounded-full bg-red-500"></div>
            <span>Critical (&gt;10% deviation)</span>
          </div>
        </div>
      </TabsContent>
      {isATR1 && (
        <TabsContent value="ir" className="pt-4">
          <div className="flex justify-between items-start mb-2">
            <div className="text-xs text-muted-foreground flex items-start gap-1">
              <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
              <span>Insulation Resistance values for each phase</span>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button className="inline-flex">
                  <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                </button>
              </PopoverTrigger>
              <PopoverContent
                className="w-[400px] p-4 text-sm fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                side="top"
                align="center"
                sideOffset={0}
              >
                <h4 className="font-medium mb-3 text-base">Key Insights</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="h-4 w-4 rounded-full bg-red-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <span className="text-white text-[8px]">!</span>
                    </div>
                    <div>
                      <p className="font-medium">Phase B below acceptable limit (250 GΩ)</p>
                      <p className="text-muted-foreground">Immediate insulation checkup required</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="h-4 w-4 rounded-full bg-orange-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <span className="text-white text-[8px]">⚠</span>
                    </div>
                    <div>
                      <p className="font-medium">Phase Y slightly low (390 GΩ)</p>
                      <p className="text-muted-foreground">Drying recommended and retest soon</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="h-4 w-4 rounded-full bg-green-500 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <span className="text-white text-[8px]">✓</span>
                    </div>
                    <div>
                      <p className="font-medium">Phase R within acceptable limits (480 GΩ)</p>
                      <p className="text-muted-foreground">No immediate action required</p>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={atr1IRData} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                <PolarGrid />
                <PolarAngleAxis dataKey="phase" />
                <Radar
                  name="IR Value"
                  dataKey="value"
                  stroke="hsl(var(--chart-3))"
                  fill="hsl(var(--chart-3))"
                  fillOpacity={0.5}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Phase</span>
                              <span className="font-bold text-muted-foreground">{data.fullName}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">IR Value</span>
                              <span className="font-bold">{data.value} GΩ</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                              <span className={`font-bold ${getATR1StatusColor(data.status)}`}>{data.status}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Action</span>
                              <span className="font-bold text-muted-foreground text-xs">{data.action}</span>
                            </div>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
            <div className="flex items-center justify-center gap-1">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>Within Limit</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span>Slightly Low</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              <span>Below Limit</span>
            </div>
          </div>
        </TabsContent>
      )}
    </Tabs>
  )
}
