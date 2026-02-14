"use client"

import { useState, useMemo } from "react"
import { CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine, Line, LineChart } from "recharts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Info } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useTheme } from "next-themes"

// ATR-1 specific PD data
const atr1PDOilData = [
  { time: "6:00", hour: 6, totalPD: 450, condition: "Normal", interpretation: "No active partial discharge detected" },
  {
    time: "9:00",
    hour: 9,
    totalPD: 980,
    condition: "Caution",
    interpretation: "Possible localized PD; monitor frequently",
  },
  {
    time: "12:00",
    hour: 12,
    totalPD: 2750,
    condition: "Critical",
    interpretation: "Severe discharge; immediate action recommended",
  },
  {
    time: "15:00",
    hour: 15,
    totalPD: 3250,
    condition: "Critical",
    interpretation: "Severe discharge; immediate action recommended",
  },
  {
    time: "18:00",
    hour: 18,
    totalPD: 890,
    condition: "Caution",
    interpretation: "Possible localized PD; monitor frequently",
  },
  {
    time: "21:00",
    hour: 21,
    totalPD: 610,
    condition: "Caution",
    interpretation: "Possible localized PD; monitor frequently",
  },
  { time: "0:00", hour: 24, totalPD: 480, condition: "Normal", interpretation: "No active partial discharge detected" },
]

const atr1PDBushingData = [
  { time: "6:00", hour: 6, totalPD: 160, condition: "Normal", interpretation: "No abnormal activity in bushing" },
  {
    time: "9:00",
    hour: 9,
    totalPD: 230,
    condition: "Normal",
    interpretation: "Slight increase, but within acceptable range",
  },
  {
    time: "12:00",
    hour: 12,
    totalPD: 410,
    condition: "Caution",
    interpretation: "Mild PD observed; recommend closer monitoring",
  },
  {
    time: "15:00",
    hour: 15,
    totalPD: 690,
    condition: "Warning",
    interpretation: "Elevated PD; schedule diagnostic inspection soon",
  },
  {
    time: "18:00",
    hour: 18,
    totalPD: 1020,
    condition: "Critical",
    interpretation: "High PD activity; urgent testing required",
  },
  {
    time: "21:00",
    hour: 21,
    totalPD: 780,
    condition: "Critical",
    interpretation: "Persistent PD; investigate insulation or connection",
  },
  {
    time: "0:00",
    hour: 24,
    totalPD: 920,
    condition: "Critical",
    interpretation: "Continuous high PD levels; risk of failure",
  },
]

// ATR-3 specific PD data
const atr3PDOilData = [
  {
    time: "6:00",
    hour: 6,
    totalPD: 50,
    condition: "Very Low",
    interpretation: "No significant PD; insulation is healthy.",
  },
  {
    time: "9:00",
    hour: 9,
    totalPD: 300,
    condition: "Low",
    interpretation: "Low PD; acceptable, but monitor for rising trends.",
  },
  {
    time: "12:00",
    hour: 12,
    totalPD: 750,
    condition: "Moderate",
    interpretation: "Noticeable PD; schedule periodic testing and evaluate sources.",
  },
  {
    time: "15:00",
    hour: 15,
    totalPD: 2000,
    condition: "High",
    interpretation: "Abnormal PD levels; plan for detailed diagnostic testing.",
  },
  {
    time: "18:00",
    hour: 18,
    totalPD: 4000,
    condition: "Very High",
    interpretation: "Critical PD; immediate investigation and corrective action needed.",
  },
  {
    time: "21:00",
    hour: 21,
    totalPD: 1500,
    condition: "High",
    interpretation: "Abnormal PD levels; plan for detailed diagnostic testing.",
  },
  {
    time: "0:00",
    hour: 24,
    totalPD: 800,
    condition: "Moderate",
    interpretation: "Noticeable PD; schedule periodic testing and evaluate sources.",
  },
]

const atr3PDBushingData = [
  { time: "6:00", hour: 6, totalPD: 247.93, condition: "Caution", interpretation: "Minor discharges; monitor trends" },
  { time: "9:00", hour: 9, totalPD: 258.07, condition: "Caution", interpretation: "Minor discharges; monitor trends" },
  {
    time: "12:00",
    hour: 12,
    totalPD: 1091.57,
    condition: "Severe",
    interpretation: "Severe fault; immediate shutdown recommended",
  },
  {
    time: "15:00",
    hour: 15,
    totalPD: 775.38,
    condition: "Critical",
    interpretation: "Significant PD; schedule inspection",
  },
  {
    time: "18:00",
    hour: 18,
    totalPD: 707.03,
    condition: "Critical",
    interpretation: "Significant PD; schedule inspection",
  },
  {
    time: "21:00",
    hour: 21,
    totalPD: 382.27,
    condition: "Caution",
    interpretation: "Minor discharges; monitor trends",
  },
  {
    time: "0:00",
    hour: 24,
    totalPD: 881.64,
    condition: "Critical",
    interpretation: "Significant PD; schedule inspection",
  },
]

// Generate 24-hour PD data
const generate24HourPDData = () => {
  const data = []

  // Base pattern with morning and evening peaks
  const basePattern = [30, 28, 25, 22, 20, 25, 35, 45, 55, 50, 45, 40, 42, 45, 48, 52, 58, 65, 60, 55, 50, 45, 40, 35]

  // Add some randomness to the base pattern
  for (let hour = 0; hour < 24; hour++) {
    const baseValue = basePattern[hour]
    const randomFactor = Math.random() * 15 - 7.5 // -7.5 to +7.5

    const totalValue = Math.max(5, Math.min(95, baseValue + randomFactor))

    // Calculate values for each intensity level
    const lowIntensity = Math.min(30, totalValue)
    const mediumIntensity = totalValue > 30 ? Math.min(totalValue - lowIntensity, 40) : 0
    const highIntensity = totalValue > 70 ? totalValue - 70 : 0

    // Create data point
    data.push({
      hour,
      time: `${hour}:00`,
      totalPD: totalValue,
      lowPD: lowIntensity,
      mediumPD: mediumIntensity,
      highPD: highIntensity,
      // Add a flag for peak values (top 20% of values)
      isPeak: totalValue > 60,
    })
  }

  return data
}

// Calculate moving average
const calculateMovingAverage = (data, field, window = 3) => {
  return data.map((point, index) => {
    let sum = 0
    let count = 0

    // Look back window/2 and forward window/2
    for (
      let i = Math.max(0, index - Math.floor(window / 2));
      i <= Math.min(data.length - 1, index + Math.floor(window / 2));
      i++
    ) {
      sum += data[i][field]
      count++
    }

    return {
      ...point,
      [`${field}MA`]: sum / count,
    }
  })
}

export default function PDMonitoring({ selectedTransformer = "ATR-1" }) {
  const [activeTab, setActiveTab] = useState("trend")
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const [pdType, setPdType] = useState("oil")

  // Generate and process the 24-hour PD data
  const pdTrendData = useMemo(() => {
    const rawData = generate24HourPDData()
    return calculateMovingAverage(rawData, "totalPD")
  }, [])

  // Function to get severity level based on pC value
  const getSeverityLevel = (pcValue) => {
    if (pcValue < 30) return { level: "Low", color: "text-green-500" }
    if (pcValue < 70) return { level: "Medium", color: "text-orange-500" }
    return { level: "High", color: "text-red-500" }
  }

  // Theme-aware colors
  const axisColor = isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.5)"
  const axisTickColor = isDark ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.7)"
  const gridColor = isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"
  const chartLineColor = isDark ? "#a78bfa" : "#8884d8" // Brighter purple in dark mode

  // Get the appropriate data based on transformer and PD type
  const getTrendData = () => {
    if (selectedTransformer === "ATR-1") {
      return pdType === "oil" ? atr1PDOilData : atr1PDBushingData
    } else if (selectedTransformer === "ATR-3") {
      return pdType === "oil" ? atr3PDOilData : atr3PDBushingData
    }
    return pdTrendData // Default data for other transformers
  }

  const currentTrendData = getTrendData()

  return (
    <>
      {/* PD Type Selection for ATR-1 and ATR-3 */}
      {(selectedTransformer === "ATR-1" || selectedTransformer === "ATR-3") && (
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setPdType("oil")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              pdType === "oil"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            }`}
          >
            PD Oil
          </button>
          <button
            onClick={() => setPdType("bushing")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              pdType === "bushing"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            }`}
          >
            PD Bushing
          </button>
        </div>
      )}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-1">
          <TabsTrigger value="trend">PD Trend</TabsTrigger>
        </TabsList>

        {/* PD Trend Tab - Single Line Only */}
        <TabsContent value="trend" className="pt-4">
          <Card className="border-0 shadow-none">
            <CardHeader className="p-0 pb-4">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-base">
                    {selectedTransformer === "ATR-1" || selectedTransformer === "ATR-3"
                      ? `Partial Discharge ${pdType === "oil" ? "Oil" : "Bushing"} Trend Over 24 Hours`
                      : "Partial Discharge Intensity Trend Over 24 Hours"}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Monitoring transformer partial discharge activity
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className={`h-[300px] rounded-lg p-4 border ${isDark ? "bg-slate-800/50" : ""}`}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={currentTrendData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
                    style={{ backgroundColor: isDark ? "rgba(15, 23, 42, 0.3)" : "transparent" }}
                  >
                    <defs>
                      <linearGradient id="pdTrendGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isDark ? "#a78bfa" : "#8884d8"} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={isDark ? "#a78bfa" : "#8884d8"} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="time" stroke={axisColor} tick={{ fill: axisTickColor }} />
                    <YAxis
                      stroke={axisColor}
                      tick={{ fill: axisTickColor }}
                      label={{
                        value: "PD Intensity (pC)",
                        angle: -90,
                        position: "insideLeft",
                        fill: axisTickColor,
                        style: { textShadow: isDark ? "0 0 3px rgba(0,0,0,0.8)" : "none" },
                      }}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload

                          if (selectedTransformer === "ATR-1" || selectedTransformer === "ATR-3") {
                            return (
                              <div
                                className={`rounded-lg border p-2 shadow-lg ${
                                  isDark ? "bg-slate-900 border-slate-700" : "bg-white border-gray-200"
                                }`}
                              >
                                <div className="grid gap-2">
                                  <div className="flex flex-col">
                                    <span
                                      className={`text-[0.70rem] uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
                                    >
                                      Time
                                    </span>
                                    <span className={`font-bold ${isDark ? "text-white" : "text-gray-800"}`}>
                                      {data.time}
                                    </span>
                                  </div>
                                  <div className="flex flex-col">
                                    <span
                                      className={`text-[0.70rem] uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
                                    >
                                      PD Level
                                    </span>
                                    <span className={`font-bold ${isDark ? "text-white" : "text-gray-800"}`}>
                                      {data.totalPD} pC
                                    </span>
                                  </div>
                                  <div className="flex flex-col">
                                    <span
                                      className={`text-[0.70rem] uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
                                    >
                                      Condition
                                    </span>
                                    <span
                                      className={`font-bold ${
                                        data.condition === "Normal" ||
                                        data.condition === "Very Low" ||
                                        data.condition === "Low"
                                          ? "text-green-500"
                                          : data.condition === "Caution" || data.condition === "Moderate"
                                            ? "text-orange-500"
                                            : data.condition === "Warning" || data.condition === "High"
                                              ? "text-yellow-500"
                                              : data.condition === "Severe" || data.condition === "Very High"
                                                ? "text-red-600"
                                                : "text-red-500"
                                      }`}
                                    >
                                      {data.condition}
                                    </span>
                                  </div>
                                  <div className="flex flex-col">
                                    <span
                                      className={`text-[0.70rem] uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
                                    >
                                      Interpretation
                                    </span>
                                    <span className={`text-xs ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                                      {data.interpretation}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )
                          }

                          const severity = getSeverityLevel(data.totalPDMA || data.totalPD)
                          return (
                            <div
                              className={`rounded-lg border p-2 shadow-lg ${
                                isDark ? "bg-slate-900 border-slate-700" : "bg-white border-gray-200"
                              }`}
                            >
                              <div className="grid gap-2">
                                <div className="flex flex-col">
                                  <span
                                    className={`text-[0.70rem] uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
                                  >
                                    Time
                                  </span>
                                  <span className={`font-bold ${isDark ? "text-white" : "text-gray-800"}`}>
                                    {data.time}
                                  </span>
                                </div>
                                <div className="flex flex-col">
                                  <span
                                    className={`text-[0.70rem] uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
                                  >
                                    PD Intensity
                                  </span>
                                  <span className={`font-bold ${isDark ? "text-white" : "text-gray-800"}`}>
                                    {(data.totalPDMA || data.totalPD).toFixed(1)} pC
                                  </span>
                                </div>
                                <div className="flex flex-col">
                                  <span
                                    className={`text-[0.70rem] uppercase ${isDark ? "text-gray-400" : "text-gray-400"}`}
                                  >
                                    Status
                                  </span>
                                  <span className={`font-bold ${severity.color}`}>{severity.level} Intensity</span>
                                </div>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    {/* Normal threshold line (green) */}
                    <ReferenceLine
                      y={30}
                      stroke={isDark ? "#22c55e" : "#10b981"}
                      strokeWidth={2}
                      strokeDasharray="3 3"
                    />
                    {/* Warning threshold line (orange) */}
                    <ReferenceLine
                      y={70}
                      stroke={isDark ? "#f97316" : "#f59e0b"}
                      strokeWidth={2}
                      strokeDasharray="3 3"
                    />
                    {/* Critical threshold line (red) */}
                    <ReferenceLine
                      y={90}
                      stroke={isDark ? "#ef4444" : "#ef4444"}
                      strokeWidth={2}
                      strokeDasharray="3 3"
                    />

                    {/* Single combined line for PD intensity */}
                    <Line
                      type="monotone"
                      dataKey={
                        selectedTransformer === "ATR-1" || selectedTransformer === "ATR-3" ? "totalPD" : "totalPDMA"
                      }
                      name="PD Intensity"
                      stroke={chartLineColor}
                      strokeWidth={3}
                      dot={false}
                      activeDot={{
                        r: 6,
                        stroke: chartLineColor,
                        strokeWidth: 2,
                        fill: isDark ? "#1e293b" : "#fff",
                        style: { filter: isDark ? "drop-shadow(0 0 3px rgba(168, 139, 250, 0.5))" : "none" },
                      }}
                      style={{ filter: isDark ? "drop-shadow(0 0 2px rgba(168, 139, 250, 0.5))" : "none" }}
                      fill="url(#pdTrendGradient)"
                      fillOpacity={0.5}
                    />

                    <defs>
                      <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 flex justify-between items-center">
                <div className="text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Info className="h-3 w-3 text-blue-400" />
                    <span>Smoothed PD intensity trend with peak indicators</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span className="text-xs">Normal</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                    <span className="text-xs">Warning</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="h-2 w-2 rounded-full bg-red-500"></div>
                    <span className="text-xs">Critical</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}

// Custom ReferenceDot component for peak markers
const ReferenceDot = (props) => {
  const { x, y, r, fill, stroke, strokeWidth, cy } = props
  return (
    <g>
      <circle cx={x} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <circle cx={x} cy={cy} r={r + 2} fill="none" stroke={stroke} strokeWidth={1} opacity={0.5} />
      <circle cx={x} cy={cy} r={r + 4} fill="none" stroke={stroke} strokeWidth={1} opacity={0.2} />
    </g>
  )
}
