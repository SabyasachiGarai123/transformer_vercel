"use client"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, LineChart, Line } from "recharts"
import { Badge } from "@/components/ui/badge"
import { HelpCircle } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const tapPositionData = [
  { position: -5, count: 2 },
  { position: -4, count: 3 },
  { position: -3, count: 5 },
  { position: -2, count: 8 },
  { position: -1, count: 12 },
  { position: 0, count: 15 },
  { position: 1, count: 10 },
  { position: 2, count: 6 },
  { position: 3, count: 4 },
  { position: 4, count: 2 },
  { position: 5, count: 1 },
]

const eventData = [
  { time: "08:15", event: "Tap Change", from: -1, to: 0, reason: "Voltage Regulation" },
  { time: "10:30", event: "Tap Change", from: 0, to: 1, reason: "Load Increase" },
  { time: "12:45", event: "Tap Change", from: 1, to: 2, reason: "Voltage Regulation" },
  { time: "15:20", event: "Tap Change", from: 2, to: 1, reason: "Load Decrease" },
  { time: "18:05", event: "Tap Change", from: 1, to: 0, reason: "Voltage Regulation" },
]

// Historical tap position data
const tapHistoryData = [
  { time: "00:00", position: -1 },
  { time: "04:00", position: -1 },
  { time: "08:00", position: 0 },
  { time: "10:00", position: 1 },
  { time: "12:00", position: 2 },
  { time: "14:00", position: 2 },
  { time: "16:00", position: 1 },
  { time: "18:00", position: 0 },
  { time: "20:00", position: 0 },
  { time: "22:00", position: -1 },
]

// ATR-1 specific OLTC data
const atr1OLTCData = [
  { 
    time: "6:00 AM", 
    tapPosition: 1, 
    inputVoltage: 230.5, 
    outputVoltage: 138.3, 
    targetVoltage: 138, 
    tapMovement: "No", 
    thresholdDeviation: "Within Limit", 
    actionNeeded: "No action needed" 
  },
  { 
    time: "9:00 AM", 
    tapPosition: 1, 
    inputVoltage: 230.8, 
    outputVoltage: 138.2, 
    targetVoltage: 138, 
    tapMovement: "No", 
    thresholdDeviation: "Within Limit", 
    actionNeeded: "No action needed" 
  },
  { 
    time: "12:00 PM", 
    tapPosition: 1, 
    inputVoltage: 230.2, 
    outputVoltage: 138.0, 
    targetVoltage: 138, 
    tapMovement: "No", 
    thresholdDeviation: "Within Limit", 
    actionNeeded: "No action needed" 
  },
  { 
    time: "3:00 PM", 
    tapPosition: 2, 
    inputVoltage: 231.0, 
    outputVoltage: 138.4, 
    targetVoltage: 138, 
    tapMovement: "Up", 
    thresholdDeviation: "Within Limit", 
    actionNeeded: "No action needed" 
  },
  { 
    time: "6:00 PM", 
    tapPosition: 2, 
    inputVoltage: 230.0, 
    outputVoltage: 137.8, 
    targetVoltage: 138, 
    tapMovement: "No", 
    thresholdDeviation: "Slightly Low", 
    actionNeeded: "Monitor voltage input" 
  },
  { 
    time: "9:00 PM", 
    tapPosition: 3, 
    inputVoltage: 232.0, 
    outputVoltage: 139.0, 
    targetVoltage: 138, 
    tapMovement: "Up", 
    thresholdDeviation: "Within Limit", 
    actionNeeded: "Tap adjusted to compensate" 
  },
  { 
    time: "12:00 AM", 
    tapPosition: 3, 
    inputVoltage: 231.5, 
    outputVoltage: 138.7, 
    targetVoltage: 138, 
    tapMovement: "No", 
    thresholdDeviation: "Slightly Low", 
    actionNeeded: "Stable after correction" 
  }
]

// Function to get tap position description
const getTapPositionDescription = (position: number) => {
  if (position < 0) return `Lower voltage (${position})`
  if (position > 0) return `Higher voltage (+${position})`
  return "Nominal voltage (0)"
}

// Function to get reason explanation
const getReasonExplanation = (reason: string) => {
  switch (reason) {
    case "Voltage Regulation":
      return "Adjusting to maintain stable voltage"
    case "Load Increase":
      return "Responding to increased power demand"
    case "Load Decrease":
      return "Responding to decreased power demand"
    default:
      return reason
  }
}

interface OLTCStatusChartProps {
  detailed?: boolean;
  selectedTransformer?: string;
}

export default function OLTCStatusChart({ detailed = false, selectedTransformer = "ATR-1" }: OLTCStatusChartProps) {
  const isATR1 = selectedTransformer === "ATR-1"
  const currentPosition = isATR1 ? 3 : 0
  const currentData = isATR1 ? atr1OLTCData[atr1OLTCData.length - 1] : null

  if (detailed) {
    if (isATR1) {
      return (
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-sm text-muted-foreground">Current Position</div>
              <div className="text-3xl font-bold">{currentPosition}</div>
              <div className="text-xs text-muted-foreground">
                {currentData?.thresholdDeviation} - {currentData?.actionNeeded}
              </div>
            </div>
            <div className="flex flex-col items-end">
              <Badge className={currentData?.thresholdDeviation === "Within Limit" ? "bg-green-500 hover:bg-green-500/80" : "bg-yellow-500 hover:bg-yellow-500/80"}>
                {currentData?.thresholdDeviation === "Within Limit" ? "Normal" : "Monitor"}
              </Badge>
              <Popover>
                <PopoverTrigger asChild>
                  <button className="inline-flex mt-1">
                    <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-3 text-xs" side="left">
                  <h4 className="font-medium mb-1">What is OLTC?</h4>
                  <p className="mb-2">
                    The On-Load Tap Changer adjusts transformer voltage while the transformer remains energized. It maintains output voltage within acceptable limits.
                  </p>
                  <p>
                    <strong>Tap Position</strong>: Shows current voltage adjustment setting. Higher positions increase output voltage.
                  </p>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <Tabs defaultValue="voltage">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="voltage">Voltage Monitoring</TabsTrigger>
              <TabsTrigger value="position">Position History</TabsTrigger>
            </TabsList>

            <TabsContent value="voltage" className="space-y-4">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={atr1OLTCData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="time" />
                    <YAxis domain={[135, 142]} />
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
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Tap Position</span>
                                  <span className="font-bold">{data.tapPosition}</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Input Voltage</span>
                                  <span className="font-bold">{data.inputVoltage} kV</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Output Voltage</span>
                                  <span className="font-bold">{data.outputVoltage} kV</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Target Voltage</span>
                                  <span className="font-bold">{data.targetVoltage} kV</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Status</span>
                                  <span className="font-bold">{data.thresholdDeviation}</span>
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
                      dataKey="outputVoltage"
                      name="Output Voltage"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="targetVoltage"
                      name="Target Voltage"
                      stroke="#ef4444"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ r: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="text-xs text-muted-foreground">
                <p className="font-medium">Voltage Analysis:</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Output voltage maintained close to target (138 kV)</li>
                  <li>Tap position adjusted from 1 to 3 throughout the day</li>
                  <li>Minor deviations observed at 6:00 PM and 12:00 AM</li>
                  <li>System responding appropriately to input voltage variations</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="position" className="space-y-4">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={atr1OLTCData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="time" />
                    <YAxis domain={[0, 5]} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload
                          return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                              <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                                  <span className="font-bold text-muted-foreground">{data.time}</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Position</span>
                                  <span className="font-bold">{data.tapPosition}</span>
                                </div>
                                <div className="flex flex-col col-span-2">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Movement</span>
                                  <span className="text-muted-foreground">{data.tapMovement}</span>
                                </div>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Line
                      type="stepAfter"
                      dataKey="tapPosition"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="text-xs text-muted-foreground">
                <p className="font-medium">Position Change Analysis:</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Started at position 1 (6:00 AM - 12:00 PM)</li>
                  <li>Moved to position 2 at 3:00 PM due to voltage requirements</li>
                  <li>Further adjusted to position 3 at 9:00 PM for compensation</li>
                  <li>Position changes correlate with input voltage variations</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">Recent OLTC Status Summary</h3>
            <div className="border rounded-md overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-2 text-left">Time</th>
                    <th className="p-2 text-left">Position</th>
                    <th className="p-2 text-left">Output (kV)</th>
                    <th className="p-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {atr1OLTCData.slice(-4).map((data, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-muted/20" : ""}>
                      <td className="p-2">{data.time}</td>
                      <td className="p-2">{data.tapPosition}</td>
                      <td className="p-2">{data.outputVoltage}</td>
                      <td className="p-2">{data.thresholdDeviation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )
    } else {
      // Original detailed view for other transformers
      return (
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-sm text-muted-foreground">Current Position</div>
              <div className="text-3xl font-bold">{currentPosition}</div>
              <div className="text-xs text-muted-foreground">{getTapPositionDescription(currentPosition)}</div>
            </div>
            <div className="flex flex-col items-end">
              <Badge className="bg-green-500 hover:bg-green-500/80">Normal</Badge>
              <Popover>
                <PopoverTrigger asChild>
                  <button className="inline-flex mt-1">
                    <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-3 text-xs" side="left">
                  <h4 className="font-medium mb-1">What is OLTC?</h4>
                  <p className="mb-2">
                    The On-Load Tap Changer adjusts transformer voltage while the transformer remains energized. It's like
                    a gear shifter for voltage control.
                  </p>
                  <p>
                    <strong>Tap Position</strong>: Shows current voltage adjustment setting. Zero is normal, positive
                    increases voltage, negative decreases voltage.
                  </p>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <Tabs defaultValue="history">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="history">Position History</TabsTrigger>
              <TabsTrigger value="distribution">Position Distribution</TabsTrigger>
            </TabsList>

            <TabsContent value="history" className="space-y-4">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={tapHistoryData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="time" />
                    <YAxis domain={[-5, 5]} ticks={[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload
                          return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                              <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                                  <span className="font-bold text-muted-foreground">{data.time}</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Position</span>
                                  <span className="font-bold">{data.position}</span>
                                </div>
                                <div className="flex flex-col col-span-2">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Description</span>
                                  <span className="text-muted-foreground">
                                    {getTapPositionDescription(data.position)}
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
                      type="stepAfter"
                      dataKey="position"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="text-xs text-muted-foreground">
                <p className="font-medium">Tap Change Analysis:</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Tap changes follow load pattern (higher positions during peak load)</li>
                  <li>Normal operation: 3-5 tap changes per day</li>
                  <li>Excessive changes ({">"} 10/day) may indicate grid instability</li>
                  <li>Each tap change causes slight wear on OLTC contacts</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="distribution" className="space-y-4">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tapPositionData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="position" />
                    <YAxis label={{ value: "Usage Count", angle: -90, position: "insideLeft" }} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload
                          return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                              <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Tap Position</span>
                                  <span className="font-bold text-muted-foreground">{data.position}</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">Usage Count</span>
                                  <span className="font-bold">{data.count}</span>
                                </div>
                                <div className="flex flex-col col-span-2">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">What This Means</span>
                                  <span className="text-muted-foreground">
                                    {getTapPositionDescription(data.position)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-xs text-muted-foreground">
                <p className="font-medium">Position Distribution Analysis:</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Most common position: 0 (nominal voltage)</li>
                  <li>Balanced distribution indicates normal grid conditions</li>
                  <li>Skewed distribution may indicate persistent voltage issues</li>
                  <li>Range from -5 to +5 provides adequate voltage control</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">Recent Tap Change Events</h3>
            <div className="border rounded-md overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-2 text-left">Time</th>
                    <th className="p-2 text-left">From</th>
                    <th className="p-2 text-left">To</th>
                    <th className="p-2 text-left">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {eventData.map((event, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-muted/20" : ""}>
                      <td className="p-2">{event.time}</td>
                      <td className="p-2">{event.from}</td>
                      <td className="p-2">{event.to}</td>
                      <td className="p-2">{event.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )
    }
  }

  // Simple view
  if (isATR1) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-sm text-muted-foreground">Current Position</div>
            <div className="text-3xl font-bold">{currentPosition}</div>
            <div className="text-xs text-muted-foreground">
              {currentData?.thresholdDeviation} - Output: {currentData?.outputVoltage} kV
            </div>
          </div>
          <div className="flex flex-col items-end">
            <Badge className={currentData?.thresholdDeviation === "Within Limit" ? "bg-green-500 hover:bg-green-500/80" : "bg-yellow-500 hover:bg-yellow-500/80"}>
              {currentData?.thresholdDeviation === "Within Limit" ? "Normal" : "Monitor"}
            </Badge>
            <Popover>
              <PopoverTrigger asChild>
                <button className="inline-flex mt-1">
                  <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-3 text-xs" side="left">
                <h4 className="font-medium mb-1">What is OLTC?</h4>
                <p className="mb-2">
                  The On-Load Tap Changer adjusts transformer voltage while the transformer remains energized. It maintains output voltage within acceptable limits.
                </p>
                <p>
                  <strong>Tap Position</strong>: Shows current voltage adjustment setting. Higher positions increase output voltage.
                </p>
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <div className="flex-grow">
          <div className="h-[150px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={atr1OLTCData.slice(-4)} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                <XAxis dataKey="time" />
                <YAxis domain={[135, 142]} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                              <span className="font-bold text-muted-foreground">{data.time}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Position</span>
                              <span className="font-bold">{data.tapPosition}</span>
                            </div>
                            <div className="flex flex-col col-span-2">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Output Voltage</span>
                              <span className="text-muted-foreground">{data.outputVoltage} kV</span>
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
                  dataKey="outputVoltage"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="mt-2">
          <div className="text-sm text-muted-foreground mb-1">Current Status</div>
          <div className="text-sm">
            Position {currentPosition} - {currentData?.outputVoltage} kV Output
          </div>
          <div className="text-xs text-muted-foreground">Action: {currentData?.actionNeeded}</div>
        </div>
      </div>
    )
  } else {
    // Original simple view for other transformers
    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-sm text-muted-foreground">Current Position</div>
            <div className="text-3xl font-bold">{currentPosition}</div>
            <div className="text-xs text-muted-foreground">{getTapPositionDescription(currentPosition)}</div>
          </div>
          <div className="flex flex-col items-end">
            <Badge className="bg-green-500 hover:bg-green-500/80">Normal</Badge>
            <Popover>
              <PopoverTrigger asChild>
                <button className="inline-flex mt-1">
                  <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-3 text-xs" side="left">
                <h4 className="font-medium mb-1">What is OLTC?</h4>
                <p className="mb-2">
                  The On-Load Tap Changer adjusts transformer voltage while the transformer remains energized. It's like a
                  gear shifter for voltage control.
                </p>
                <p>
                  <strong>Tap Position</strong>: Shows current voltage adjustment setting. Zero is normal, positive
                  increases voltage, negative decreases voltage.
                </p>
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <div className="flex-grow">
          <div className="h-[150px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tapPositionData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                <XAxis dataKey="position" />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Tap Position</span>
                              <span className="font-bold text-muted-foreground">{data.position}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Usage Count</span>
                              <span className="font-bold">{data.count}</span>
                            </div>
                            <div className="flex flex-col col-span-2">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">What This Means</span>
                              <span className="text-muted-foreground">{getTapPositionDescription(data.position)}</span>
                            </div>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="mt-2">
          <div className="text-sm text-muted-foreground mb-1">Last Event</div>
          <div className="text-sm">
            {eventData[0].time} - {eventData[0].event} ({eventData[0].from} → {eventData[0].to})
          </div>
          <div className="text-xs text-muted-foreground">Reason: {getReasonExplanation(eventData[0].reason)}</div>
        </div>
      </div>
    )
  }
}
