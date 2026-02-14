"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Badge } from "@/components/ui/badge"

// Default oil temperature data for other transformers
const oilTempData = [
  { month: "Jan", temperature: 45 },
  { month: "Feb", temperature: 42 },
  { month: "Mar", temperature: 48 },
  { month: "Apr", temperature: 52 },
  { month: "May", temperature: 58 },
  { month: "Jun", temperature: 65 },
  { month: "Jul", temperature: 68 },
  { month: "Aug", temperature: 66 },
  { month: "Sep", temperature: 61 },
  { month: "Oct", temperature: 55 },
  { month: "Nov", temperature: 49 },
  { month: "Dec", temperature: 46 },
]

// ATR-1 specific OTI data
const atr1OTIData = [
  {
    time: "6:00 AM",
    temperature: 33.2,
    ambientTemp: 28.4,
    load: 21.5,
    status: "Normal",
    actionNeeded: "No action needed",
  },
  {
    time: "9:00 AM",
    temperature: 32.5,
    ambientTemp: 27.8,
    load: 18.9,
    status: "Normal",
    actionNeeded: "No action needed",
  },
  {
    time: "12:00 PM",
    temperature: 32.8,
    ambientTemp: 27.1,
    load: 20.3,
    status: "Normal",
    actionNeeded: "No action needed",
  },
  {
    time: "3:00 PM",
    temperature: 35.4,
    ambientTemp: 28.2,
    load: 29.1,
    status: "Normal",
    actionNeeded: "No action needed",
  },
  {
    time: "6:00 PM",
    temperature: 39.7,
    ambientTemp: 30.3,
    load: 43.8,
    status: "Normal",
    actionNeeded: "Monitor during peak hours",
  },
  {
    time: "9:00 PM",
    temperature: 44.9,
    ambientTemp: 33.0,
    load: 61.5,
    status: "Normal",
    actionNeeded: "Monitor cooling system",
  },
  {
    time: "12:00 AM",
    temperature: 49.3,
    ambientTemp: 35.1,
    load: 77.2,
    status: "Alert",
    actionNeeded: "Check ventilation",
  },
]

// ATR-2 specific OTI data
const atr2OTIData = [
  {
    time: "6:00 AM",
    temperature: 55,
    ambientTemp: 30,
    load: 50,
    status: "Normal",
    threshold: 85,
    actionNeeded: "Continue monitoring, no action needed.",
  },
  {
    time: "9:00 AM",
    temperature: 60,
    ambientTemp: 32,
    load: 60,
    status: "Normal",
    threshold: 85,
    actionNeeded: "Regular monitoring, no action needed.",
  },
  {
    time: "12:00 PM",
    temperature: 75,
    ambientTemp: 35,
    load: 75,
    status: "Elevated",
    threshold: 85,
    actionNeeded: "Check cooling system performance, monitor closely.",
  },
  {
    time: "3:00 PM",
    temperature: 85,
    ambientTemp: 28,
    load: 40,
    status: "At Threshold",
    threshold: 85,
    actionNeeded: "Prepare for inspection if oil temp increases further.",
  },
  {
    time: "6:00 PM",
    temperature: 70,
    ambientTemp: 30,
    load: 60,
    status: "Normal",
    threshold: 85,
    actionNeeded: "No action needed, continue monitoring.",
  },
  {
    time: "9:00 PM",
    temperature: 65,
    ambientTemp: 29,
    load: 55,
    status: "Normal",
    threshold: 85,
    actionNeeded: "Oil temp stable – ensure cooling fans are cycling properly.",
  },
]

// ATR-3 specific OTI data
const atr3OTIData = [
  {
    time: "6:00 AM",
    temperature: 58,
    ambientTemp: 24,
    load: 30,
    status: "Normal",
    threshold: 85,
    actionNeeded: "No action required.",
  },
  {
    time: "9:00 AM",
    temperature: 65,
    ambientTemp: 26,
    load: 45,
    status: "Normal",
    threshold: 85,
    actionNeeded: "Ensure cooling system is functioning properly.",
  },
  {
    time: "12:00 PM",
    temperature: 82,
    ambientTemp: 31,
    load: 60,
    status: "Elevated",
    threshold: 85,
    actionNeeded: "Inspect radiator fans and check oil circulation.",
  },
  {
    time: "3:00 PM",
    temperature: 78,
    ambientTemp: 30,
    load: 55,
    status: "Caution",
    threshold: 85,
    actionNeeded: "Monitor temperature trend.",
  },
  {
    time: "6:00 PM",
    temperature: 68,
    ambientTemp: 26,
    load: 45,
    status: "Normal",
    threshold: 85,
    actionNeeded: "No immediate action required.",
  },
  {
    time: "9:00 PM",
    temperature: 80,
    ambientTemp: 31,
    load: 60,
    status: "Caution",
    threshold: 85,
    actionNeeded: "Monitor for further rise; verify ventilation.",
  },
  {
    time: "12:00 AM",
    temperature: 90,
    ambientTemp: 39,
    load: 69,
    status: "High",
    threshold: 85,
    actionNeeded: "Urgent check of fans, cooling oil level.",
  },
]

interface OilTemperatureProps {
  detailed?: boolean
  selectedTransformer?: string
}

export function OilTemperature({ detailed = false, selectedTransformer = "ATR-1" }: OilTemperatureProps) {
  const isATR1 = selectedTransformer === "ATR-1"
  const isATR2 = selectedTransformer === "ATR-2"
  const isATR3 = selectedTransformer === "ATR-3"
  const currentTemp = isATR1 ? 49.3 : isATR2 ? 65 : isATR3 ? 90 : 58
  const currentStatus = isATR1 ? "Alert" : isATR2 ? "Normal" : isATR3 ? "High" : "Normal"
  const currentData = isATR1
    ? atr1OTIData[atr1OTIData.length - 1]
    : isATR2
      ? atr2OTIData[atr2OTIData.length - 1]
      : isATR3
        ? atr3OTIData[atr3OTIData.length - 1]
        : null

  if (detailed) {
    if (isATR1 || isATR2 || isATR3) {
      const data = isATR1 ? atr1OTIData : isATR2 ? atr2OTIData : atr3OTIData
      const yAxisDomain = isATR1 ? [30, 70] : isATR2 ? [50, 90] : [50, 95]
      const statusColor =
        currentStatus === "Normal"
          ? "bg-green-500 hover:bg-green-500/80"
          : currentStatus === "High"
            ? "bg-red-500 hover:bg-red-500/80"
            : "bg-yellow-500 hover:bg-yellow-500/80"

      return (
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-sm text-muted-foreground">Current OTI Reading</div>
              <div className="text-3xl font-bold">{currentTemp}°C</div>
              <div className="text-xs text-muted-foreground">
                {currentData?.status} - {currentData?.actionNeeded}
              </div>
            </div>
            <div className="flex flex-col items-end">
              <Badge className={statusColor}>{currentStatus}</Badge>
              <div className="text-xs text-muted-foreground mt-1">
                Threshold: {"<"}85°C Normal, {">"}85°C Critical
              </div>
            </div>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis domain={yAxisDomain} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <div className="rounded-lg border bg-background p-3 shadow-sm">
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                              <span className="font-bold">{data.time}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">OTI Reading</span>
                              <span className="font-bold">{data.temperature}°C</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Ambient Temp</span>
                              <span className="font-bold">{data.ambientTemp}°C</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Load</span>
                              <span className="font-bold">{data.load}%</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                              <span className="font-bold">{data.status}</span>
                            </div>
                            <div className="flex flex-col col-span-2">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Action Needed</span>
                              <span className="text-muted-foreground">{data.actionNeeded}</span>
                            </div>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#ef4444"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 text-xs text-muted-foreground">
            <p className="font-medium">OTI Analysis:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {isATR1 ? (
                <>
                  <li>Temperature increased from 33.2°C to 49.3°C throughout the day</li>
                  <li>Correlation with load increase from 21.5% to 77.2%</li>
                  <li>Alert status triggered at 12:00 AM due to high load conditions</li>
                  <li>Ventilation check recommended to maintain optimal cooling</li>
                </>
              ) : isATR2 ? (
                <>
                  <li>Temperature peaked at 85°C at 3:00 PM reaching threshold level</li>
                  <li>Load correlation shows elevated temps during high load periods (75%)</li>
                  <li>Temperature stabilized to 65°C by 9:00 PM with proper cooling</li>
                  <li>Cooling system performance monitoring recommended during peak loads</li>
                </>
              ) : (
                <>
                  <li>Temperature increased from 58°C to 90°C throughout the day</li>
                  <li>Correlation with load increase from 30% to 69%</li>
                  <li>High status triggered at 12:00 AM - temperature exceeded 85°C threshold</li>
                  <li>Urgent check of fans and cooling oil level required</li>
                </>
              )}
            </ul>
          </div>
        </div>
      )
    } else {
      // Other transformers detailed view - original layout with gauge and graph
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
          {/* Gauge */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-32 h-32 mb-4">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-muted-foreground/20"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(currentTemp / 100) * 251.2} 251.2`}
                  className="text-primary transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold">{currentTemp}°C</div>
                  <div className="text-xs text-muted-foreground">Oil Temp</div>
                </div>
              </div>
            </div>
            <Badge className="bg-green-500 hover:bg-green-500/80">Normal</Badge>
          </div>

          {/* Chart */}
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={oilTempData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Month</span>
                              <span className="font-bold text-muted-foreground">{label}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Temperature</span>
                              <span className="font-bold">{payload[0].value}°C</span>
                            </div>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )
    }
  }

  // Simple view
  if (isATR1 || isATR2 || isATR3) {
    const data = isATR1 ? atr1OTIData : isATR2 ? atr2OTIData : atr3OTIData
    const yAxisDomain = isATR1 ? [30, 55] : isATR2 ? [50, 90] : [55, 95]
    const statusColor =
      currentStatus === "Normal"
        ? "bg-green-500 hover:bg-green-500/80"
        : currentStatus === "High"
          ? "bg-red-500 hover:bg-red-500/80"
          : "bg-yellow-500 hover:bg-yellow-500/80"

    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-sm text-muted-foreground">Current OTI Reading</div>
            <div className="text-3xl font-bold">{currentTemp}°C</div>
            <div className="text-xs text-muted-foreground">
              {currentData?.status} - Load: {currentData?.load}%
            </div>
          </div>
          <div className="flex flex-col items-end">
            <Badge className={statusColor}>{currentStatus}</Badge>
          </div>
        </div>

        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={yAxisDomain} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                            <span className="font-bold">{data.time}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">OTI Reading</span>
                            <span className="font-bold">{data.temperature}°C</span>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                            <span className="text-muted-foreground">
                              {data.status} - {data.actionNeeded}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    )
  } else {
    // Other transformers simple view - original gauge
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="relative w-24 h-24 mb-4">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-muted-foreground/20"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${(currentTemp / 100) * 251.2} 251.2`}
              className="text-primary transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-lg font-bold">{currentTemp}°C</div>
              <div className="text-xs text-muted-foreground">Oil</div>
            </div>
          </div>
        </div>
        <Badge className="bg-green-500 hover:bg-green-500/80">Normal</Badge>
      </div>
    )
  }
}
