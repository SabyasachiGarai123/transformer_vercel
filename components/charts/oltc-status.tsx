"use client"
import { ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, LineChart, Line } from "recharts"
import { Badge } from "@/components/ui/badge"
import { HelpCircle } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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
    actionNeeded: "No action needed",
  },
  {
    time: "9:00 AM",
    tapPosition: 1,
    inputVoltage: 230.8,
    outputVoltage: 138.2,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Within Limit",
    actionNeeded: "No action needed",
  },
  {
    time: "12:00 PM",
    tapPosition: 1,
    inputVoltage: 230.2,
    outputVoltage: 138,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Within Limit",
    actionNeeded: "No action needed",
  },
  {
    time: "3:00 PM",
    tapPosition: 2,
    inputVoltage: 231,
    outputVoltage: 138.4,
    targetVoltage: 138,
    tapMovement: "Up",
    thresholdDeviation: "Within Limit",
    actionNeeded: "No action needed",
  },
  {
    time: "6:00 PM",
    tapPosition: 2,
    inputVoltage: 230,
    outputVoltage: 137.8,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Slightly Low",
    actionNeeded: "Monitor voltage input",
  },
  {
    time: "9:00 PM",
    tapPosition: 3,
    inputVoltage: 232,
    outputVoltage: 139,
    targetVoltage: 138,
    tapMovement: "Up",
    thresholdDeviation: "Within Limit",
    actionNeeded: "Tap adjusted to compensate",
  },
  {
    time: "12:00 AM",
    tapPosition: 3,
    inputVoltage: 231.5,
    outputVoltage: 138.7,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Slightly Low",
    actionNeeded: "Stable after correction",
  },
]

// ATR-2 specific OLTC data
const atr2OLTCData = [
  {
    time: "6:00 AM",
    tapPosition: 1,
    inputVoltage: 230.5,
    outputVoltage: 138.3,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Within Limit",
    actionNeeded: "No action needed",
  },
  {
    time: "9:00 AM",
    tapPosition: 1,
    inputVoltage: 230.8,
    outputVoltage: 138.2,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Within Limit",
    actionNeeded: "No action needed",
  },
  {
    time: "12:00 PM",
    tapPosition: 1,
    inputVoltage: 230.2,
    outputVoltage: 138,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Within Limit",
    actionNeeded: "No action needed",
  },
  {
    time: "3:00 PM",
    tapPosition: 2,
    inputVoltage: 231,
    outputVoltage: 138.4,
    targetVoltage: 138,
    tapMovement: "Up",
    thresholdDeviation: "Within Limit",
    actionNeeded: "No action needed",
  },
  {
    time: "6:00 PM",
    tapPosition: 2,
    inputVoltage: 230,
    outputVoltage: 137.8,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Slightly Low",
    actionNeeded: "Monitor voltage input",
  },
  {
    time: "9:00 PM",
    tapPosition: 3,
    inputVoltage: 232,
    outputVoltage: 139,
    targetVoltage: 138,
    tapMovement: "Up",
    thresholdDeviation: "Deviation >5%",
    actionNeeded: "Tap adjusted to compensate",
  },
  {
    time: "12:00 AM",
    tapPosition: 3,
    inputVoltage: 231.5,
    outputVoltage: 138.7,
    targetVoltage: 138,
    tapMovement: "No",
    thresholdDeviation: "Slightly Low",
    actionNeeded: "Stable after correction",
  },
]

// ATR-3 specific OLTC data
const atr3OLTCData = [
  {
    time: "6:00 AM",
    tapPosition: 5,
    inputVoltage: 220,
    outputVoltage: 132.2,
    targetVoltage: 132,
    tapMovement: 1,
    percentDeviation: 0.15,
    actionNeeded: "✅ Normal – within acceptable range",
  },
  {
    time: "9:00 AM",
    tapPosition: 7,
    inputVoltage: 219,
    outputVoltage: 131.8,
    targetVoltage: 132,
    tapMovement: 2,
    percentDeviation: -0.15,
    actionNeeded: "✅ Normal – slight undervoltage, no action needed",
  },
  {
    time: "12:00 PM",
    tapPosition: 6,
    inputVoltage: 220,
    outputVoltage: 132,
    targetVoltage: 132,
    tapMovement: -1,
    percentDeviation: 0.0,
    actionNeeded: "✅ Stable – no action required",
  },
  {
    time: "3:00 PM",
    tapPosition: 4,
    inputVoltage: 221,
    outputVoltage: 132.5,
    targetVoltage: 132,
    tapMovement: -2,
    percentDeviation: 0.38,
    actionNeeded: "⚠️ Monitor – elevated output, if rising trend",
  },
  {
    time: "6:00 PM",
    tapPosition: 3,
    inputVoltage: 222,
    outputVoltage: 132.8,
    targetVoltage: 132,
    tapMovement: -1,
    percentDeviation: 0.61,
    actionNeeded: "⚠️ Watch – reduce tap if voltage continues rising",
  },
  {
    time: "9:00 PM",
    tapPosition: 5,
    inputVoltage: 220,
    outputVoltage: 132.1,
    targetVoltage: 132,
    tapMovement: 2,
    percentDeviation: 0.08,
    actionNeeded: "✅ Normal – stable output",
  },
  {
    time: "12:00 AM",
    tapPosition: 6,
    inputVoltage: 219,
    outputVoltage: 132,
    targetVoltage: 132,
    tapMovement: 1,
    percentDeviation: 0.0,
    actionNeeded: "✅ Normal – no immediate action",
  },
]

// PTR-1 specific OLTC data
const ptr1OLTCData = [
  {
    time: "6:00 AM",
    tapPosition: 3,
    inputVoltage: 132,
    outputVoltage: 34.2,
    targetVoltage: 34.5,
    tapMovement: "Up",
    percentDeviation: -0.87,
    actionNeeded: "Within limits; monitor load conditions.",
  },
  {
    time: "9:00 AM",
    tapPosition: 4,
    inputVoltage: 132,
    outputVoltage: 34.8,
    targetVoltage: 34.5,
    tapMovement: "Down",
    percentDeviation: 0.87,
    actionNeeded: "Voltage high but within range; adjust if trend continues upward.",
  },
  {
    time: "12:00 PM",
    tapPosition: 5,
    inputVoltage: 132,
    outputVoltage: 34.5,
    targetVoltage: 34.5,
    tapMovement: "No",
    percentDeviation: 0,
    actionNeeded: "Stable; no action needed.",
  },
  {
    time: "3:00 PM",
    tapPosition: 4,
    inputVoltage: 132,
    outputVoltage: 34.4,
    targetVoltage: 34.5,
    tapMovement: "No",
    percentDeviation: -0.29,
    actionNeeded: "Well within tolerance. Continue monitoring.",
  },
  {
    time: "6:00 PM",
    tapPosition: 3,
    inputVoltage: 132,
    outputVoltage: 34.5,
    targetVoltage: 34.5,
    tapMovement: "No",
    percentDeviation: 0,
    actionNeeded: "Ideal output; no action needed.",
  },
  {
    time: "9:00 PM",
    tapPosition: 3,
    inputVoltage: 132,
    outputVoltage: 34.4,
    targetVoltage: 34.5,
    tapMovement: "No",
    percentDeviation: -0.29,
    actionNeeded: "Stable; continue monitoring.",
  },
  {
    time: "12:00 AM",
    tapPosition: 2,
    inputVoltage: 132,
    outputVoltage: 34.3,
    targetVoltage: 34.5,
    tapMovement: "Up",
    percentDeviation: -0.58,
    actionNeeded: "Slight undervoltage; acceptable. Tap raise not urgent but observe if persists.",
  },
]

// PTR-2 specific OLTC data
const ptr2OLTCData = [
  {
    time: "6:00 AM",
    tapPosition: 3,
    inputVoltage: 132,
    outputVoltage: 34.2,
    targetVoltage: 34.5,
    tapMovement: "Up",
    percentDeviation: -0.87,
    actionNeeded: "Slight undervoltage; inspect tap changer; monitor trend.",
  },
  {
    time: "9:00 AM",
    tapPosition: 4,
    inputVoltage: 132,
    outputVoltage: 34.8,
    targetVoltage: 34.5,
    tapMovement: "Down",
    percentDeviation: 0.87,
    actionNeeded: "Within limit but near upper side; adjust tap if sustained.",
  },
  {
    time: "12:00 PM",
    tapPosition: 5,
    inputVoltage: 132,
    outputVoltage: 34.5,
    targetVoltage: 34.5,
    tapMovement: "Down",
    percentDeviation: 0.0,
    actionNeeded: "Voltage at target. Continue monitoring.",
  },
  {
    time: "3:00 PM",
    tapPosition: 4,
    inputVoltage: 132,
    outputVoltage: 34.4,
    targetVoltage: 34.5,
    tapMovement: "No",
    percentDeviation: -0.29,
    actionNeeded: "Near target. Stable. Check for load variation if any.",
  },
  {
    time: "6:00 PM",
    tapPosition: 3,
    inputVoltage: 132,
    outputVoltage: 34.5,
    targetVoltage: 34.5,
    tapMovement: "No",
    percentDeviation: 0.0,
    actionNeeded: "Perfect condition. No action required.",
  },
  {
    time: "9:00 PM",
    tapPosition: 3,
    inputVoltage: 132,
    outputVoltage: 34.4,
    targetVoltage: 34.5,
    tapMovement: "No",
    percentDeviation: -0.29,
    actionNeeded: "Stable. Continue routine checks.",
  },
  {
    time: "12:00 AM",
    tapPosition: 2,
    inputVoltage: 132,
    outputVoltage: 34.3,
    targetVoltage: 34.5,
    tapMovement: "Up",
    percentDeviation: -0.58,
    actionNeeded: "Slight undervoltage; minor tap raise if it persists.",
  },
]

// PTR-3 specific OLTC data
const ptr3OLTCData = [
  {
    time: "6:00 AM",
    tapPosition: 1,
    inputVoltage: 220,
    outputVoltage: 36,
    targetVoltage: 36,
    tapMovement: "No",
    thresholdDeviation: 0,
    actionNeeded: "Voltage within range. No action needed.",
  },
  {
    time: "9:00 AM",
    tapPosition: 1,
    inputVoltage: 220,
    outputVoltage: 35.8,
    targetVoltage: 36,
    tapMovement: "Up",
    thresholdDeviation: 0.2,
    actionNeeded: "Slight undervoltage. Tap raised proactively. Monitor trend.",
  },
  {
    time: "12:00 PM",
    tapPosition: 2,
    inputVoltage: 220,
    outputVoltage: 36.2,
    targetVoltage: 36,
    tapMovement: "Down",
    thresholdDeviation: 0.2,
    actionNeeded: "Slight overvoltage. Tap adjusted correctly. No action needed.",
  },
  {
    time: "3:00 PM",
    tapPosition: 2,
    inputVoltage: 220,
    outputVoltage: 36.1,
    targetVoltage: 36,
    tapMovement: "No",
    thresholdDeviation: 0.1,
    actionNeeded: "Voltage stable. Continue monitoring.",
  },
  {
    time: "6:00 PM",
    tapPosition: 1,
    inputVoltage: 220,
    outputVoltage: 36,
    targetVoltage: 36,
    tapMovement: "No",
    thresholdDeviation: 0,
    actionNeeded: "Tap stable. No action required.",
  },
  {
    time: "9:00 PM",
    tapPosition: 1,
    inputVoltage: 220,
    outputVoltage: 35.9,
    targetVoltage: 36,
    tapMovement: "No",
    thresholdDeviation: 0.1,
    actionNeeded: "Output stable. No action required.",
  },
  {
    time: "12:00 AM",
    tapPosition: 1,
    inputVoltage: 220,
    outputVoltage: 35.7,
    targetVoltage: 36,
    tapMovement: "No",
    thresholdDeviation: 0.3,
    actionNeeded: "Slight undervoltage. Continue monitoring. No immediate action.",
  },
]

// PTR-4 specific OLTC data
const ptr4OLTCData = [
  {
    time: "6:00 AM",
    tapPosition: 2,
    inputVoltage: 218,
    outputVoltage: 35.5,
    targetVoltage: 36,
    tapMovement: "Down",
    thresholdDeviation: 0.5,
    actionNeeded: "Adjust tap to stabilize output voltage.",
  },
  {
    time: "9:00 AM",
    tapPosition: 3,
    inputVoltage: 223,
    outputVoltage: 36.5,
    targetVoltage: 36,
    tapMovement: "Up",
    thresholdDeviation: 0.5,
    actionNeeded: "Monitor voltage closely, ensure cooling.",
  },
  {
    time: "12:00 PM",
    tapPosition: 1,
    inputVoltage: 210,
    outputVoltage: 34.8,
    targetVoltage: 36,
    tapMovement: "No",
    thresholdDeviation: 1.2,
    actionNeeded: "Check tap changer for slight deviation.",
  },
  {
    time: "3:00 PM",
    tapPosition: 2,
    inputVoltage: 215,
    outputVoltage: 35,
    targetVoltage: 36,
    tapMovement: "Down",
    thresholdDeviation: 1,
    actionNeeded: "Monitor and adjust if deviation persists.",
  },
  {
    time: "6:00 PM",
    tapPosition: 1,
    inputVoltage: 220,
    outputVoltage: 35.7,
    targetVoltage: 36,
    tapMovement: "No",
    thresholdDeviation: 0.3,
    actionNeeded: "Voltage within acceptable limits.",
  },
  {
    time: "9:00 PM",
    tapPosition: 2,
    inputVoltage: 217,
    outputVoltage: 36,
    targetVoltage: 36,
    tapMovement: "Up",
    thresholdDeviation: 0,
    actionNeeded: "Voltage stable, no action needed.",
  },
  {
    time: "12:00 AM",
    tapPosition: 1,
    inputVoltage: 214,
    outputVoltage: 35.4,
    targetVoltage: 36,
    tapMovement: "Down",
    thresholdDeviation: 0.6,
    actionNeeded: "Maintain observation, minor adjustments may be needed.",
  },
]

const getCurrentData = (selectedTransformer: string) => {
  switch (selectedTransformer) {
    case "ATR-1":
      return atr1OLTCData
    case "ATR-2":
      return atr2OLTCData
    case "ATR-3":
      return atr3OLTCData
    case "PTR-1":
      return ptr1OLTCData
    case "PTR-2":
      return ptr2OLTCData
    case "PTR-3":
      return ptr3OLTCData
    case "PTR-4":
      return ptr4OLTCData
    default:
      return []
  }
}

const getYAxisDomain = (selectedTransformer: string) => {
  switch (selectedTransformer) {
    case "ATR-1":
    case "ATR-2":
      return [135, 142]
    case "ATR-3":
      return [131, 134]
    case "PTR-1":
    case "PTR-2":
      return [34, 35]
    case "PTR-3":
      return [35.5, 36.5]
    case "PTR-4":
      return [34.5, 37]
    default:
      return [0, 100]
  }
}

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

interface OLTCStatusProps {
  detailed?: boolean
  selectedTransformer?: string
}

export function OLTCStatus({ detailed = false, selectedTransformer = "ATR-1" }: OLTCStatusProps) {
  const currentCoolingData = getCurrentData(selectedTransformer)
  const yAxisDomain = getYAxisDomain(selectedTransformer)
  const currentData = currentCoolingData.length > 0 ? currentCoolingData[currentCoolingData.length - 1] : null
  const currentPosition = currentData?.tapPosition || 0

  const isATR1 = selectedTransformer === "ATR-1"
  const isATR2 = selectedTransformer === "ATR-2"
  const isATR3 = selectedTransformer === "ATR-3"
  const isPTR1 = selectedTransformer === "PTR-1"
  const isPTR2 = selectedTransformer === "PTR-2"
  const isPTR3 = selectedTransformer === "PTR-3"
  const isPTR4 = selectedTransformer === "PTR-4"

  if (detailed) {
    if (currentCoolingData.length > 0) {
      return (
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-sm text-muted-foreground">Current Position</div>
              <div className="text-3xl font-bold">{currentPosition}</div>
              <div className="text-xs text-muted-foreground">
                {isATR3
                  ? currentData?.actionNeeded
                  : `${currentData?.thresholdDeviation || currentData?.percentDeviation + "%"} - ${currentData?.actionNeeded}`}
              </div>
            </div>
            <div className="flex flex-col items-end">
              <Badge
                className={
                  isATR3
                    ? currentData?.actionNeeded?.includes("✅")
                      ? "bg-green-500 hover:bg-green-500/80"
                      : "bg-yellow-500 hover:bg-yellow-500/80"
                    : isATR1 || isATR2
                      ? currentData?.thresholdDeviation === "Within Limit"
                        ? "bg-green-500 hover:bg-green-500/80"
                        : "bg-yellow-500 hover:bg-yellow-500/80"
                      : "bg-green-500 hover:bg-green-500/80"
                }
              >
                {isATR3
                  ? currentData?.actionNeeded?.includes("✅")
                    ? "Normal"
                    : "Monitor"
                  : isATR1 || isATR2
                    ? currentData?.thresholdDeviation === "Within Limit"
                      ? "Normal"
                      : "Monitor"
                    : "Normal"}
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
                    The On-Load Tap Changer adjusts transformer voltage while the transformer remains energized. It
                    maintains output voltage within acceptable limits.
                  </p>
                  <p>
                    <strong>Tap Position</strong>: Shows current voltage adjustment setting. Higher positions increase
                    output voltage.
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
                  <LineChart data={currentCoolingData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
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
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">
                                    {isATR3 || isPTR1 || isPTR2 ? "% Deviation" : "Status"}
                                  </span>
                                  <span className="font-bold">
                                    {isATR3 || isPTR1 || isPTR2 ? `${data.percentDeviation}%` : data.thresholdDeviation}
                                  </span>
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
                  {isATR3 ? (
                    <>
                      <li>Output voltage maintained close to target (132 kV)</li>
                      <li>Tap position varied from 3 to 7 throughout the day</li>
                      <li>Peak deviation of 0.61% observed at 6:00 PM</li>
                      <li>System responding appropriately to input voltage variations</li>
                    </>
                  ) : isATR1 || isATR2 ? (
                    <>
                      <li>Output voltage maintained close to target (138 kV)</li>
                      <li>Tap position adjusted from 1 to 3 throughout the day</li>
                      <li>Minor deviations observed at 6:00 PM and 12:00 AM</li>
                      <li>System responding appropriately to input voltage variations</li>
                    </>
                  ) : isPTR3 ? (
                    <>
                      <li>Output voltage maintained close to target (36 kV)</li>
                      <li>Tap position varied between 1 and 2</li>
                      <li>Minor voltage fluctuations within acceptable range</li>
                      <li>Proactive tap adjustments maintaining stability</li>
                    </>
                  ) : (
                    <>
                      <li>Output voltage maintained close to target ({currentData?.targetVoltage} kV)</li>
                      <li>Tap position adjustments responding to load variations</li>
                      <li>Voltage deviations within acceptable operational limits</li>
                      <li>System maintaining stable voltage regulation</li>
                    </>
                  )}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="position" className="space-y-4">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentCoolingData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="time" />
                    <YAxis
                      domain={
                        isATR3
                          ? [2, 8]
                          : isATR1 || isATR2
                            ? [0, 5]
                            : isPTR1 || isPTR2
                              ? [1, 6]
                              : isPTR3
                                ? [0, 3]
                                : isPTR4
                                  ? [0, 4]
                                  : [0, 5]
                      }
                    />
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
                                  <span className="text-muted-foreground">
                                    {isATR3
                                      ? `${data.tapMovement > 0 ? "+" : ""}${data.tapMovement}`
                                      : data.tapMovement}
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
                  {isATR3 ? (
                    <>
                      <li>Started at position 5, peaked at position 7 (9:00 AM)</li>
                      <li>Lowest position 3 reached at 6:00 PM due to high input voltage</li>
                      <li>Position changes correlate with input voltage variations (219-222 kV)</li>
                      <li>Effective voltage regulation maintained within ±0.61% deviation</li>
                    </>
                  ) : isATR1 || isATR2 ? (
                    <>
                      <li>Started at position 1 (6:00 AM - 12:00 PM)</li>
                      <li>Moved to position 2 at 3:00 PM due to voltage requirements</li>
                      <li>Further adjusted to position 3 at 9:00 PM for compensation</li>
                      <li>Position changes correlate with input voltage variations</li>
                    </>
                  ) : (
                    <>
                      <li>Tap positions adjusted based on voltage regulation needs</li>
                      <li>Position changes respond to input voltage variations</li>
                      <li>System maintains optimal voltage output through strategic positioning</li>
                      <li>Regular monitoring ensures stable operation</li>
                    </>
                  )}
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
                    <th className="p-2 text-left">{isATR3 || isPTR1 || isPTR2 ? "% Deviation" : "Status"}</th>
                  </tr>
                </thead>
                <tbody>
                  {currentCoolingData.slice(-4).map((data, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-muted/20" : ""}>
                      <td className="p-2">{data.time}</td>
                      <td className="p-2">{data.tapPosition}</td>
                      <td className="p-2">{data.outputVoltage}</td>
                      <td className="p-2">
                        {isATR3 || isPTR1 || isPTR2 ? `${data.percentDeviation}%` : data.thresholdDeviation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )
    } else {
      return (
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-sm text-muted-foreground">Current Position</div>
              <div className="text-3xl font-bold">-</div>
              <div className="text-xs text-muted-foreground">No data available</div>
            </div>
            <div className="flex flex-col items-end">
              <Badge className="bg-gray-500 hover:bg-gray-500/80">No Data</Badge>
            </div>
          </div>
          <div className="flex-grow flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p className="text-sm">No OLTC data available</p>
              <p className="text-xs">Graph structure ready for data input</p>
            </div>
          </div>
        </div>
      )
    }
  }

  // Simple view
  if (currentCoolingData.length > 0) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-sm text-muted-foreground">Current Position</div>
            <div className="text-3xl font-bold">{currentPosition}</div>
            <div className="text-xs text-muted-foreground">
              {isATR3 || isPTR1 || isPTR2
                ? `${currentData?.percentDeviation}% deviation - Output: ${currentData?.outputVoltage} kV`
                : `${currentData?.thresholdDeviation} - Output: ${currentData?.outputVoltage} kV`}
            </div>
          </div>
          <div className="flex flex-col items-end">
            <Badge
              className={
                isATR3
                  ? currentData?.actionNeeded?.includes("✅")
                    ? "bg-green-500 hover:bg-green-500/80"
                    : "bg-yellow-500 hover:bg-yellow-500/80"
                  : isATR1 || isATR2
                    ? currentData?.thresholdDeviation === "Within Limit"
                      ? "bg-green-500 hover:bg-green-500/80"
                      : "bg-yellow-500 hover:bg-yellow-500/80"
                    : "bg-green-500 hover:bg-green-500/80"
              }
            >
              {isATR3
                ? currentData?.actionNeeded?.includes("✅")
                  ? "Normal"
                  : "Monitor"
                : isATR1 || isATR2
                  ? currentData?.thresholdDeviation === "Within Limit"
                    ? "Normal"
                    : "Monitor"
                  : "Normal"}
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
                  The On-Load Tap Changer adjusts transformer voltage while the transformer remains energized. It
                  maintains output voltage within acceptable limits.
                </p>
                <p>
                  <strong>Tap Position</strong>: Shows current voltage adjustment setting. Higher positions increase
                  output voltage.
                </p>
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <div className="flex-grow">
          <div className="h-[150px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentCoolingData.slice(-4)} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                <XAxis dataKey="time" />
                <YAxis domain={yAxisDomain} />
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
          <div className="text-xs text-muted-foreground">
            Action: {isATR3 ? currentData?.actionNeeded?.replace(/[✅⚠️]/g, "").trim() : currentData?.actionNeeded}
          </div>
        </div>
      </div>
    )
  } else {
    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-sm text-muted-foreground">Current Position</div>
            <div className="text-3xl font-bold">-</div>
            <div className="text-xs text-muted-foreground">No data available</div>
          </div>
          <div className="flex flex-col items-end">
            <Badge className="bg-gray-500 hover:bg-gray-500/80">No Data</Badge>
          </div>
        </div>
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <p className="text-sm">No OLTC data available</p>
            <p className="text-xs">Ready for data input</p>
          </div>
        </div>
      </div>
    )
  }
}
