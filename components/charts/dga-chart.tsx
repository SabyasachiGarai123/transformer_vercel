"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  Info,
  AlertTriangle,
  BookOpen,
  Calendar,
  ThermometerIcon as ThermometerHot,
  Activity,
  Zap,
  Flame,
  ArrowUp,
  CheckCircle,
  X,
  FileText,
  Clock,
} from "lucide-react"
import { useTheme } from "next-themes"
import { DuvalTriangle } from "./duval-triangle"
import { useState, useEffect } from "react"

// Full DGA data for ATR-3 (all 9 gases) - Updated with new data
const fullDgaData = [
  { name: "H₂", value: 150, limit: 700, status: "warning", color: "#FFD700", fullName: "Hydrogen" }, // yellow
  { name: "CH₄", value: 50, limit: 400, status: "normal", color: "#1E90FF", fullName: "Methane" }, // light blue
  { name: "C₂H₂", value: 3, limit: 35, status: "normal", color: "#32CD32", fullName: "Acetylene" }, // green
  { name: "C₂H₄", value: 25, limit: 200, status: "normal", color: "#000080", fullName: "Ethylene" }, // navy
  { name: "C₂H₆", value: 40, limit: 100, status: "normal", color: "#8B4513", fullName: "Ethane" }, // brown
  { name: "CO", value: 300, limit: 700, status: "normal", color: "#FF6B00", fullName: "Carbon Monoxide" }, // orange
  { name: "CO₂", value: 2000, limit: 400, status: "critical", color: "#808080", fullName: "Carbon Dioxide" }, // gray
  { name: "H₂O", value: 15, limit: 40, status: "normal", color: "#00CED1", fullName: "Moisture" }, // dark turquoise
  { name: "O₂", value: 8000, limit: 20000, status: "normal", color: "#FF1493", fullName: "Oxygen" }, // deep pink
]

// ATR-1 specific DGA data based on time measurements
const atr1DgaData = [
  { name: "H₂", value: 95, limit: 100, status: "normal", color: "#FFD700", fullName: "Hydrogen" }, // Latest reading (12:00 AM)
  { name: "H₂O", value: 24, limit: 25, status: "normal", color: "#00CED1", fullName: "Moisture" }, // Latest reading (12:00 AM)
]

// ATR-1 time-based trend data (4 time points throughout the day)
const atr1TrendData = [
  { time: "6:00 AM", H2: 85, H2O: 28 },
  { time: "12:00 PM", H2: 190, H2O: 47 },
  { time: "6:00 PM", H2: 310, H2O: 52 },
  { time: "12:00 AM", H2: 95, H2O: 24 },
]

// ATR-1 detailed readings with status information
const atr1DetailedData = [
  {
    time: "6:00 AM",
    H2: { value: 85, status: "normal", indication: "Normal – No major discharge" },
    H2O: { value: 28, status: "caution", indication: "Caution – Early signs of paper aging" },
  },
  {
    time: "12:00 PM",
    H2: { value: 190, status: "caution", indication: "Possible corona activity" },
    H2O: { value: 47, status: "critical", indication: "Moisture near insulation limit" },
  },
  {
    time: "6:00 PM",
    H2: { value: 310, status: "critical", indication: "Partial discharge active" },
    H2O: { value: 52, status: "critical", indication: "Severe insulation aging" },
  },
  {
    time: "12:00 AM",
    H2: { value: 95, status: "normal", indication: "Discharge level dropped" },
    H2O: { value: 24, status: "normal", indication: "Moisture within safe range" },
  },
]

// Limited DGA data for ATR-1 and other transformers (only H₂ and H₂O)
const limitedDgaData = [
  { name: "H₂", value: 150, limit: 700, status: "normal", color: "#FFD700", fullName: "Hydrogen" }, // yellow
  { name: "H₂O", value: 10, limit: 15, status: "normal", color: "#00CED1", fullName: "Moisture" }, // dark turquoise
]

// Limited trend data for ATR-1 and other transformers (only H₂ and H₂O)
const limitedTrendData = [
  { month: 0, H2: 50, H2O: 8.0 },
  { month: 1, H2: 55, H2O: 8.2 },
  { month: 2, H2: 60, H2O: 8.5 },
  { month: 3, H2: 65, H2O: 8.8 },
  { month: 4, H2: 70, H2O: 9.0 },
  { month: 5, H2: 80, H2O: 9.2 },
  { month: 6, H2: 90, H2O: 9.5 },
  { month: 7, H2: 110, H2O: 9.8 },
  { month: 8, H2: 130, H2O: 10.0 },
  { month: 9, H2: 150, H2O: 10.0 },
]

// Updated moistureTrendData for ATR-3 with new gas analysis values
const moistureTrendData = [
  {
    time: "6:00 AM",
    CO: 50.0,
    CO2: 80.0, // increased for visibility
    H2: 20.0,
    CH4: 15.0, // increased for visibility
    C2H2: 8.0, // increased for visibility
    C2H4: 12.0, // increased for visibility
    C2H6: 18.0, // increased for visibility
    H2O: 5.0,
    HRS: 0,
    O2: 120, // reduced for better scale
  },
  {
    time: "9:00 AM",
    CO: 80.0,
    CO2: 100.0, // increased for visibility
    H2: 35.0,
    CH4: 22.0, // increased for visibility
    C2H2: 12.0, // increased for visibility
    C2H4: 18.0, // increased for visibility
    C2H6: 25.0, // increased for visibility
    H2O: 7.0,
    HRS: 1,
    O2: 140, // reduced for better scale
  },
  {
    time: "12:00 PM",
    CO: 110.0,
    CO2: 120.0, // increased for visibility
    H2: 50.0,
    CH4: 30.0, // increased for visibility
    C2H2: 16.0, // increased for visibility
    C2H4: 25.0, // increased for visibility
    C2H6: 32.0, // increased for visibility
    H2O: 8.0,
    HRS: 2,
    O2: 160, // reduced for better scale
  },
  {
    time: "3:00 PM",
    CO: 140.0,
    CO2: 140.0, // increased for visibility
    H2: 65.0,
    CH4: 38.0, // increased for visibility
    C2H2: 20.0, // increased for visibility
    C2H4: 32.0, // increased for visibility
    C2H6: 40.0, // increased for visibility
    H2O: 9.0,
    HRS: 3,
    O2: 180, // reduced for better scale
  },
  {
    time: "6:00 PM",
    CO: 170.0,
    CO2: 160.0, // increased for visibility
    H2: 80.0,
    CH4: 45.0, // increased for visibility
    C2H2: 24.0, // increased for visibility
    C2H4: 38.0, // increased for visibility
    C2H6: 48.0, // increased for visibility
    H2O: 10.0,
    HRS: 4,
    O2: 200, // reduced for better scale
  },
  {
    time: "9:00 PM",
    CO: 200.0,
    CO2: 180.0, // increased for visibility
    H2: 95.0,
    CH4: 52.0, // increased for visibility
    C2H2: 28.0, // increased for visibility
    C2H4: 45.0, // increased for visibility
    C2H6: 55.0, // increased for visibility
    H2O: 11.0,
    HRS: 5,
    O2: 220, // reduced for better scale
  },
  {
    time: "12:00 AM",
    CO: 300,
    CO2: 250, // increased for visibility
    H2: 150,
    CH4: 70, // increased for visibility
    C2H2: 35, // increased for visibility
    C2H4: 60, // increased for visibility
    C2H6: 75, // increased for visibility
    H2O: 15,
    HRS: 9,
    O2: 280, // reduced for better scale
  },
]

// Gas color mapping
const gasColors = {
  HRS: "#0000FF", // blue
  CO: "#FF6B00", // orange
  CO2: "#808080", // gray
  H2: "#FFD700", // yellow
  CH4: "#1E90FF", // light blue
  C2H2: "#32CD32", // green
  C2H4: "#000080", // navy
  C2H6: "#8B4513", // brown
  H2O: "#00CED1", // dark turquoise
  O2: "#FF1493", // deep pink
}

// Limited gas colors for ATR-1 and other transformers
const limitedGasColors = {
  H2: "#FFD700", // yellow
  H2O: "#00CED1", // dark turquoise
}

// Extract current gas values for Duval Triangle
const currentGasValues = {
  H2: moistureTrendData[6].H2,
  CH4: moistureTrendData[6].CH4,
  C2H2: moistureTrendData[6].C2H2,
  C2H4: moistureTrendData[6].C2H4,
  C2H6: moistureTrendData[6].C2H6,
  CO: moistureTrendData[6].CO,
  CO2: moistureTrendData[6].CO2,
}

// Custom Modal Component
function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={onClose}></div>
      <div className="relative bg-background rounded-lg shadow-lg w-[90%] max-w-[900px] max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={onClose} className="rounded-full p-1 hover:bg-muted transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  )
}

// Redesigned DGA Insights component with visual elements
function DGAInsights({ selectedTransformer = "ATR-1" }) {
  // ATR-1 specific insights based on the provided fault indications
  if (selectedTransformer === "ATR-1") {
    return (
      <div className="space-y-6">
        {/* Current Status Card - Centered at top */}
        <div className="flex justify-center">
          <div className="rounded-xl border-2 border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/30 dark:to-blue-950/30 p-6 max-w-2xl w-full shadow-lg">
            <div className="flex items-center justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center shadow-lg">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-green-700 dark:text-green-400 mb-2">CURRENT STATUS: NORMAL</h3>
              <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-4 mb-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700 dark:text-gray-300">Latest H₂ Reading:</span>
                    <p className="text-green-600 dark:text-green-400 font-medium">95 ppm - Normal</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700 dark:text-gray-300">Latest H₂O Reading:</span>
                    <p className="text-green-600 dark:text-green-400 font-medium">24 ppm - Normal</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-green-600 dark:text-green-400">
                <Activity className="h-4 w-4" />
                <span className="font-medium">Discharge level dropped, moisture within safe range</span>
              </div>
            </div>
          </div>
        </div>

        {/* Time-based Analysis Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border bg-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-medium">6:00 AM Reading</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold">H₂: 85 ppm</span>
                <p className="text-green-600">Normal – No major discharge</p>
              </div>
              <div>
                <span className="font-semibold">H₂O: 28 ppm</span>
                <p className="text-orange-600">Caution – Early signs of paper aging</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
              </div>
              <h3 className="font-medium">12:00 PM Reading</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold">H₂: 190 ppm</span>
                <p className="text-orange-600">Caution – Possible corona activity</p>
              </div>
              <div>
                <span className="font-semibold">H₂O: 47 ppm</span>
                <p className="text-red-600">Critical – Moisture near insulation limit</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <h3 className="font-medium">6:00 PM Reading</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold">H₂: 310 ppm</span>
                <p className="text-red-600">Critical – Partial discharge active</p>
              </div>
              <div>
                <span className="font-semibold">H₂O: 52 ppm</span>
                <p className="text-red-600">Critical – Severe insulation aging</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-medium">12:00 AM Reading</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold">H₂: 95 ppm</span>
                <p className="text-green-600">Normal – Discharge level dropped</p>
              </div>
              <div>
                <span className="font-semibold">H₂O: 24 ppm</span>
                <p className="text-green-600">Normal – Moisture within safe range</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actionable Insights */}
        <div className="rounded-lg border bg-card p-4">
          <h3 className="text-lg font-semibold mb-3 flex items-center">
            <Info className="h-5 w-5 mr-2 text-blue-500" />
            Daily Analysis Summary
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg border bg-green-50">
              <div className="h-8 w-8 flex items-center justify-center bg-white dark:bg-gray-800 text-green-600">
                <CheckCircle className="h-4 w-4" />
              </div>
              <div>
                <p className="font-medium text-green-800">
                  Recovery observed: Gas levels returned to normal by end of day
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg border bg-orange-50">
              <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white dark:bg-gray-800 text-orange-600">
                <Activity className="h-4 w-4" />
              </div>
              <div>
                <p className="font-medium text-orange-800">Monitor for recurring patterns during peak hours</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg border bg-blue-50">
              <div className="h-8 w-8 rounded-full flex items-center justify-center bg-white dark:bg-gray-800 text-blue-600">
                <Calendar className="h-4 w-4" />
              </div>
              <div>
                <p className="font-medium text-blue-800">Continue regular monitoring schedule</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (selectedTransformer === "ATR-3") {
    return (
      <div className="space-y-6">
        {/* Status Card */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-6 text-center">
          <div className="flex items-center justify-center mb-4">
            <AlertTriangle className="h-8 w-8 text-red-500 mr-2" />
            <h3 className="text-xl font-bold text-red-700">CURRENT STATUS: CRITICAL</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white rounded-lg p-3 border border-red-200">
              <div className="text-sm text-gray-600">H₂ (Hydrogen)</div>
              <div className="text-lg font-bold text-orange-600">150 ppm</div>
              <div className="text-xs text-orange-500">Warning Level</div>
            </div>
            <div className="bg-white rounded-lg p-3 border border-red-200">
              <div className="text-sm text-gray-600">CO₂ (Carbon Dioxide)</div>
              <div className="text-lg font-bold text-red-600">2000 ppm</div>
              <div className="text-xs text-red-500">Critical Level</div>
            </div>
          </div>
          <div className="bg-red-100 rounded-lg p-3 border border-red-200">
            <div className="flex items-center justify-center text-red-700">
              <AlertTriangle className="h-4 w-4 mr-2" />
              <span className="font-semibold">IMMEDIATE ACTION REQUIRED</span>
            </div>
            <div className="text-sm text-red-600 mt-1">
              • Schedule emergency inspection within 24 hours • CO₂ levels 5x above normal - investigate paper
              degradation • H₂ elevation indicates possible arcing or corona discharge
            </div>
          </div>
        </div>

        {/* Time-based Analysis */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">6:00 AM</span>
              <Clock className="h-4 w-4 text-gray-400" />
            </div>
            <div className="text-lg font-bold text-red-600 mb-1">CO₂ Elevation</div>
            <div className="text-sm text-gray-600">Paper degradation detected - cellulose breakdown</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">12:00 PM</span>
              <Clock className="h-4 w-4 text-gray-400" />
            </div>
            <div className="text-lg font-bold text-orange-600 mb-1">H₂ Warning</div>
            <div className="text-sm text-gray-600">Partial discharge activity - corona formation</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">6:00 PM</span>
              <Clock className="h-4 w-4 text-gray-400" />
            </div>
            <div className="text-lg font-bold text-red-600 mb-1">Critical Trend</div>
            <div className="text-sm text-gray-600">Accelerating gas generation - thermal stress</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">12:00 AM</span>
              <Clock className="h-4 w-4 text-gray-400" />
            </div>
            <div className="text-lg font-bold text-red-600 mb-1">High Risk</div>
            <div className="text-sm text-gray-600">Insulation degradation - immediate attention needed</div>
          </div>
        </div>

        {/* Actionable Insights */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
            <h4 className="font-semibold text-red-700">Critical Actions Required</h4>
          </div>
          <div className="space-y-2 text-sm text-red-600">
            <div className="flex items-start">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <span>
                <strong>Emergency Response:</strong> CO₂ at 2000 ppm (500% over limit) indicates severe paper insulation
                breakdown
              </span>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <span>
                <strong>H₂ Monitoring:</strong> 150 ppm suggests partial discharge - investigate bushing and winding
                insulation
              </span>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <span>
                <strong>Immediate Actions:</strong> Schedule outage for internal inspection, consider load reduction,
                increase sampling frequency to weekly
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Original insights for other transformers
  return (
    <div className="space-y-6">
      {/* Current Status Card - Centered at top */}
      <div className="flex justify-center">
        <div className="rounded-xl border-2 border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 p-6 max-w-2xl w-full shadow-lg">
          <div className="flex items-center justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
              <AlertTriangle className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-red-700 dark:text-red-400 mb-2">CRITICAL STATUS DETECTED</h3>
            <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">Fault Type:</span>
                  <p className="text-red-600 dark:text-red-400 font-medium">
                    Combined thermal fault and incipient arcing
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">Location:</span>
                  <p className="text-red-600 dark:text-red-400 font-medium">Oil-paper interface zone</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-red-600 dark:text-red-400">
              <Activity className="h-4 w-4" />
              <span className="font-medium">Immediate attention required</span>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Boxes - Below the status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border bg-card p-4 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="font-medium">Hydrogen Analysis</h3>
          <div className="mt-2 text-xl font-bold text-red-600">H₂ = 950 ppm</div>
          <div className="mt-1 text-sm font-medium text-red-600">High</div>
          <div className="mt-2 text-xs text-muted-foreground text-left">
            <p>Indicates active fault (could be PD, thermal, or arcing)</p>
            <p className="mt-1">Well above threshold (700 ppm), needs investigation</p>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-4 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center mb-2">
            <ThermometerHot className="h-6 w-6 text-orange-600" />
          </div>
          <h3 className="font-medium">Thermal Fault</h3>
          <div className="mt-2 text-sm font-bold text-red-600">CH₄ = 400 ppm, C₂H₄ = 150 ppm</div>
          <div className="mt-2 text-xs text-muted-foreground text-left">
            <p>Suggests thermal fault in the 300–600°C range (oil overheating)</p>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-4 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mb-2">
            <Zap className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="font-medium">Acetylene Analysis</h3>
          <div className="mt-2 text-xl font-bold text-green-600">C₂H₂ = 3 ppm</div>
          <div className="mt-1 text-sm font-medium text-green-600">Low but detectable</div>
          <div className="mt-2 text-xs text-muted-foreground text-left">
            <p>Hints at incipient arcing</p>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-4 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mb-2">
            <FileText className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="font-medium">Paper Insulation</h3>
          <div className="mt-2 text-sm font-bold text-red-600">CO = 900 ppm, CO₂ = 8000 ppm</div>
          <div className="mt-2 text-xs text-muted-foreground text-left">
            <p>Indicates paper insulation overheating</p>
            <p className="mt-1">CO/CO₂ = 0.1125 → Slightly high, early insulation stress</p>
          </div>
        </div>
      </div>

      {/* Actionable Insights */}
      <div className="rounded-lg border bg-card p-4">
        <h3 className="text-lg font-semibold mb-3 flex items-center">
          <AlertTriangle className="h-5 w-5 mr-2 text-amber-500" />
          Key Actions Required
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 rounded-lg border bg-amber-50">
            <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Activity className="h-4 w-4 text-amber-600" />
            </div>
            <div>
              <p className="font-medium text-amber-800">Immediate trend monitoring</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-lg border bg-blue-50">
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-blue-800">Schedule offline inspection if C₂H₂ or H₂ increases</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-lg border bg-green-50">
            <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Calendar className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-green-800">Consider oil sampling again in 1–2 weeks</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// New visual DGA Interpretation component
function DGAInterpretation() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  // Define interpretation data with visual elements
  const interpretations = [
    {
      situation: "Potential PD",
      icon: <Zap className="h-5 w-5" />,
      color: "bg-blue-100 dark:bg-blue-900/30",
      borderColor: "border-blue-200 dark:border-blue-800",
      textColor: "text-blue-700 dark:text-blue-400",
      gases: [
        { name: "CH₄", value: "16.65 ppm", trend: "up" },
        { name: "H₂", value: "9.25 ppm", trend: "normal" },
      ],
      whatItMeans: "Early signs of partial discharge activity",
      whatToDo: "Monitor closely and schedule electrical tests if values increase",
    },
    {
      situation: "Overheating Likely",
      icon: <ThermometerHot className="h-5 w-5" />,
      color: "bg-orange-100 dark:bg-orange-900/30",
      borderColor: "border-orange-200 dark:border-orange-800",
      textColor: "text-orange-700 dark:text-orange-400",
      gases: [
        { name: "C₂H₄", value: "29.38 ppm", trend: "up" },
        { name: "CH₄", value: "16.65 ppm", trend: "up" },
        { name: "C₂H₆", value: "22.6 ppm", trend: "up" },
      ],
      whatItMeans: "Thermal fault in transformer oil",
      whatToDo: "Investigate heat source and check cooling system",
    },
    {
      situation: "Minor Arcing Possible",
      icon: <Flame className="h-5 w-5" />,
      color: "bg-red-100 dark:bg-red-900/30",
      borderColor: "border-red-200 dark:border-red-800",
      textColor: "text-red-700 dark:text-red-400",
      gases: [
        { name: "C₂H₂", value: "49.95 ppm", trend: "up" },
        { name: "C₂H₄", value: "29.38 ppm", trend: "normal" },
      ],
      whatItMeans: "Possible electrical discharge in the transformer",
      whatToDo: "Recommend further electrical testing",
    },
    {
      situation: "No Fault Detected",
      icon: <CheckCircle className="h-5 w-5" />,
      color: "bg-green-100 dark:bg-green-900/30",
      borderColor: "border-green-200 dark:border-green-800",
      textColor: "text-green-700 dark:text-green-400",
      gases: [
        { name: "H₂", value: "25.0 ppm", trend: "normal" },
        { name: "CH₄", value: "20.0 ppm", trend: "normal" },
        { name: "C₂H₂", value: "30.0 ppm", trend: "normal" },
      ],
      whatItMeans: "All gas levels are within normal operating ranges",
      whatToDo: "Continue regular monitoring and maintenance schedule",
    },
  ]

  return (
    <div className="space-y-4">
      <div className={`rounded-xl border p-4 ${isDark ? "bg-slate-900/50" : "bg-slate-50"}`}>
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <BookOpen className="h-6 w-6 mr-2 text-primary" />
          Interpretation Based on DGA Readings
        </h2>
        <div className="space-y-4">
          {interpretations.map((item, index) => (
            <div key={index} className={`rounded-lg border p-4 ${item.color} ${item.borderColor}`}>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center bg-white dark:bg-gray-800 ${item.textColor}`}
                >
                  {item.icon}
                </div>
                <h3 className={`text-lg font-semibold ${item.textColor}`}>{item.situation}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Gas Readings:</h4>
                  <div className="space-y-2">
                    {item.gases.map((gas, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-6 h-6 flex items-center justify-center">
                          {gas.trend === "up" ? (
                            <ArrowUp className="h-4 w-4 text-red-500" />
                          ) : (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          )}
                        </div>
                        <span className="font-medium">{gas.name}:</span>
                        <span>{gas.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2">
                    <h4 className="font-medium">What it means:</h4>
                    <p>{item.whatItMeans}</p>
                  </div>
                  <div>
                    <h4 className="font-medium">What to do:</h4>
                    <p>{item.whatToDo}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DGAChart({ detailed = false, selectedTransformer = "ATR-1" }) {
  // State for modal visibility
  const [showInsightsModal, setShowInsightsModal] = useState(false)
  const [showDuvalModal, setShowDuvalModal] = useState(false)
  const [showInterpretationModal, setShowInterpretationModal] = useState(false)

  // State to force re-render of Duval Triangle
  const [duvalKey, setDuvalKey] = useState(0)
  const [duvalMounted, setDuvalMounted] = useState(false)

  // Function to open Duval modal with a fresh instance
  const openDuvalModal = () => {
    setDuvalKey((prevKey) => prevKey + 1)
    setShowDuvalModal(true)
  }

  // Function to close Duval modal and unmount the component
  const closeDuvalModal = () => {
    setShowDuvalModal(false)
    // Delay unmounting to allow for smooth animation
    setTimeout(() => {
      setDuvalMounted(false)
    }, 300)
  }

  // Determine which data to use based on selected transformer
  const isATR3 = selectedTransformer === "ATR-3"
  const isATR1 = selectedTransformer === "ATR-1"
  const dgaData = isATR3 ? fullDgaData : isATR1 ? atr1DgaData : limitedDgaData
  const trendData = isATR3 ? moistureTrendData : isATR1 ? atr1TrendData : limitedTrendData
  const colorMap = isATR3 ? gasColors : limitedGasColors

  if (detailed) {
    return (
      <div className="space-y-4">
        {/* Adjusted button layout for better fit */}
        <div className={`${isATR3 ? "grid grid-cols-3 gap-2 sm:flex" : "flex justify-end"} sm:justify-end sm:gap-2`}>
          {isATR3 && (
            <Button
              variant="outline"
              size="sm"
              className="w-full sm:w-auto flex items-center justify-center gap-1 bg-transparent"
              onClick={openDuvalModal}
            >
              <span className="text-xs sm:text-sm">Duval Triangle</span>
            </Button>
          )}
          {isATR3 && (
            <Button
              variant="outline"
              size="sm"
              className="w-full sm:w-auto flex items-center justify-center gap-1 bg-transparent"
              onClick={() => setShowInterpretationModal(true)}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span className="text-xs sm:text-sm">Duval Pentagon</span>
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            className="w-full sm:w-auto flex items-center justify-center gap-1 bg-transparent"
            onClick={() => setShowInsightsModal(true)}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span className="text-xs sm:text-sm">Insights</span>
          </Button>
        </div>

        {/* Custom Modals */}
        <Modal isOpen={showInsightsModal} onClose={() => setShowInsightsModal(false)} title="DGA Actionable Insights">
          <DGAInsights selectedTransformer={selectedTransformer} />
        </Modal>

        <Modal isOpen={showDuvalModal} onClose={closeDuvalModal} title="Duval Triangle Analysis">
          {showDuvalModal && (
            <div key={duvalKey}>
              <DuvalTriangle transformer={selectedTransformer} />
            </div>
          )}
        </Modal>

        <Modal
          isOpen={showInterpretationModal}
          onClose={() => setShowInterpretationModal(false)}
          title="Duval Pentagon Analysis"
        >
          <div className="p-4 text-center">{/* Empty content as requested */}</div>
        </Modal>

        <Tabs defaultValue="combustible">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="combustible">Combustible Gases</TabsTrigger>
            <TabsTrigger value="non-combustible">Non-Combustible Gases</TabsTrigger>
          </TabsList>
          <TabsContent value="combustible" className="space-y-4">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey={isATR3 || isATR1 ? "time" : "month"}
                    label={{
                      value: isATR3 || isATR1 ? "Time" : "Month",
                      position: "insideBottom",
                      offset: -10,
                    }}
                  />
                  <YAxis label={{ value: "Concentration (ppm)", angle: -90, position: "insideLeft" }} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border bg-background p-2 shadow-sm">
                            <div className="font-bold">{isATR1 ? label : `Month ${label}`}</div>
                            <div className="grid grid-cols-2 gap-2 mt-2">
                              {payload.map((entry, index) => (
                                <div key={`item-${index}`} className="flex items-center gap-1">
                                  <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: entry.color }}></div>
                                  <span className="text-xs">{entry.name}: </span>
                                  <span className="text-xs font-bold">{entry.value} ppm</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Line type="monotone" dataKey="H2" name="Hydrogen (H₂)" stroke="#FFD700" activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="H2O" name="Moisture (H₂O)" stroke="#00CED1" activeDot={{ r: 8 }} />
                  {isATR3 && (
                    <>
                      <Line
                        type="monotone"
                        dataKey="CO2"
                        name="Carbon Dioxide (CO₂)"
                        stroke="#808080"
                        activeDot={{ r: 8 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="CO"
                        name="Carbon Monoxide (CO)"
                        stroke="#FF6B00"
                        activeDot={{ r: 8 }}
                      />
                      <Line type="monotone" dataKey="CH4" name="Methane (CH₄)" stroke="#1E90FF" activeDot={{ r: 8 }} />
                      <Line
                        type="monotone"
                        dataKey="C2H2"
                        name="Acetylene (C₂H₂)"
                        stroke="#32CD32"
                        activeDot={{ r: 8 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="C2H4"
                        name="Ethylene (C₂H₄)"
                        stroke="#000080"
                        activeDot={{ r: 8 }}
                      />
                      <Line type="monotone" dataKey="C2H6" name="Ethane (C₂H₆)" stroke="#8B4513" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="O2" name="Oxygen (O₂)" stroke="#FF1493" activeDot={{ r: 8 }} />
                    </>
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="text-xs text-muted-foreground">
              <p className="font-medium">Fault Indicators:</p>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>High H₂: General fault indicator, often seen in partial discharge</li>
                {isATR3 && (
                  <>
                    <li>High CH₄ + C₂H₆: Low temperature thermal fault (&lt;300°C)</li>
                    <li>High C₂H₄: High temperature thermal fault (&gt;300°C)</li>
                    <li>High C₂H₂: Arcing/electrical discharge</li>
                  </>
                )}
              </ul>
            </div>
          </TabsContent>
          <TabsContent value="non-combustible" className="space-y-4">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis
                    dataKey={isATR3 || isATR1 ? "time" : "month"}
                    label={{
                      value: isATR3 || isATR1 ? "Time" : "Month",
                      position: "insideBottom",
                      offset: -10,
                    }}
                  />
                  <YAxis label={{ value: "Concentration (ppm)", angle: -90, position: "insideLeft", offset: 0 }} />
                  <Tooltip
                    formatter={(value, name) => [`${value} ppm`, name]}
                    labelFormatter={(label) => (isATR3 || isATR1 ? `${label}` : `Month ${label}`)}
                  />
                  <Line type="monotone" dataKey="H2" name="H2" stroke={colorMap.H2} strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="H2O" name="H2O" stroke={colorMap.H2O} strokeWidth={2} dot={false} />
                  {isATR3 && (
                    <>
                      <Line
                        type="monotone"
                        dataKey="CO2"
                        name="CO2"
                        stroke={colorMap.CO2}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line type="monotone" dataKey="CO" name="CO" stroke={colorMap.CO} strokeWidth={2} dot={false} />
                      <Line
                        type="monotone"
                        dataKey="CH4"
                        name="CH4"
                        stroke={colorMap.CH4}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="C2H2"
                        name="C2H2"
                        stroke={colorMap.C2H2}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="C2H4"
                        name="C2H4"
                        stroke={colorMap.C2H4}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="C2H6"
                        name="C2H6"
                        stroke={colorMap.C2H6}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line type="monotone" dataKey="O2" name="O2" stroke={colorMap.O2} strokeWidth={2} dot={false} />
                    </>
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="text-xs text-muted-foreground">
              <p className="font-medium">Fault Indicators:</p>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                {isATR3 ? (
                  <>
                    <li>High CO + CO₂: Paper insulation degradation</li>
                    <li>High CO₂/CO ratio (&gt;10): Normal aging</li>
                    <li>Low CO₂/CO ratio (&lt;3): Potential paper insulation fault</li>
                  </>
                ) : (
                  <li>Limited gas monitoring for this transformer unit</li>
                )}
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Adjusted button layout for better fit */}
      <div className={`${isATR3 ? "grid grid-cols-3 gap-2 sm:flex" : "flex justify-end"} sm:justify-end sm:gap-2`}>
        {isATR3 && (
          <Button
            variant="outline"
            size="sm"
            className="w-full sm:w-auto flex items-center justify-center gap-1 bg-transparent"
            onClick={openDuvalModal}
          >
            <span className="text-xs sm:text-sm">Duval Triangle</span>
          </Button>
        )}
        {isATR3 && (
          <Button
            variant="outline"
            size="sm"
            className="w-full sm:w-auto flex items-center justify-center gap-1 bg-transparent"
            onClick={() => setShowInterpretationModal(true)}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="text-xs sm:text-sm">Duval Pentagon</span>
          </Button>
        )}
        <Button
          variant="outline"
          size="sm"
          className="w-full sm:w-auto flex items-center justify-center gap-1 bg-transparent"
          onClick={() => setShowInsightsModal(true)}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          <span className="text-xs sm:text-sm">Insights</span>
        </Button>
      </div>

      {/* Custom Modals */}
      <Modal isOpen={showInsightsModal} onClose={() => setShowInsightsModal(false)} title="DGA Actionable Insights">
        <DGAInsights selectedTransformer={selectedTransformer} />
      </Modal>

      <Modal isOpen={showDuvalModal} onClose={closeDuvalModal} title="Duval Triangle Analysis">
        {showDuvalModal && (
          <div key={duvalKey}>
            <DuvalTriangle transformer={selectedTransformer} />
          </div>
        )}
      </Modal>

      <Modal
        isOpen={showInterpretationModal}
        onClose={() => setShowInterpretationModal(false)}
        title="Duval Pentagon Analysis"
      >
        <div className="p-4 text-center">{/* Empty content as requested */}</div>
      </Modal>

      <Tabs defaultValue="gas">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="gas">Gas Analysis</TabsTrigger>
          <TabsTrigger value="moisture">Trend Line</TabsTrigger>
        </TabsList>
        <TabsContent value="gas" className="space-y-4">
          <div className="text-xs text-muted-foreground mb-2 flex items-start gap-1">
            <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>DGA monitors dissolved gases in transformer oil. Values below limits indicate normal operation.</span>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dgaData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}ppm`}
                  label={{ value: "Concentration (ppm)", angle: -90, position: "insideLeft", offset: 0, fontSize: 12 }}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Gas</span>
                              <span className="font-bold text-muted-foreground">
                                {data.fullName} ({data.name})
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Value</span>
                              <span className="font-bold">{data.value}ppm</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">Limit</span>
                              <span className="font-bold">{data.limit}ppm</span>
                            </div>
                            <div className="flex flex-col">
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
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                {dgaData.map((entry) => (
                  <ReferenceLine
                    key={`ref-${entry.name}`}
                    y={entry.limit}
                    stroke="#888888"
                    strokeDasharray="3 3"
                    isFront={false}
                    ifOverflow="extendDomain"
                  />
                ))}
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {dgaData.map((entry, index) => {
                    // Use the original gas color instead of status-based colors
                    return <Cell key={`cell-${index}`} fill={entry.color} />
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap items-center justify-between text-sm gap-2">
            {dgaData.map((gas, index) => (
              <div key={index} className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: gas.color }}></div>
                <span className="text-xs">{gas.name}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>Normal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span>Warning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              <span>Critical</span>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="moisture">
          <div className="text-xs text-muted-foreground mb-2 flex items-start gap-1">
            <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Trend Line</span>
          </div>
          {isATR3 ? (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={moistureTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="H2" stroke={gasColors.H2} strokeWidth={2} name="H₂" />
                  <Line type="monotone" dataKey="H2O" stroke={gasColors.H2O} strokeWidth={2} name="H₂O" />
                  <Line type="monotone" dataKey="CO2" stroke={gasColors.CO2} strokeWidth={2} name="CO₂" />
                  <Line type="monotone" dataKey="CO" stroke={gasColors.CO} strokeWidth={2} name="CO" />
                  <Line type="monotone" dataKey="CH4" stroke={gasColors.CH4} strokeWidth={2} name="CH₄" />
                  <Line type="monotone" dataKey="C2H2" stroke={gasColors.C2H2} strokeWidth={2} name="C₂H₂" />
                  <Line type="monotone" dataKey="C2H4" stroke={gasColors.C2H4} strokeWidth={2} name="C₂H₄" />
                  <Line type="monotone" dataKey="C2H6" stroke={gasColors.C2H6} strokeWidth={2} name="C₂H₆" />
                  <Line type="monotone" dataKey="O2" stroke={gasColors.O2} strokeWidth={2} name="O₂" />
                </LineChart>
              </ResponsiveContainer>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 mt-4 justify-center">
                {Object.entries(gasColors).map(([gas, color]) => (
                  <div key={gas} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-sm">{gas}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis
                    dataKey={isATR3 || isATR1 ? "time" : "month"}
                    label={{
                      value: isATR3 || isATR1 ? "Time" : "Month",
                      position: "insideBottom",
                      offset: -10,
                    }}
                  />
                  <YAxis label={{ value: "Concentration (ppm)", angle: -90, position: "insideLeft", offset: 0 }} />
                  <Tooltip
                    formatter={(value, name) => [`${value} ppm`, name]}
                    labelFormatter={(label) => (isATR3 || isATR1 ? `${label}` : `Month ${label}`)}
                  />
                  <Line type="monotone" dataKey="H2" stroke={colorMap.H2} name="H2" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="H2O" stroke={colorMap.H2O} name="H2O" strokeWidth={2} dot={false} />
                  {isATR3 && (
                    <>
                      <Line
                        type="monotone"
                        dataKey="CO2"
                        name="CO2"
                        stroke={colorMap.CO2}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line type="monotone" dataKey="CO" name="CO" stroke={colorMap.CO} strokeWidth={2} dot={false} />
                      <Line
                        type="monotone"
                        dataKey="CH4"
                        name="CH4"
                        stroke={colorMap.CH4}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="C2H2"
                        name="C2H2"
                        stroke={colorMap.C2H2}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="C2H4"
                        name="C2H4"
                        stroke={colorMap.C2H4}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="C2H6"
                        name="C2H6"
                        stroke={colorMap.C2H6}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line type="monotone" dataKey="O2" name="O2" stroke={colorMap.O2} strokeWidth={2} dot={false} />
                    </>
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          {!isATR3 && (
            <div className="flex flex-wrap items-center justify-center text-sm gap-2 mt-2">
              {Object.entries(colorMap).map(([gas, color]) => (
                <div key={gas} className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
                  <span className="text-xs">{gas}</span>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
