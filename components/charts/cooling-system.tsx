"use client"

import { useState } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Info, HelpCircle } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const coolingStages = [
  { name: "ONAN", status: "active", efficiency: 85, description: "Oil Natural Air Natural" },
  { name: "ONAF 1", status: "active", efficiency: 90, description: "Oil Natural Air Forced (Fan 1)" },
  { name: "ONAF 2", status: "standby", efficiency: 0, description: "Oil Natural Air Forced (Fan 2)" },
  { name: "OFAF", status: "disabled", efficiency: 0, description: "Oil Forced Air Forced" },
]

const efficiencyData = [
  { name: "00:00", value: 82 },
  { name: "04:00", value: 80 },
  { name: "08:00", value: 85 },
  { name: "12:00", value: 92 },
  { name: "16:00", value: 88 },
  { name: "20:00", value: 85 },
]

// ATR-1 specific cooling data
const atr1CoolingData = [
  {
    time: "6:00 AM",
    otiReading: 33.2,
    wtiReading: 46.1,
    coolingMode: "Natural",
    threshold: "<65 (OTI)",
    actionTriggered: "No",
    actionNeeded: "All systems normal",
  },
  {
    time: "9:00 AM",
    otiReading: 32.5,
    wtiReading: 44.8,
    coolingMode: "Natural",
    threshold: "<65 (OTI)",
    actionTriggered: "No",
    actionNeeded: "Normal operation",
  },
  {
    time: "12:00 PM",
    otiReading: 32.8,
    wtiReading: 45.2,
    coolingMode: "Natural",
    threshold: "<65 (OTI)",
    actionTriggered: "No",
    actionNeeded: "No action required",
  },
  {
    time: "3:00 PM",
    otiReading: 35.4,
    wtiReading: 48.7,
    coolingMode: "Fan + Pump",
    threshold: ">65 (OTI), >75 (WTI)",
    actionTriggered: "Fan ON, Pump ON",
    actionNeeded: "Inspect pump flow and temperature rise",
  },
  {
    time: "6:00 PM",
    otiReading: 39.7,
    wtiReading: 54.9,
    coolingMode: "Natural",
    threshold: "<65 (OTI)",
    actionTriggered: "No",
    actionNeeded: "Monitor trend",
  },
  {
    time: "9:00 PM",
    otiReading: 44.9,
    wtiReading: 61.3,
    coolingMode: "Fan",
    threshold: ">65 (OTI)",
    actionTriggered: "Fan ON",
    actionNeeded: "Monitor fan speed & noise",
  },
  {
    time: "12:00 AM",
    otiReading: 49.3,
    wtiReading: 69.6,
    coolingMode: "Fan + Pump",
    threshold: ">65 (OTI), >75 (WTI)",
    actionTriggered: "Fan ON, Pump ON",
    actionNeeded: "Check oil circulation & fan operation",
  },
]

// ATR-2 specific cooling data
const atr2CoolingData = [
  {
    time: "6:00 AM",
    otiReading: 55,
    wtiReading: 60,
    coolingMode: "Natural",
    threshold: "85",
    actionTriggered: "No",
    actionNeeded: "Continue monitoring, no action needed.",
  },
  {
    time: "9:00 AM",
    otiReading: 60,
    wtiReading: 65,
    coolingMode: "Fan",
    threshold: "85",
    actionTriggered: "Yes",
    actionNeeded: "Increase fan speed, check for airflow blockage.",
  },
  {
    time: "12:00 PM",
    otiReading: 70,
    wtiReading: 75,
    coolingMode: "Pump",
    threshold: "85",
    actionTriggered: "Yes",
    actionNeeded: "Inspect pump operation, ensure proper cooling.",
  },
  {
    time: "3:00 PM",
    otiReading: 80,
    wtiReading: 85,
    coolingMode: "Fan",
    threshold: "85",
    actionTriggered: "Yes",
    actionNeeded: "Increase fan speed, monitor temperatures closely.",
  },
  {
    time: "6:00 PM",
    otiReading: 75,
    wtiReading: 80,
    coolingMode: "Natural",
    threshold: "85",
    actionTriggered: "No",
    actionNeeded: "Continue monitoring, no action needed.",
  },
  {
    time: "9:00 PM",
    otiReading: 70,
    wtiReading: 88,
    coolingMode: "Fan",
    threshold: "85",
    actionTriggered: "Yes",
    actionNeeded: "Fan running – confirm temperature drop, verify control logic functioning.",
  },
  {
    time: "12:00 AM",
    otiReading: 65,
    wtiReading: 70,
    coolingMode: "Natural",
    threshold: "85",
    actionTriggered: "No",
    actionNeeded: "Temperatures within limits – maintain regular monitoring.",
  },
]

// ATR-3 specific cooling data
const atr3CoolingData = [
  {
    time: "6:00 AM",
    otiReading: 55,
    wtiReading: 58,
    coolingMode: "Natural",
    threshold: "<65 (OTI)",
    actionTriggered: "No",
    actionNeeded: "✅ Normal – No cooling required",
  },
  {
    time: "9:00 AM",
    otiReading: 66,
    wtiReading: 70,
    coolingMode: "Fan",
    threshold: ">65 (OTI)",
    actionTriggered: "Fan ON",
    actionNeeded: "✅ Monitor fan performance",
  },
  {
    time: "12:00 PM",
    otiReading: 78,
    wtiReading: 83,
    coolingMode: "Pump",
    threshold: ">75 (WTI)",
    actionTriggered: "Pump ON",
    actionNeeded: "✅ Ensure oil circulation is proper",
  },
  {
    time: "3:00 PM",
    otiReading: 62,
    wtiReading: 64,
    coolingMode: "Natural",
    threshold: "<65 (OTI)",
    actionTriggered: "Fan OFF",
    actionNeeded: "✅ Maintain regular fan testing",
  },
  {
    time: "6:00 PM",
    otiReading: 58,
    wtiReading: 61,
    coolingMode: "Natural",
    threshold: "<65 (OTI)",
    actionTriggered: "No",
    actionNeeded: "✅ All systems normal",
  },
  {
    time: "9:00 PM",
    otiReading: 60,
    wtiReading: 63,
    coolingMode: "Natural",
    threshold: "<65 (OTI)",
    actionTriggered: "No",
    actionNeeded: "✅ Normal – temperatures within safe range",
  },
  {
    time: "12:00 AM",
    otiReading: 67,
    wtiReading: 72,
    coolingMode: "Fan",
    threshold: ">65 (OTI)",
    actionTriggered: "Fan ON",
    actionNeeded: "✅ Observe for sustained high OTI",
  },
]

// PTR-1 specific cooling data
const ptr1CoolingData = [
  {
    time: "6:00 AM",
    otiReading: 55,
    wtiReading: 60,
    coolingMode: "Natural",
    threshold: "65/75",
    actionTriggered: "No",
    actionNeeded: "Normal operation",
  },
  {
    time: "9:00 AM",
    otiReading: 65,
    wtiReading: 70,
    coolingMode: "Fan (ONAF)",
    threshold: "65/75",
    actionTriggered: "Yes (Fan ON)",
    actionNeeded: "Monitor fan performance",
  },
  {
    time: "12:00 PM",
    otiReading: 75,
    wtiReading: 80,
    coolingMode: "Fan + Pump",
    threshold: "65/75",
    actionTriggered: "Yes (Pump ON)",
    actionNeeded: "Check pump operation",
  },
  {
    time: "3:00 PM",
    otiReading: 85,
    wtiReading: 90,
    coolingMode: "Fan + Pump",
    threshold: "65/75",
    actionTriggered: "Yes (Max Cooling)",
    actionNeeded: "Maximum cooling engaged",
  },
  {
    time: "6:00 PM",
    otiReading: 70,
    wtiReading: 75,
    coolingMode: "Fan (ONAF)",
    threshold: "65/75",
    actionTriggered: "Yes (Fan ON)",
    actionNeeded: "Continue fan operation",
  },
  {
    time: "9:00 PM",
    otiReading: 72,
    wtiReading: 80,
    coolingMode: "Fan + Pump",
    threshold: "65/75",
    actionTriggered: "Yes (Pump ON)",
    actionNeeded: "Pump and fan active",
  },
  {
    time: "12:00 AM",
    otiReading: 65,
    wtiReading: 65,
    coolingMode: "Fan (ONAF)",
    threshold: "65/75",
    actionTriggered: "Yes (Fan ON)",
    actionNeeded: "Fan cooling active",
  },
]

// PTR-2 specific cooling data
const ptr2CoolingData = [
  {
    time: "6:00 AM",
    otiReading: 70,
    wtiReading: 75,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "All parameters within limits. Continue monitoring.",
  },
  {
    time: "9:00 AM",
    otiReading: 80,
    wtiReading: 85,
    coolingMode: "Pump + Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "Cooling system operating normally. Monitor temperature rise closely.",
  },
  {
    time: "12:00 PM",
    otiReading: 90,
    wtiReading: 95,
    coolingMode: "Pump + Fan",
    threshold: "95",
    actionTriggered: "Yes",
    actionNeeded: "WTI reached threshold. Inspect cooling system for responsiveness.",
  },
  {
    time: "3:00 PM",
    otiReading: 85,
    wtiReading: 90,
    coolingMode: "Pump + Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "WTI elevated. Pump should be active. Confirm system automation.",
  },
  {
    time: "6:00 PM",
    otiReading: 75,
    wtiReading: 80,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "Temperatures stable. Cooling working normally.",
  },
  {
    time: "9:00 PM",
    otiReading: 78,
    wtiReading: 82,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "No immediate concern. Maintain regular checks.",
  },
  {
    time: "12:00 AM",
    otiReading: 72,
    wtiReading: 74,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "Temperatures within limits. Routine monitoring continues.",
  },
]

// PTR-3 specific cooling data
const ptr3CoolingData = [
  {
    time: "6:00 AM",
    otiReading: 75,
    wtiReading: 80,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "Cooling not needed. Temp below threshold.",
  },
  {
    time: "9:00 AM",
    otiReading: 85,
    wtiReading: 90,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "Yes",
    actionNeeded: "Fan activation is appropriate. Monitor performance.",
  },
  {
    time: "12:00 PM",
    otiReading: 95,
    wtiReading: 95,
    coolingMode: "Pump + Fan",
    threshold: "95",
    actionTriggered: "Yes",
    actionNeeded: "Inspect cooling system, maintain optimal flow and ventilation.",
  },
  {
    time: "3:00 PM",
    otiReading: 100,
    wtiReading: 100,
    coolingMode: "Pump + Fan",
    threshold: "95",
    actionTriggered: "Yes",
    actionNeeded: "Critical temp reached. Ensure full cooling engaged. Schedule detailed inspection.",
  },
  {
    time: "6:00 PM",
    otiReading: 90,
    wtiReading: 90,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "Yes",
    actionNeeded: "Normal cooling behavior. Continue monitoring.",
  },
  {
    time: "9:00 PM",
    otiReading: 78,
    wtiReading: 85,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "Temperatures dropping. Maintain regular checks.",
  },
  {
    time: "12:00 AM",
    otiReading: 70,
    wtiReading: 78,
    coolingMode: "Fan",
    threshold: "95",
    actionTriggered: "No",
    actionNeeded: "Cooling system not required. Temps within normal range.",
  },
]

// PTR-4 specific cooling data
const ptr4CoolingData = [
  {
    time: "6:00 AM",
    otiReading: 80,
    wtiReading: 85,
    coolingMode: "Fan",
    threshold: "95/105",
    actionTriggered: "No",
    actionNeeded: "Continue monitoring, no action needed.",
  },
  {
    time: "9:00 AM",
    otiReading: 90,
    wtiReading: 95,
    coolingMode: "Pump + Fan",
    threshold: "95/105",
    actionTriggered: "Yes",
    actionNeeded: "Monitor cooling system performance, check for any issues.",
  },
  {
    time: "12:00 PM",
    otiReading: 95,
    wtiReading: 100,
    coolingMode: "Pump + Fan",
    threshold: "95/105",
    actionTriggered: "Yes",
    actionNeeded: "Inspect cooling system, ensure proper function.",
  },
  {
    time: "3:00 PM",
    otiReading: 100,
    wtiReading: 105,
    coolingMode: "Pump + Fan",
    threshold: "95/105",
    actionTriggered: "Yes",
    actionNeeded: "Immediate action required, verify cooling efficiency.",
  },
  {
    time: "6:00 PM",
    otiReading: 85,
    wtiReading: 90,
    coolingMode: "Pump + Fan",
    threshold: "95/105",
    actionTriggered: "No",
    actionNeeded: "Continue monitoring, ensure cooling remains stable.",
  },
  {
    time: "9:00 PM",
    otiReading: 93,
    wtiReading: 96,
    coolingMode: "Pump + Fan",
    threshold: "95/105",
    actionTriggered: "No",
    actionNeeded: "Slight temp increase; verify fan speed and pump flow rate.",
  },
  {
    time: "12:00 AM",
    otiReading: 91,
    wtiReading: 94,
    coolingMode: "Fan",
    threshold: "95/105",
    actionTriggered: "No",
    actionNeeded: "Temperature dropped; system operating normally.",
  },
]

// Function to get status description
const getStatusDescription = (status) => {
  switch (status) {
    case "active":
      return "Currently running and removing heat"
    case "standby":
      return "Ready to activate when needed"
    case "disabled":
      return "Not currently in use"
    default:
      return ""
  }
}

// Function to get efficiency rating
const getEfficiencyRating = (value) => {
  if (value > 90) return { rating: "Excellent", color: "text-green-500" }
  if (value > 80) return { rating: "Good", color: "text-green-500" }
  if (value > 70) return { rating: "Fair", color: "text-orange-500" }
  return { rating: "Poor", color: "text-red-500" }
}

// Function to get cooling mode status
const getCoolingModeStatus = (mode) => {
  switch (mode) {
    case "Natural":
      return { status: "Normal", color: "bg-green-500" }
    case "Fan":
      return { status: "Active", color: "bg-blue-500" }
    case "Fan + Pump":
      return { status: "High", color: "bg-orange-500" }
    case "Pump":
      return { status: "High", color: "bg-orange-500" }
    default:
      return { status: "Unknown", color: "bg-gray-500" }
  }
}

export function CoolingSystem({ detailed = false, selectedTransformer = "ATR-1" }) {
  const [activeTab, setActiveTab] = useState("status")

  const isATR1 = selectedTransformer === "ATR-1"
  const isATR2 = selectedTransformer === "ATR-2"
  const isATR3 = selectedTransformer === "ATR-3"
  const isPTR1 = selectedTransformer === "PTR-1"
  const isPTR2 = selectedTransformer === "PTR-2"
  const isPTR3 = selectedTransformer === "PTR-3"
  const isPTR4 = selectedTransformer === "PTR-4"

  const getCurrentData = () => {
    if (isATR1) return atr1CoolingData
    if (isATR2) return atr2CoolingData
    if (isATR3) return atr3CoolingData
    if (isPTR1) return ptr1CoolingData
    if (isPTR2) return ptr2CoolingData
    if (isPTR3) return ptr3CoolingData
    if (isPTR4) return ptr4CoolingData
    return []
  }

  const getYAxisDomain = () => {
    if (isATR1) return [30, 75]
    if (isATR2) return [50, 90]
    if (isATR3) return [50, 85]
    if (isPTR1) return [50, 95]
    if (isPTR2) return [65, 100]
    if (isPTR3) return [65, 105]
    if (isPTR4) return [75, 110]
    return [30, 100]
  }

  const currentCoolingData = getCurrentData()
  const yAxisDomain = getYAxisDomain()

  if (detailed && currentCoolingData.length > 0) {
    const currentData = currentCoolingData[currentCoolingData.length - 1]

    return (
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="status">Temperature Monitoring</TabsTrigger>
          <TabsTrigger value="efficiency">Cooling Mode History</TabsTrigger>
        </TabsList>
        <TabsContent value="status" className="pt-4">
          <div className="flex justify-between items-start mb-2">
            <div className="text-xs text-muted-foreground flex items-start gap-1">
              <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
              <span>OTI and WTI temperature readings with cooling system response.</span>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button className="inline-flex">
                  <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-3 text-xs">
                <h4 className="font-medium mb-1">Understanding Temperature Monitoring</h4>
                <p className="mb-2">The cooling system monitors two key temperatures:</p>
                <ul className="space-y-1 list-disc pl-4 mb-2">
                  <li>
                    <strong>OTI</strong>: Oil Temperature Indicator - monitors oil temperature for cooling efficiency
                  </li>
                  <li>
                    <strong>WTI</strong>: Winding Temperature Indicator - monitors winding temperature for insulation
                    protection
                  </li>
                </ul>
                <div className="grid grid-cols-3 gap-1 mt-2">
                  <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded text-center">
                    <div className="font-medium">Natural</div>
                    <div className="text-green-700 dark:text-green-400">Basic cooling</div>
                  </div>
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-1 rounded text-center">
                    <div className="font-medium">Fan</div>
                    <div className="text-blue-700 dark:text-blue-400">Enhanced cooling</div>
                  </div>
                  <div className="bg-orange-100 dark:bg-orange-900/30 p-1 rounded text-center">
                    <div className="font-medium">Pump</div>
                    <div className="text-orange-700 dark:text-orange-400">Maximum cooling</div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentCoolingData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" label={{ value: "Time", position: "insideBottom", offset: -5, fontSize: 12 }} />
                <YAxis
                  label={{ value: "Temperature (°C)", angle: -90, position: "insideLeft", fontSize: 12 }}
                  domain={yAxisDomain}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      const modeStatus = getCoolingModeStatus(data.coolingMode)
                      return (
                        <div className="rounded-lg border bg-background p-3 shadow-sm">
                          <div className="font-bold mb-2">{label}</div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">OTI Reading</span>
                              <span className="font-bold">{data.otiReading}°C</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">WTI Reading</span>
                              <span className="font-bold">{data.wtiReading}°C</span>
                            </div>
                            <div className="flex flex-col col-span-2">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Cooling Mode</span>
                              <div className="flex items-center gap-2">
                                <span className="font-bold">{data.coolingMode}</span>
                                <Badge className={`${modeStatus.color} text-white text-xs`}>{modeStatus.status}</Badge>
                              </div>
                            </div>
                            <div className="flex flex-col col-span-2">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Action Triggered</span>
                              <span className="font-bold">{data.actionTriggered}</span>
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
                  dataKey="otiReading"
                  name="OTI Reading"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="wtiReading"
                  name="WTI Reading"
                  stroke="#ef4444"
                  strokeWidth={2}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="p-3 border rounded-lg">
              <div className="text-sm font-medium mb-1">Current OTI</div>
              <div className="text-2xl font-bold text-blue-600">{currentData.otiReading}°C</div>
              <div className="text-xs text-muted-foreground">Oil Temperature</div>
            </div>
            <div className="p-3 border rounded-lg">
              <div className="text-sm font-medium mb-1">Current WTI</div>
              <div className="text-2xl font-bold text-red-600">{currentData.wtiReading}°C</div>
              <div className="text-xs text-muted-foreground">Winding Temperature</div>
            </div>
          </div>
          <div className="mt-3 flex justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-blue-500 rounded"></div>
              <span className="text-xs text-muted-foreground">OTI (Oil Temperature)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-red-500 rounded"></div>
              <span className="text-xs text-muted-foreground">WTI (Winding Temperature)</span>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="efficiency" className="pt-4">
          <div className="flex justify-between items-start mb-2">
            <div className="text-xs text-muted-foreground flex items-start gap-1">
              <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
              <span>Cooling mode activation history based on temperature thresholds.</span>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button className="inline-flex">
                  <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-3 text-xs">
                <h4 className="font-medium mb-1">Understanding Cooling Modes</h4>
                <p className="mb-2">The cooling system automatically switches modes based on temperature:</p>
                <ul className="space-y-1 list-disc pl-4 mb-2">
                  <li>
                    <strong>Natural</strong>: Basic radiator cooling when temperatures are normal
                  </li>
                  <li>
                    <strong>Fan</strong>: Forced air cooling when temperature thresholds are exceeded
                  </li>
                  <li>
                    <strong>Pump</strong>: Oil circulation cooling for maximum heat removal
                  </li>
                </ul>
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-3">
            {currentCoolingData.map((data, index) => {
              const modeStatus = getCoolingModeStatus(data.coolingMode)
              return (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-medium">{data.time}</div>
                    <Badge className={`${modeStatus.color} text-white`}>{data.coolingMode}</Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">
                      OTI: {data.otiReading}°C | WTI: {data.wtiReading}°C
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {data.actionTriggered !== "No" ? data.actionTriggered : "No action triggered"}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <div className="text-sm font-medium mb-2">Current Status</div>
            <div className="text-xs text-muted-foreground">
              <strong>Action Needed:</strong> {currentData.actionNeeded}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    )
  }

  if (detailed) {
    return (
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="status">Status</TabsTrigger>
          <TabsTrigger value="efficiency">Efficiency</TabsTrigger>
        </TabsList>
        <TabsContent value="status" className="pt-4">
          <div className="flex justify-between items-start mb-2">
            <div className="text-xs text-muted-foreground flex items-start gap-1">
              <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
              <span>Cooling stages activate progressively as transformer load and temperature increase.</span>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button className="inline-flex">
                  <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-3 text-xs">
                <h4 className="font-medium mb-1">Understanding Cooling Stages</h4>
                <p className="mb-2">Transformers use multiple cooling methods that activate as temperature rises:</p>
                <ul className="space-y-1 list-disc pl-4 mb-2">
                  <li>
                    <strong>ONAN</strong>: Oil Natural Air Natural - Basic cooling where hot oil rises naturally and
                    cools through radiator fins
                  </li>
                  <li>
                    <strong>ONAF</strong>: Oil Natural Air Forced - Fans turn on to increase air flow through radiators
                  </li>
                  <li>
                    <strong>OFAF</strong>: Oil Forced Air Forced - Oil pumps and fans both run for maximum cooling
                  </li>
                </ul>
                <div className="grid grid-cols-3 gap-1 mt-2">
                  <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded text-center">
                    <div className="font-medium">Active</div>
                    <div className="text-green-700 dark:text-green-400">Currently running</div>
                  </div>
                  <div className="bg-orange-100 dark:bg-orange-900/30 p-1 rounded text-center">
                    <div className="font-medium">Standby</div>
                    <div className="text-orange-700 dark:text-orange-400">Ready to activate</div>
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded text-center">
                    <div className="font-medium">Disabled</div>
                    <div className="text-gray-700 dark:text-gray-400">Not in use</div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {coolingStages.map((stage) => (
              <div key={stage.name} className="flex flex-col items-center p-4 border rounded-lg">
                <div className="text-lg font-semibold">{stage.name}</div>
                <div className="text-xs text-muted-foreground mb-2">{stage.description}</div>
                <Badge
                  variant={stage.status === "active" ? "default" : stage.status === "standby" ? "outline" : "secondary"}
                  className={
                    stage.status === "active"
                      ? "bg-green-500 hover:bg-green-500/80"
                      : stage.status === "standby"
                        ? "text-orange-500 border-orange-500"
                        : ""
                  }
                >
                  {stage.status.charAt(0).toUpperCase() + stage.status.slice(1)}
                </Badge>
                <div className="mt-2 text-xs text-center text-muted-foreground">
                  {getStatusDescription(stage.status)}
                </div>
                {stage.status === "active" && (
                  <>
                    <div className="mt-4 text-2xl font-bold">{stage.efficiency}%</div>
                    <div className="text-xs text-muted-foreground">Cooling Efficiency</div>
                  </>
                )}
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="efficiency" className="pt-4">
          <div className="flex justify-between items-start mb-2">
            <div className="text-xs text-muted-foreground flex items-start gap-1">
              <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
              <span>Cooling efficiency shows how well the system removes heat. Higher values are better.</span>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <button className="inline-flex">
                  <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-3 text-xs">
                <h4 className="font-medium mb-1">Understanding Cooling Efficiency</h4>
                <p className="mb-2">
                  Cooling efficiency measures how effectively the cooling system removes heat from the transformer.
                </p>
                <ul className="space-y-1 list-disc pl-4 mb-2">
                  <li>Higher percentages mean better cooling performance</li>
                  <li>Efficiency typically increases when additional cooling stages activate</li>
                  <li>Lower efficiency may indicate problems like blocked radiators or fan failures</li>
                </ul>
                <div className="grid grid-cols-3 gap-1 mt-2">
                  <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded text-center">
                    <div className="font-medium">&gt;90%</div>
                    <div className="text-green-700 dark:text-green-400">Excellent</div>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded text-center">
                    <div className="font-medium">80-90%</div>
                    <div className="text-green-700 dark:text-green-400">Good</div>
                  </div>
                  <div className="bg-orange-100 dark:bg-orange-900/30 p-1 rounded text-center">
                    <div className="font-medium">&lt;80%</div>
                    <div className="text-orange-700 dark:text-orange-400">Fair</div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={efficiencyData} margin={{ top: 20, right: 10, bottom: 10, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" label={{ value: "Time", position: "insideBottom", offset: -5, fontSize: 12 }} />
                <YAxis
                  domain={[0, 100]}
                  label={{ value: "Efficiency (%)", angle: -90, position: "insideLeft", offset: 0, fontSize: 12 }}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      const efficiencyRating = getEfficiencyRating(data.value)
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Time</span>
                              <span className="font-bold text-muted-foreground">{data.name}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Efficiency</span>
                              <span className="font-bold">{data.value}%</span>
                            </div>
                            <div className="flex flex-col col-span-2">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Rating</span>
                              <span className={`text-xs ${efficiencyRating.color} mt-1`}>
                                {efficiencyRating.rating} -{" "}
                                {data.value > 80 ? "Normal operation" : "May need maintenance"}
                              </span>
                            </div>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {efficiencyData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.value > 90
                          ? "rgb(34 197 94)" // green-500
                          : entry.value > 80
                            ? "rgb(34 197 94)" // green-500
                            : entry.value > 70
                              ? "rgb(249 115 22)" // orange-500
                              : "rgb(239 68 68)" // red-500
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex justify-between text-xs">
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>Excellent (&gt;90%)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>Good (80-90%)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span>Fair (70-80%)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              <span>Poor (&lt;70%)</span>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    )
  }

  if (currentCoolingData.length > 0) {
    const currentData = currentCoolingData[currentCoolingData.length - 1]
    const modeStatus = getCoolingModeStatus(currentData.coolingMode)

    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-2">
          <div className="text-xs text-muted-foreground flex items-start gap-1">
            <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Temperature monitoring with cooling system response.</span>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <button className="inline-flex">
                <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-3 text-xs">
              <h4 className="font-medium mb-1">Understanding Temperature Monitoring</h4>
              <p className="mb-2">The cooling system monitors two key temperatures:</p>
              <ul className="space-y-1 list-disc pl-4 mb-2">
                <li>
                  <strong>OTI</strong>: Oil Temperature Indicator - monitors oil temperature for cooling efficiency
                </li>
                <li>
                  <strong>WTI</strong>: Winding Temperature Indicator - monitors winding temperature for insulation
                  protection
                </li>
              </ul>
              <div className="grid grid-cols-3 gap-1 mt-2">
                <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded text-center">
                  <div className="font-medium">Natural</div>
                  <div className="text-green-700 dark:text-green-400">Basic cooling</div>
                </div>
                <div className="bg-blue-100 dark:bg-blue-900/30 p-1 rounded text-center">
                  <div className="font-medium">Fan</div>
                  <div className="text-blue-700 dark:text-blue-400">Enhanced cooling</div>
                </div>
                <div className="bg-orange-100 dark:bg-orange-900/30 p-1 rounded text-center">
                  <div className="font-medium">Pump</div>
                  <div className="text-orange-700 dark:text-orange-400">Maximum cooling</div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={currentCoolingData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" label={{ value: "Time", position: "insideBottom", offset: -5, fontSize: 12 }} />
              <YAxis
                label={{ value: "Temperature (°C)", angle: -90, position: "insideLeft", fontSize: 12 }}
                domain={yAxisDomain}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    const modeStatus = getCoolingModeStatus(data.coolingMode)
                    return (
                      <div className="rounded-lg border bg-background p-3 shadow-sm">
                        <div className="font-bold mb-2">{label}</div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">OTI Reading</span>
                            <span className="font-bold">{data.otiReading}°C</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">WTI Reading</span>
                            <span className="font-bold">{data.wtiReading}°C</span>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Cooling Mode</span>
                            <div className="flex items-center gap-2">
                              <span className="font-bold">{data.coolingMode}</span>
                              <Badge className={`${modeStatus.color} text-white text-xs`}>{modeStatus.status}</Badge>
                            </div>
                          </div>
                          <div className="flex flex-col col-span-2">
                            <span className="text-[0.70rem] uppercase text-muted-foreground">Action Triggered</span>
                            <span className="font-bold">{data.actionTriggered}</span>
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
                dataKey="otiReading"
                name="OTI Reading"
                stroke="#3b82f6"
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="wtiReading"
                name="WTI Reading"
                stroke="#ef4444"
                strokeWidth={2}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-blue-500 rounded"></div>
            <span className="text-xs text-muted-foreground">OTI (Oil Temperature)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-red-500 rounded"></div>
            <span className="text-xs text-muted-foreground">WTI (Winding Temperature)</span>
          </div>
        </div>
      </div>
    )
  }

  // Calculate active stages for other transformers
  const activeStages = coolingStages.filter((stage) => stage.status === "active").length
  const totalStages = coolingStages.length

  // Calculate overall efficiency
  const overallEfficiency =
    coolingStages.reduce((sum, stage) => sum + stage.efficiency, 0) /
    Math.max(1, coolingStages.filter((stage) => stage.status === "active").length)

  const pieData = [
    { name: "Efficiency", value: overallEfficiency },
    { name: "Remaining", value: 100 - overallEfficiency },
  ]

  const efficiencyRating = getEfficiencyRating(overallEfficiency)

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-2">
        <div className="text-xs text-muted-foreground flex items-start gap-1">
          <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
          <span>Cooling system status and efficiency. Higher percentages mean better cooling.</span>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <button className="inline-flex">
              <HelpCircle className="h-4 w-4 text-muted-foreground cursor-pointer" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-3 text-xs">
            <h4 className="font-medium mb-1">Understanding Cooling Stages</h4>
            <p className="mb-2">Transformers use multiple cooling methods that activate as temperature rises:</p>
            <ul className="space-y-1 list-disc pl-4 mb-2">
              <li>
                <strong>ONAN</strong>: Basic cooling (radiators only)
              </li>
              <li>
                <strong>ONAF</strong>: Fan-assisted cooling
              </li>
              <li>
                <strong>OFAF</strong>: Fans and oil pumps for maximum cooling
              </li>
            </ul>
            <p className="mt-2">
              <strong>Active Stages</strong>: Shows how many cooling stages are currently running.
            </p>
            <p>
              <strong>Efficiency</strong>: Shows how well the cooling system is removing heat. Higher is better.
            </p>
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex justify-between mb-4">
        <div>
          <div className="text-sm text-muted-foreground">Active Stages</div>
          <div className="text-xl font-bold">
            {activeStages}/{totalStages}
          </div>
          <div className="text-xs text-muted-foreground">
            {activeStages === 1 ? "Basic cooling" : activeStages === 2 ? "Enhanced cooling" : "Maximum cooling"}
          </div>
        </div>
        <div>
          <div className="text-sm text-muted-foreground">Efficiency</div>
          <div className="text-xl font-bold">{Math.round(overallEfficiency)}%</div>
          <div className={`text-xs ${efficiencyRating.color}`}>{efficiencyRating.rating}</div>
        </div>
      </div>
      <div className="flex-grow flex items-center justify-center">
        <div className="w-32 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={25}
                outerRadius={40}
                paddingAngle={5}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                <Cell fill="hsl(var(--primary))" />
                <Cell fill="hsl(var(--muted))" />
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length && payload[0].name === "Efficiency") {
                    const efficiencyRating = getEfficiencyRating(payload[0].value)
                    return (
                      <div className="rounded-lg border bg-background p-2 shadow-sm">
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">Cooling Efficiency</span>
                          <span className="font-bold">{payload[0].value.toFixed(1)}%</span>
                          <span className={`text-xs ${efficiencyRating.color} mt-1`}>
                            {efficiencyRating.rating} -{" "}
                            {payload[0].value > 80 ? "Normal operation" : "May need maintenance"}
                          </span>
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="mt-4">
        {coolingStages.map((stage) => (
          <div key={stage.name} className="flex justify-between items-center mb-1 text-sm">
            <div className="flex items-center gap-1">
              <span>{stage.name}</span>
              <span className="text-xs text-muted-foreground">
                ({stage.name.startsWith("ONAN") ? "Radiators" : stage.name.startsWith("ONAF") ? "Fans" : "Pumps"})
              </span>
            </div>
            <Badge
              variant={stage.status === "active" ? "default" : stage.status === "standby" ? "outline" : "secondary"}
              className={
                stage.status === "active"
                  ? "bg-green-500 hover:bg-green-500/80"
                  : stage.status === "standby"
                    ? "text-orange-500 border-orange-500"
                    : ""
              }
            >
              {stage.status.charAt(0).toUpperCase() + stage.status.slice(1)}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
