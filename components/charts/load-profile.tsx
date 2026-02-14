"use client"

import { useEffect, useState } from "react"
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
  Label,
} from "recharts"
import { Info } from "lucide-react"

// Constants for thresholds (percentage values)
const WARNING_THRESHOLD_PERCENT = 50 // Warning threshold at 50%
const CRITICAL_THRESHOLD_PERCENT = 75 // Critical threshold at 75%

// Generate load profile data for ATR-1
const generateATR1LoadData = () => {
  return [
    {
      time: "6:00 AM",
      hour: 6,
      loadPercent: 21.5,
      oilTemp: 33.2,
      windingTemp: 36.5,
      ambientTemp: 28.4,
      loadCondition: "Low",
      actionNeeded: "No action needed",
    },
    {
      time: "9:00 AM",
      hour: 9,
      loadPercent: 18.9,
      oilTemp: 32.5,
      windingTemp: 35.2,
      ambientTemp: 27.8,
      loadCondition: "Low",
      actionNeeded: "No action needed",
    },
    {
      time: "12:00 PM",
      hour: 12,
      loadPercent: 20.3,
      oilTemp: 32.8,
      windingTemp: 35.6,
      ambientTemp: 27.1,
      loadCondition: "Low",
      actionNeeded: "No action needed",
    },
    {
      time: "3:00 PM",
      hour: 15,
      loadPercent: 29.1,
      oilTemp: 35.4,
      windingTemp: 38.9,
      ambientTemp: 28.2,
      loadCondition: "Low",
      actionNeeded: "No action needed",
    },
    {
      time: "6:00 PM",
      hour: 18,
      loadPercent: 43.8,
      oilTemp: 39.7,
      windingTemp: 44.2,
      ambientTemp: 30.3,
      loadCondition: "Moderate",
      actionNeeded: "Monitor regularly",
    },
    {
      time: "9:00 PM",
      hour: 21,
      loadPercent: 61.5,
      oilTemp: 44.9,
      windingTemp: 51.7,
      ambientTemp: 33.0,
      loadCondition: "Moderate",
      actionNeeded: "Monitor regularly",
    },
    {
      time: "12:00 AM",
      hour: 0,
      loadPercent: 77.2,
      oilTemp: 49.3,
      windingTemp: 58.1,
      ambientTemp: 35.1,
      loadCondition: "High",
      actionNeeded: "Check cooling & ventilation",
    },
  ]
}

// Generate load profile data for ATR-3
const generateATR3LoadData = () => {
  return [
    {
      time: "6:00 AM",
      hour: 6,
      loadPercent: 40,
      oilTemp: 50,
      windingTemp: 65,
      ambientTemp: 25,
      loadCondition: "Normal Load",
      actionNeeded: "No action required. Maintain regular monitoring.",
    },
    {
      time: "9:00 AM",
      hour: 9,
      loadPercent: 45,
      oilTemp: 55,
      windingTemp: 70,
      ambientTemp: 26,
      loadCondition: "Normal Load",
      actionNeeded: "No action required.",
    },
    {
      time: "12:00 PM",
      hour: 12,
      loadPercent: 50,
      oilTemp: 60,
      windingTemp: 75,
      ambientTemp: 27,
      loadCondition: "Normal Load",
      actionNeeded: "No immediate action required.",
    },
    {
      time: "3:00 PM",
      hour: 15,
      loadPercent: 55,
      oilTemp: 65,
      windingTemp: 80,
      ambientTemp: 28,
      loadCondition: "Normal Load",
      actionNeeded: "Monitor temperature trend. Ensure cooling works.",
    },
    {
      time: "6:00 PM",
      hour: 18,
      loadPercent: 60,
      oilTemp: 70,
      windingTemp: 85,
      ambientTemp: 29,
      loadCondition: "Elevated Load",
      actionNeeded: "Inspect cooling system. Check for load peaks.",
    },
    {
      time: "9:00 PM",
      hour: 21,
      loadPercent: 65,
      oilTemp: 75,
      windingTemp: 90,
      ambientTemp: 30,
      loadCondition: "High Load",
      actionNeeded: "Perform inspection. Monitor insulation stress.",
    },
    {
      time: "12:00 AM",
      hour: 0,
      loadPercent: 70,
      oilTemp: 80,
      windingTemp: 95,
      ambientTemp: 32,
      loadCondition: "High Load",
      actionNeeded: "Immediate check needed. Verify fans, oil flow, load.",
    },
  ]
}

// Generate load profile data with the specified dataset (for other transformers)
const generateLoadData = () => {
  // Dataset provided by the user - values are in MW
  const timePoints = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]
  const loadValues = [20, 25, 35, 40, 47, 50, 53, 55, 55, 56, 53, 54, 55, 57, 57, 56] // in MW

  const data = []

  // Create data for hours 0-3 (before the provided dataset starts)
  for (let i = 0; i < 4; i++) {
    const loadMW = 15 + i * 1.5 // Gradually increasing load from 15 to 19.5 MW

    // Determine load condition based on absolute thresholds
    const loadCondition = loadMW >= 60 ? "Critical" : loadMW >= 45 ? "Warning" : "Normal"

    data.push({
      hour: i,
      loadMW: loadMW,
      loadCondition: loadCondition,
    })
  }

  // Create data for the provided dataset (hours 4-19)
  for (let i = 0; i < timePoints.length; i++) {
    const hour = timePoints[i]
    const loadMW = loadValues[i] // Values are in MW

    // Determine load condition based on absolute thresholds
    const loadCondition = loadMW >= 60 ? "Critical" : loadMW >= 45 ? "Warning" : "Normal"

    data.push({
      hour: hour,
      loadMW: loadMW,
      loadCondition: loadCondition,
    })
  }

  // Create data for hours 20-23 (after the provided dataset ends)
  for (let i = 20; i < 24; i++) {
    const loadMW = 50 - (i - 19) * 8 // Gradually decreasing load from 50 to 26 MW

    // Determine load condition based on absolute thresholds
    const loadCondition = loadMW >= 60 ? "Critical" : loadMW >= 45 ? "Warning" : "Normal"

    data.push({
      hour: i,
      loadMW: loadMW,
      loadCondition: loadCondition,
    })
  }

  return data
}

export function LoadProfile({ detailed = false, selectedTransformer = "ATR-1" }) {
  const [mounted, setMounted] = useState(false)

  // Ensure the component is mounted before rendering to avoid hydration issues
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isATR1 = selectedTransformer === "ATR-1"
  const isATR3 = selectedTransformer === "ATR-3"
  const loadData = isATR1 ? generateATR1LoadData() : isATR3 ? generateATR3LoadData() : generateLoadData()

  return (
    <div className="space-y-2">
      <div className="text-xs text-muted-foreground flex items-start gap-1">
        <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
        <span>
          {isATR1 || isATR3
            ? "Load profile shows transformer loading status with temperature monitoring. Moderate load: 50-75%, High load: >75%."
            : "Load profile shows transformer loading status over 24 hours. Warning threshold: 45 MW, Critical threshold: 60 MW."}
        </span>
      </div>
      <div className="relative h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={loadData} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />

            <XAxis dataKey="hour" tickFormatter={(value) => `${value}:00`}>
              <Label value="Time (hours)" position="insideBottom" offset={-5} fontSize={10} />
            </XAxis>

            <YAxis
              domain={isATR1 || isATR3 ? [0, 100] : [0, 65]}
              tickFormatter={(value) => (isATR1 || isATR3 ? `${value}%` : `${value}`)}
            >
              <Label
                value={isATR1 || isATR3 ? "Load (%)" : "Load (MW)"}
                angle={-90}
                position="insideLeft"
                offset={0}
                fontSize={10}
              />
            </YAxis>

            {isATR1 || isATR3 ? (
              <>
                <ReferenceLine
                  y={WARNING_THRESHOLD_PERCENT}
                  stroke="#f59e0b"
                  strokeDasharray="3 3"
                  label={{
                    value: `Moderate (${WARNING_THRESHOLD_PERCENT}%)`,
                    position: "right",
                    fontSize: 10,
                    fill: "#f59e0b",
                  }}
                />
                <ReferenceLine
                  y={CRITICAL_THRESHOLD_PERCENT}
                  stroke="#ef4444"
                  strokeDasharray="3 3"
                  label={{
                    value: `High (${CRITICAL_THRESHOLD_PERCENT}%)`,
                    position: "right",
                    fontSize: 10,
                    fill: "#ef4444",
                  }}
                />
              </>
            ) : (
              <>
                <ReferenceLine
                  y={45}
                  stroke="#f59e0b"
                  strokeDasharray="3 3"
                  label={{
                    value: "Warning (45 MW)",
                    position: "right",
                    fontSize: 10,
                    fill: "#f59e0b",
                  }}
                />
                <ReferenceLine
                  y={60}
                  stroke="#ef4444"
                  strokeDasharray="3 3"
                  label={{
                    value: "Critical (60 MW)",
                    position: "right",
                    fontSize: 10,
                    fill: "#ef4444",
                  }}
                />
              </>
            )}

            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload
                  if (isATR1 || isATR3) {
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                            <span className="font-bold text-muted-foreground">{data.time}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Load</span>
                            <span className="font-bold">{data.loadPercent}%</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Oil Temp</span>
                            <span className="font-bold">{data.oilTemp}°C</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Winding Temp</span>
                            <span className="font-bold">{data.windingTemp}°C</span>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                            <span
                              className={`font-bold ${
                                data.loadCondition === "High Load" || data.loadCondition === "High"
                                  ? "text-red-500"
                                  : data.loadCondition === "Elevated Load" || data.loadCondition === "Moderate"
                                    ? "text-orange-500"
                                    : "text-green-500"
                              }`}
                            >
                              {data.loadCondition}
                            </span>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Action</span>
                            <span className="font-bold text-muted-foreground text-xs">{data.actionNeeded}</span>
                          </div>
                        </div>
                      </div>
                    )
                  } else {
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                            <span className="font-bold text-muted-foreground">{data.hour}:00</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Load</span>
                            <span className="font-bold">{data.loadMW.toFixed(1)} MW</span>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                            <span
                              className={`font-bold ${
                                data.loadCondition === "Critical"
                                  ? "text-red-500"
                                  : data.loadCondition === "Warning"
                                    ? "text-orange-500"
                                    : "text-green-500"
                              }`}
                            >
                              {data.loadCondition}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  }
                }
                return null
              }}
              position={{ y: 0 }}
              cursor={{ strokeDasharray: "3 3" }}
              wrapperStyle={{ zIndex: 100 }}
              offset={10}
            />

            <Line
              type="monotone"
              dataKey={isATR1 || isATR3 ? "loadPercent" : "loadMW"}
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={(props) => {
                const { cx, cy, payload } = props
                let color = "#10b981" // Default green for normal/low

                if (isATR1 || isATR3) {
                  color =
                    payload.loadCondition === "High Load" || payload.loadCondition === "High"
                      ? "#ef4444"
                      : payload.loadCondition === "Elevated Load" || payload.loadCondition === "Moderate"
                        ? "#f59e0b"
                        : "#10b981"
                } else {
                  color =
                    payload.loadCondition === "Critical"
                      ? "#ef4444"
                      : payload.loadCondition === "Warning"
                        ? "#f59e0b"
                        : "#10b981"
                }

                return (
                  <g>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={6}
                      fill={`rgba(${
                        color === "#ef4444" ? "239, 68, 68" : color === "#f59e0b" ? "245, 158, 11" : "16, 185, 129"
                      }, 0.2)`}
                    />
                    <circle cx={cx} cy={cy} r={4} stroke={color} strokeWidth={1} fill={color} />
                  </g>
                )
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        {isATR1 || isATR3 ? (
          <>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>Low (&lt;50%)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span>Moderate (50-75%)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              <span>High (&gt;75%)</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>Normal (&lt;45 MW)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span>Warning (45-60 MW)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              <span>Critical (&gt;60 MW)</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
