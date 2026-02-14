"use client"

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
  Legend,
  CartesianGrid,
} from "recharts"
import { Info } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Generate winding temperature data
const generateWindingTempData = () => {
  const data = []
  for (let i = 0; i < 24; i++) {
    const baseTemp = 70 + 15 * Math.sin(((i - 6) * Math.PI) / 12) // Peak at noon, low at midnight
    data.push({
      hour: i,
      phaseR: Math.max(60, Math.min(95, baseTemp + Math.random() * 5 - 2.5)),
      phaseY: Math.max(60, Math.min(95, baseTemp + Math.random() * 5 - 2.5 - 2)), // Slightly cooler
      phaseB: Math.max(60, Math.min(95, baseTemp + Math.random() * 5 - 2.5 + 2)), // Slightly hotter
    })
  }
  return data
}

// Generate detailed temperature data with hotspot temperatures
const generateDetailedTempData = () => {
  const data = []
  for (let i = 0; i < 24; i++) {
    const baseTemp = 70 + 15 * Math.sin(((i - 6) * Math.PI) / 12) // Peak at noon, low at midnight

    const phaseR = Math.max(60, Math.min(95, baseTemp + Math.random() * 5 - 2.5))
    const phaseY = Math.max(60, Math.min(95, baseTemp + Math.random() * 5 - 2.5 - 2))
    const phaseB = Math.max(60, Math.min(95, baseTemp + Math.random() * 5 - 2.5 + 2))

    // Hotspot temperatures are typically 10-15°C higher than average winding temperature
    const hotspotR = phaseR + 12 + Math.random() * 3
    const hotspotY = phaseY + 12 + Math.random() * 3
    const hotspotB = phaseB + 12 + Math.random() * 3

    data.push({
      hour: i,
      phaseR,
      phaseY,
      phaseB,
      hotspotR,
      hotspotY,
      hotspotB,
    })
  }
  return data
}

const windingTempData = generateWindingTempData()
const detailedTempData = generateDetailedTempData()

const atr1WTIData = [
  { hour: 6, wti: 46.1, ambient: 28.4, load: 21.5, status: "Normal", action: "No action needed" },
  { hour: 9, wti: 44.8, ambient: 27.8, load: 18.9, status: "Normal", action: "No action needed" },
  { hour: 12, wti: 45.2, ambient: 27.1, load: 20.3, status: "Normal", action: "No action needed" },
  { hour: 15, wti: 48.7, ambient: 28.2, load: 29.1, status: "Normal", action: "No action needed" },
  { hour: 18, wti: 54.9, ambient: 30.3, load: 43.8, status: "Normal", action: "Monitor during day peak" },
  { hour: 21, wti: 61.3, ambient: 33, load: 61.5, status: "Alert", action: "Check for ventilation airflow" },
  { hour: 24, wti: 69.6, ambient: 35.1, load: 77.2, status: "Alert", action: "Review cooling system status" },
]

const atr3WTIData = [
  { hour: 6, wti: 60, ambient: 30, load: 50, status: "Normal", action: "Continue monitoring, no action needed." },
  { hour: 9, wti: 65, ambient: 32, load: 60, status: "Normal", action: "Regular monitoring, no action needed." },
  { hour: 12, wti: 75, ambient: 35, load: 75, status: "Normal", action: "Monitor winding temperature trend." },
  {
    hour: 15,
    wti: 85,
    ambient: 28,
    load: 40,
    status: "Normal",
    action: "Safe but nearing elevated zone – ensure cooling is effective.",
  },
  {
    hour: 18,
    wti: 90,
    ambient: 30,
    load: 60,
    status: "Elevated",
    action: "Monitor closely, verify cooling fan operation.",
  },
  {
    hour: 21,
    wti: 88,
    ambient: 29,
    load: 58,
    status: "Elevated",
    action: "Slightly high – continue monitoring trend.",
  },
  { hour: 24, wti: 70, ambient: 27, load: 45, status: "Normal", action: "Cooling effective, maintain normal checks." },
]

const atr2WTIData = [
  { hour: 6, wti: 55, ambient: 25, load: 40, status: "Normal", action: "No immediate action required." },
  { hour: 9, wti: 60, ambient: 26, load: 45, status: "Normal", action: "Monitor regularly." },
  { hour: 12, wti: 65, ambient: 27, load: 50, status: "Normal", action: "No immediate action required." },
  { hour: 15, wti: 70, ambient: 28, load: 55, status: "Normal", action: "Monitor oil and winding temperature trend." },
  {
    hour: 18,
    wti: 75,
    ambient: 29,
    load: 60,
    status: "Elevated",
    action: "Check for early signs of heating; verify fan operation.",
  },
  {
    hour: 21,
    wti: 100,
    ambient: 50,
    load: 70,
    status: "High",
    action: "Immediate inspection of cooling system and load check.",
  },
  {
    hour: 24,
    wti: 90,
    ambient: 40,
    load: 55,
    status: "Elevated",
    action: "Monitor closely; verify if earlier overheating persists.",
  },
]

export function WindingTemperature({ detailed = false, selectedTransformer }) {
  const currentTemp = {
    phaseR: windingTempData[windingTempData.length - 1].phaseR,
    phaseY: windingTempData[windingTempData.length - 1].phaseY,
    phaseB: windingTempData[windingTempData.length - 1].phaseB,
  }

  if (detailed) {
    return (
      <div className="flex flex-col h-full">
        <div className="text-xs text-muted-foreground mb-2 flex items-start gap-1">
          <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
          <span>Detailed winding temperature analysis showing average and hotspot temperatures.</span>
        </div>

        <Tabs defaultValue="average">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="average">Average Temperatures</TabsTrigger>
            <TabsTrigger value="hotspot">Hotspot Temperatures</TabsTrigger>
          </TabsList>

          <TabsContent value="average" className="space-y-4">
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="flex flex-col items-center">
                <div className="text-lg font-semibold text-red-500">{currentTemp.phaseR.toFixed(1)}°C</div>
                <div className="text-xs text-muted-foreground">Phase R</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-lg font-semibold text-yellow-500">{currentTemp.phaseY.toFixed(1)}°C</div>
                <div className="text-xs text-muted-foreground">Phase Y</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-lg font-semibold text-blue-500">{currentTemp.phaseB.toFixed(1)}°C</div>
                <div className="text-xs text-muted-foreground">Phase B</div>
              </div>
            </div>

            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={detailedTempData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="hour" label={{ value: "Hour", position: "insideBottom", offset: -10 }} />
                  <YAxis domain={[50, 100]} label={{ value: "Temperature (°C)", angle: -90, position: "insideLeft" }} />
                  <ReferenceLine
                    y={85}
                    stroke="#f59e0b"
                    strokeDasharray="3 3"
                    label={{ value: "Warning", position: "right", fontSize: 10 }}
                  />
                  <ReferenceLine
                    y={90}
                    stroke="#ef4444"
                    strokeDasharray="3 3"
                    label={{ value: "Critical", position: "right", fontSize: 10 }}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload
                        return (
                          <div className="rounded-lg border bg-background p-2 shadow-sm">
                            <div className="grid grid-cols-2 gap-2">
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Hour</span>
                                <span className="font-bold text-muted-foreground">{data.hour}:00</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Phase R</span>
                                <span className="font-bold text-red-500">{data.phaseR.toFixed(1)}°C</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Phase Y</span>
                                <span className="font-bold text-yellow-500">{data.phaseY.toFixed(1)}°C</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Phase B</span>
                                <span className="font-bold text-blue-500">{data.phaseB.toFixed(1)}°C</span>
                              </div>
                            </div>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="phaseR"
                    name="Phase R"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="phaseY"
                    name="Phase Y"
                    stroke="#eab308"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="phaseB"
                    name="Phase B"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="text-xs text-muted-foreground">
              <p className="font-medium">Average Temperature Analysis:</p>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Normal operating range: 60-85°C</li>
                <li>Warning threshold: 85°C</li>
                <li>Critical threshold: 90°C</li>
                <li>Phase imbalance is normal if less than 5°C difference</li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="hotspot" className="space-y-4">
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={detailedTempData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="hour" label={{ value: "Hour", position: "insideBottom", offset: -10 }} />
                  <YAxis domain={[60, 120]} label={{ value: "Temperature (°C)", angle: -90, position: "insideLeft" }} />
                  <ReferenceLine
                    y={100}
                    stroke="#f59e0b"
                    strokeDasharray="3 3"
                    label={{ value: "Warning", position: "right", fontSize: 10 }}
                  />
                  <ReferenceLine
                    y={110}
                    stroke="#ef4444"
                    strokeDasharray="3 3"
                    label={{ value: "Critical", position: "right", fontSize: 10 }}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload
                        return (
                          <div className="rounded-lg border bg-background p-2 shadow-sm">
                            <div className="grid grid-cols-2 gap-2">
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Hour</span>
                                <span className="font-bold text-muted-foreground">{data.hour}:00</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Hotspot R</span>
                                <span className="font-bold text-red-500">{data.hotspotR.toFixed(1)}°C</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Hotspot Y</span>
                                <span className="font-bold text-yellow-500">{data.hotspotY.toFixed(1)}°C</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[0.70rem] uppercase text-muted-foreground">Hotspot B</span>
                                <span className="font-bold text-blue-500">{data.hotspotB.toFixed(1)}°C</span>
                              </div>
                            </div>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="hotspotR"
                    name="Hotspot R"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="hotspotY"
                    name="Hotspot Y"
                    stroke="#eab308"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="hotspotB"
                    name="Hotspot B"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="text-xs text-muted-foreground">
              <p className="font-medium">Hotspot Temperature Analysis:</p>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Hotspot temperatures are 10-15°C higher than average winding temperature</li>
                <li>Warning threshold: 100°C</li>
                <li>Critical threshold: 110°C</li>
                <li>Hotspot temperatures directly impact insulation aging rate</li>
                <li>Each 6°C increase in hotspot temperature halves insulation life</li>
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    )
  }

  if (selectedTransformer === "ATR-2") {
    const latestWTI = atr2WTIData[atr2WTIData.length - 1].wti
    const latestStatus = atr2WTIData[atr2WTIData.length - 1].status

    return (
      <div className="flex flex-col h-full">
        <div className="text-xs text-muted-foreground mb-2 flex items-start gap-1">
          <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
          <span>WTI (Winding Temperature Indicator) for ATR-2 transformer.</span>
        </div>
        <div className="grid grid-cols-1 gap-2 mb-4">
          <div className="flex flex-col items-center">
            <div
              className={`text-lg font-semibold ${
                latestStatus === "High"
                  ? "text-red-500"
                  : latestStatus === "Elevated"
                    ? "text-orange-500"
                    : latestStatus === "Alert"
                      ? "text-red-500"
                      : "text-green-500"
              }`}
            >
              {latestWTI.toFixed(1)}°C
            </div>
            <div className="text-xs text-muted-foreground">Current WTI ({latestStatus})</div>
          </div>
        </div>
        <div className="h-[120px] flex-grow">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={atr2WTIData.slice(-8)} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
              <XAxis dataKey="hour" tick={false} />
              <YAxis domain={[50, 105]} hide />
              <ReferenceLine
                y={95}
                stroke="#ef4444"
                strokeDasharray="3 3"
                label={{ value: "Critical", position: "right", fontSize: 10 }}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-1 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                            <span className="font-bold text-muted-foreground">{data.hour}:00</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">WTI Reading</span>
                            <span className="font-bold text-red-500">{data.wti.toFixed(1)}°C</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Ambient Temp</span>
                            <span className="font-bold text-yellow-500">{data.ambient.toFixed(1)}°C</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Load %</span>
                            <span className="font-bold text-blue-500">{data.load.toFixed(1)}%</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                            <span className="font-bold text-muted-foreground">{data.status}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Action Needed</span>
                            <span className="font-bold text-muted-foreground">{data.action}</span>
                          </div>
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Line type="monotone" dataKey="wti" stroke="#ef4444" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    )
  }

  if (selectedTransformer === "ATR-1") {
    const latestWTI = atr1WTIData[atr1WTIData.length - 1].wti
    const latestStatus = atr1WTIData[atr1WTIData.length - 1].status

    return (
      <div className="flex flex-col h-full">
        <div className="text-xs text-muted-foreground mb-2 flex items-start gap-1">
          <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
          <span>WTI (Winding Temperature Indicator) for ATR-1 transformer.</span>
        </div>
        <div className="grid grid-cols-1 gap-2 mb-4">
          <div className="flex flex-col items-center">
            <div className={`text-lg font-semibold ${latestStatus === "Alert" ? "text-red-500" : "text-green-500"}`}>
              {latestWTI.toFixed(1)}°C
            </div>
            <div className="text-xs text-muted-foreground">Current WTI ({latestStatus})</div>
          </div>
        </div>
        <div className="h-[120px] flex-grow">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={atr1WTIData.slice(-8)} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
              <XAxis dataKey="hour" tick={false} />
              <YAxis domain={[40, 80]} hide />
              <ReferenceLine
                y={95}
                stroke="#ef4444"
                strokeDasharray="3 3"
                label={{ value: "Critical", position: "right", fontSize: 10 }}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-1 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                            <span className="font-bold text-muted-foreground">{data.hour}:00</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">WTI Reading</span>
                            <span className="font-bold text-red-500">{data.wti.toFixed(1)}°C</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Ambient Temp</span>
                            <span className="font-bold text-yellow-500">{data.ambient.toFixed(1)}°C</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Load %</span>
                            <span className="font-bold text-blue-500">{data.load.toFixed(1)}%</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                            <span className="font-bold text-muted-foreground">{data.status}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Action Needed</span>
                            <span className="font-bold text-muted-foreground">{data.action}</span>
                          </div>
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Line type="monotone" dataKey="wti" stroke="#ef4444" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    )
  }

  if (selectedTransformer === "ATR-3") {
    const latestWTI = atr3WTIData[atr3WTIData.length - 1].wti
    const latestStatus = atr3WTIData[atr3WTIData.length - 1].status

    return (
      <div className="flex flex-col h-full">
        <div className="text-xs text-muted-foreground mb-2 flex items-start gap-1">
          <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
          <span>WTI (Winding Temperature Indicator) for ATR-3 transformer.</span>
        </div>
        <div className="grid grid-cols-1 gap-2 mb-4">
          <div className="flex flex-col items-center">
            <div
              className={`text-lg font-semibold ${latestStatus === "Elevated" ? "text-orange-500" : latestStatus === "Alert" ? "text-red-500" : "text-green-500"}`}
            >
              {latestWTI.toFixed(1)}°C
            </div>
            <div className="text-xs text-muted-foreground">Current WTI ({latestStatus})</div>
          </div>
        </div>
        <div className="h-[120px] flex-grow">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={atr3WTIData.slice(-8)} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
              <XAxis dataKey="hour" tick={false} />
              <YAxis domain={[50, 100]} hide />
              <ReferenceLine
                y={95}
                stroke="#ef4444"
                strokeDasharray="3 3"
                label={{ value: "Critical", position: "right", fontSize: 10 }}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="grid grid-cols-1 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                            <span className="font-bold text-muted-foreground">{data.hour}:00</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">WTI Reading</span>
                            <span className="font-bold text-red-500">{data.wti.toFixed(1)}°C</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Ambient Temp</span>
                            <span className="font-bold text-yellow-500">{data.ambient.toFixed(1)}°C</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Load %</span>
                            <span className="font-bold text-blue-500">{data.load.toFixed(1)}%</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                            <span className="font-bold text-muted-foreground">{data.status}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Action Needed</span>
                            <span className="font-bold text-muted-foreground">{data.action}</span>
                          </div>
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Line type="monotone" dataKey="wti" stroke="#ef4444" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="text-xs text-muted-foreground mb-2 flex items-start gap-1">
        <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
        <span>Current winding temperatures across all three phases.</span>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="flex flex-col items-center">
          <div className="text-lg font-semibold text-red-500">{currentTemp.phaseR.toFixed(1)}°C</div>
          <div className="text-xs text-muted-foreground">Phase R</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="text-lg font-semibold text-yellow-500">{currentTemp.phaseY.toFixed(1)}°C</div>
          <div className="text-xs text-muted-foreground">Phase Y</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="text-lg font-semibold text-blue-500">{currentTemp.phaseB.toFixed(1)}°C</div>
          <div className="text-xs text-muted-foreground">Phase B</div>
        </div>
      </div>
      <div className="h-[120px] flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={windingTempData.slice(-8)} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
            <XAxis dataKey="hour" tick={false} />
            <YAxis domain={[50, 100]} hide />
            <ReferenceLine y={85} stroke="#f59e0b" strokeDasharray="3 3" />
            <ReferenceLine y={90} stroke="#ef4444" strokeDasharray="3 3" />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload
                  return (
                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Hour</span>
                          <span className="font-bold text-muted-foreground">{data.hour}:00</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Phase R</span>
                          <span className="font-bold text-red-500">{data.phaseR.toFixed(1)}°C</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Phase Y</span>
                          <span className="font-bold text-yellow-500">{data.phaseY.toFixed(1)}°C</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Phase B</span>
                          <span className="font-bold text-blue-500">{data.phaseB.toFixed(1)}°C</span>
                        </div>
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Line type="monotone" dataKey="phaseR" stroke="#ef4444" dot={false} />
            <Line type="monotone" dataKey="phaseY" stroke="#eab308" dot={false} />
            <Line type="monotone" dataKey="phaseB" stroke="#3b82f6" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1 text-xs text-center">
        <div className="text-red-500">Left</div>
        <div className="text-yellow-500">Middle</div>
        <div className="text-blue-500">Right</div>
      </div>
    </div>
  )
}
