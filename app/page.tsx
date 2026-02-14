"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { DGAChart } from "@/components/charts/dga-chart"
import PDMonitoring from "@/components/charts/pd-monitoring-chart"
import { BushingPDMonitoring } from "@/components/charts/bushing-pd-monitoring"
import { TanDeltaCapacitance } from "@/components/charts/tan-delta-capacitance"
import { LoadProfile } from "@/components/charts/load-profile"
import { AmbientTemperature } from "@/components/charts/ambient-temperature"
import { OilTemperature } from "@/components/charts/oil-temperature"
import { WindingTemperature } from "@/components/charts/winding-temperature"
import { CoolingSystem } from "@/components/charts/cooling-system"
import { OLTCStatus } from "@/components/charts/oltc-status"
import OLTCStatusChart from "@/components/charts/oltc-status-chart"
import { MobileNav } from "@/components/mobile-nav"
import { DirectThemeToggle } from "@/components/direct-theme-toggle"
import {
  AlertCircle,
  Thermometer,
  Zap,
  Settings,
  BarChart3,
  CheckCircle,
  AlertTriangle,
  Flame,
  Info,
  Clock,
} from "lucide-react"
import { ChartInfo } from "@/components/chart-info"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [activeTransformer, setActiveTransformer] = useState("kalyaneshwari")
  const [selectedTransformerUnit, setSelectedTransformerUnit] = useState("ATR-1")

  // Initialize theme from localStorage on component mount
  useEffect(() => {
    // Check if theme is stored in localStorage
    const savedTheme = localStorage.getItem("theme")

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  // KPI data for different transformer units
  const getKpiData = (transformerUnit: string) => {
    const kpiDataMap: Record<string, any> = {
      "ATR-1": {
        healthIndex: {
          value: 80,
          status: "Good",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "Minor insulation aging and moderate DGA levels; otherwise stable. Transformer ATR-1 maintains good health status with some aging indicators.",
        },
        riskIndex: {
          value: 50,
          status: "Moderate Risk",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "Due to moderate DGA gases, some thermal aging and 2 recent BCH/OSR events. Risk level requires monitoring and preventive measures.",
        },
        criticalityIndex: {
          value: 50,
          status: "Medium",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "Feeds critical load; any failure could impact large section of power grid. Medium criticality requires careful monitoring and maintenance planning.",
        },
        remainingUsefulLife: {
          value: 12.5,
          unit: "Years",
          status: "Acceptable",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "Based on aging rate, IR trends, thermal profile, and load pattern. Remaining useful life is acceptable with proper maintenance.",
        },
      },
      "ATR-2": {
        healthIndex: {
          value: 72,
          status: "Good",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "Transformer ATR-2 shows good overall health with minor concerns in bushing conditions. Electrical parameters remain stable.",
        },
        riskIndex: {
          value: 38,
          status: "Medium",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "ATR-2 has medium risk due to aging insulation system. Partial discharge activity requires continuous monitoring.",
        },
        criticalityIndex: {
          value: 25,
          status: "Low",
          color: "text-red-600",
          bgColor: "bg-red-100",
          analysis:
            "ATR-2 criticality is low but trending upward. Proactive maintenance planning recommended to address aging components.",
        },
        remainingUsefulLife: {
          value: 18.5,
          unit: "Years",
          status: "Good",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "Based on current condition and maintenance history. Good remaining useful life with regular maintenance schedule.",
        },
      },
      "ATR-3": {
        healthIndex: {
          value: 62,
          status: "Fair",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "Moderate condition. Tan Delta (B), Capacitance (B), IR (B) show drift. Insulation parameters indicate developing issues requiring attention.",
        },
        riskIndex: {
          value: 81,
          status: "Very High",
          color: "text-red-600",
          bgColor: "bg-red-100",
          analysis:
            "Risk due to aging + developing insulation issues. Critical monitoring required for thermal load and insulation parameters.",
        },
        criticalityIndex: {
          value: 78,
          status: "High",
          color: "text-red-600",
          bgColor: "bg-red-100",
          analysis:
            "Major transmission transformer. Critical load dependency requires immediate attention to prevent service disruption.",
        },
        remainingUsefulLife: {
          value: 6.5,
          unit: "Years",
          status: "Moderate",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "Estimated from thermal load, oil temps, and insulation parameters. Moderate aging indicates need for replacement planning.",
        },
      },
      "PTR-1": {
        healthIndex: {
          value: 85,
          status: "Good",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "Transformer PTR-1 is operating within normal parameters. Oil quality is good, temperature levels are stable, and electrical parameters are within acceptable ranges.",
        },
        riskIndex: {
          value: 35,
          status: "Medium",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "Some monitoring required for PTR-1. Partial discharge levels are elevated during peak hours. Load profile shows occasional stress periods that need attention.",
        },
        criticalityIndex: {
          value: 15,
          status: "Low",
          color: "text-red-600",
          bgColor: "bg-red-100",
          analysis:
            "Low criticality level for PTR-1 indicates stable operation. No immediate maintenance required, but continued monitoring recommended for optimal performance.",
        },
        remainingUsefulLife: {
          value: 20.5,
          unit: "Years",
          status: "Good",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis: "Good remaining useful life with stable operational parameters and regular maintenance.",
        },
      },
      "PTR-2": {
        healthIndex: {
          value: 78,
          status: "Good",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "Transformer PTR-2 shows good operational health with stable parameters. Minor temperature fluctuations observed but within acceptable limits.",
        },
        riskIndex: {
          value: 42,
          status: "Medium",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "PTR-2 requires moderate attention. Increased DGA levels detected. Load variations during peak hours need monitoring.",
        },
        criticalityIndex: {
          value: 22,
          status: "Low",
          color: "text-red-600",
          bgColor: "bg-red-100",
          analysis:
            "PTR-2 criticality remains low. Preventive maintenance recommended within 6 months to address emerging issues.",
        },
        remainingUsefulLife: {
          value: 16.0,
          unit: "Years",
          status: "Acceptable",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis: "Acceptable remaining useful life. Preventive maintenance will help extend operational lifespan.",
        },
      },
      "PTR-3": {
        healthIndex: {
          value: 92,
          status: "Excellent",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "Transformer PTR-3 demonstrates excellent health metrics. All parameters are optimal with consistent performance across all monitoring points.",
        },
        riskIndex: {
          value: 18,
          status: "Low",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "PTR-3 shows minimal risk factors. Excellent maintenance history and stable operational conditions contribute to low risk profile.",
        },
        criticalityIndex: {
          value: 8,
          status: "Very Low",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis:
            "PTR-3 has very low criticality. Excellent condition with no immediate concerns. Continue routine monitoring schedule.",
        },
        remainingUsefulLife: {
          value: 28.0,
          unit: "Years",
          status: "Excellent",
          color: "text-green-600",
          bgColor: "bg-green-100",
          analysis: "Excellent remaining useful life due to superior condition and optimal maintenance practices.",
        },
      },
      "PTR-4": {
        healthIndex: {
          value: 65,
          status: "Fair",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "Transformer PTR-4 shows fair condition with some degradation indicators. Oil analysis reveals increased moisture content and aging byproducts.",
        },
        riskIndex: {
          value: 58,
          status: "High",
          color: "text-red-600",
          bgColor: "bg-red-100",
          analysis:
            "PTR-4 presents elevated risk levels. Multiple parameters showing deterioration trends. Increased monitoring frequency recommended.",
        },
        criticalityIndex: {
          value: 45,
          status: "Medium",
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          analysis:
            "PTR-4 criticality is medium. Maintenance intervention required within 3 months to prevent further degradation.",
        },
        remainingUsefulLife: {
          value: 8.5,
          unit: "Years",
          status: "Concerning",
          color: "text-red-600",
          bgColor: "bg-red-100",
          analysis:
            "Concerning remaining useful life due to accelerated aging. Immediate maintenance intervention required.",
        },
      },
    }

    return kpiDataMap[transformerUnit] || kpiDataMap["ATR-1"]
  }

  const kpiData = getKpiData(selectedTransformerUnit)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <div className="hidden md:flex items-center gap-2">
          <Settings className="h-5 w-5" />
          <h1 className="text-lg font-semibold">Transformer Monitoring System</h1>
        </div>
        <div className="block md:hidden">
          <MobileNav activeTransformer={activeTransformer} setActiveTransformer={setActiveTransformer} />
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span className="text-xs">System Normal</span>
          </div>
          <DirectThemeToggle />
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
            <span className="text-xs font-medium">TR</span>
          </div>
        </div>
      </header>

      {/* Transformer Selection */}
      <div className="bg-muted/20 border-b py-4">
        <div className="container mx-auto px-4">
          <h2 className="text-lg font-medium mb-3 text-center">Transformer to Monitor</h2>
          <Tabs value={activeTransformer} onValueChange={setActiveTransformer} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-1 bg-muted/50">
              <TabsTrigger
                value="kalyaneshwari"
                className="text-xs sm:text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-1 py-2"
              >
                Kalyaneshwari
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <Tabs value={activeTransformer} onValueChange={setActiveTransformer} className="w-full">
        {/* Kalyaneshwari Transformer Dashboard */}
        <TabsContent value="kalyaneshwari" className="mt-0">
          <div className="py-4 bg-gradient-to-r from-green-500/10 via-primary/10 to-green-500/10 border-b">
            <div className="container mx-auto">
              <h2 className="text-2xl font-bold text-center">Kalyaneshwari Transformer Monitoring Dashboard</h2>
              <p className="text-center text-muted-foreground mt-1">Real-time monitoring and analysis</p>
            </div>
          </div>

          {/* Select the Transformer Section */}
          <div className="bg-muted/10 border-b py-4">
            <div className="container mx-auto px-4">
              <h3 className="text-lg font-medium mb-3 text-center">Select the Transformer</h3>
              <Tabs value={selectedTransformerUnit} onValueChange={setSelectedTransformerUnit} className="w-full">
                <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-7 bg-muted/50">
                  <TabsTrigger
                    value="ATR-1"
                    className="text-xs sm:text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-2 py-2"
                  >
                    ATR-1
                  </TabsTrigger>
                  <TabsTrigger
                    value="ATR-2"
                    className="text-xs sm:text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-2 py-2"
                  >
                    ATR-2
                  </TabsTrigger>
                  <TabsTrigger
                    value="ATR-3"
                    className="text-xs sm:text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-2 py-2"
                  >
                    ATR-3
                  </TabsTrigger>
                  <TabsTrigger
                    value="PTR-1"
                    className="text-xs sm:text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-2 py-2"
                  >
                    PTR-1
                  </TabsTrigger>
                  <TabsTrigger
                    value="PTR-2"
                    className="text-xs sm:text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-2 py-2"
                  >
                    PTR-2
                  </TabsTrigger>
                  <TabsTrigger
                    value="PTR-3"
                    className="text-xs sm:text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-2 py-2"
                  >
                    PTR-3
                  </TabsTrigger>
                  <TabsTrigger
                    value="PTR-4"
                    className="text-xs sm:text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-2 py-2"
                  >
                    PTR-4
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              {/* Current Selection Indicator */}
              <div className="text-center mt-3">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  Currently Selected: {selectedTransformerUnit}
                </Badge>
              </div>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full space-y-6">
            <div className="border-b bg-background">
              <div className="container mx-auto">
                <TabsList className="justify-center my-2">
                  <TabsTrigger value="overview" className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    <span>Overview</span>
                  </TabsTrigger>
                  <TabsTrigger value="temperature" className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4" />
                    <span>Temperature</span>
                  </TabsTrigger>
                  <TabsTrigger value="electrical" className="flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    <span>Electrical</span>
                  </TabsTrigger>
                  <TabsTrigger value="mechanical" className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    <span>Mechanical</span>
                  </TabsTrigger>
                  <TabsTrigger value="kpi" className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    <span>KPI</span>
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>
            <TabsContent value="overview" className="h-full space-y-6 p-4 md:p-6">
              <div className="container mx-auto">
                {/* Current Transformer Display */}
                <div className="mb-6 text-center">
                  <h3 className="text-lg font-semibold text-muted-foreground">
                    Displaying data for: <span className="text-primary font-bold">{selectedTransformerUnit}</span>
                  </h3>
                </div>
                <div className="grid gap-4 md:grid-cols-12 lg:grid-cols-12">
                  {/* Adjusted column spans for DGA - now spans 5 columns instead of 4 */}
                  <Card className="md:col-span-5 lg:col-span-5 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">
                        Dissolved Gas Analysis (DGA) - {selectedTransformerUnit}
                      </CardTitle>
                      <CardDescription>Gas levels & moisture content</CardDescription>
                      <ChartInfo
                        title="Dissolved Gas Analysis (DGA)"
                        description="DGA is a key diagnostic tool for transformer health assessment."
                        details="DGA monitors gases dissolved in transformer oil. Abnormal gas levels can indicate faults like overheating, partial discharge, or arcing."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <DGAChart selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>

                  {/* Similar cards as in the Putki section */}
                  <Card className="md:col-span-5 lg:col-span-5 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">Load Profile - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>Current load over time</CardDescription>
                      <ChartInfo
                        title="Load Profile"
                        description="Shows transformer loading patterns throughout the day."
                        details="The load profile helps identify peak usage times and ensures the transformer isn't overloaded."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <LoadProfile selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-2 lg:col-span-2 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">Ambient Temperature - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>Current environmental temperature</CardDescription>
                      <ChartInfo
                        title="Ambient Temperature"
                        description="Shows the surrounding environmental temperature."
                        details="Ambient temperature affects transformer cooling efficiency and overall performance."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <AmbientTemperature />
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-8 lg:col-span-8 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">
                        Transformer Partial Discharge (PD) - {selectedTransformerUnit}
                      </CardTitle>
                      <CardDescription>PD activity monitoring</CardDescription>
                      <ChartInfo
                        title="Partial Discharge Monitoring"
                        description="Tracks electrical discharges that partially bridge insulation."
                        details="Partial discharges indicate insulation deterioration and can lead to complete insulation failure if not addressed."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <PDMonitoring selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-4 lg:col-span-4 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">Cooling System Status - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>Current operational status</CardDescription>
                      <ChartInfo
                        title="Cooling System Status"
                        description="Shows the status of transformer cooling components."
                        details="Transformers use different cooling methods that activate progressively as load increases."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <CoolingSystem selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-4 lg:col-span-4 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">
                        {selectedTransformerUnit === "ATR-1" ||
                        selectedTransformerUnit === "ATR-2" ||
                        selectedTransformerUnit === "ATR-3"
                          ? "OTI (Oil Temperature Indicator)"
                          : "Oil Temperature"}{" "}
                        - {selectedTransformerUnit}
                      </CardTitle>
                      <CardDescription>Current oil temperature</CardDescription>
                      <ChartInfo
                        title={
                          selectedTransformerUnit === "ATR-1" ||
                          selectedTransformerUnit === "ATR-2" ||
                          selectedTransformerUnit === "ATR-3"
                            ? "OTI (Oil Temperature Indicator)"
                            : "Oil Temperature"
                        }
                        description={
                          selectedTransformerUnit === "ATR-1" ||
                          selectedTransformerUnit === "ATR-2" ||
                          selectedTransformerUnit === "ATR-3"
                            ? "Oil Temperature Indicator monitors transformer insulating oil temperature."
                            : "Monitors transformer insulating oil temperature."
                        }
                        details="Oil temperature is critical for transformer health. It affects insulation life and cooling efficiency."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <OilTemperature
                        detailed={selectedTransformerUnit === "ATR-1" || selectedTransformerUnit === "ATR-3"}
                        selectedTransformer={selectedTransformerUnit}
                      />
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-4 lg:col-span-4 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">
                        {selectedTransformerUnit === "ATR-1" ||
                        selectedTransformerUnit === "ATR-2" ||
                        selectedTransformerUnit === "ATR-3"
                          ? "WTI (Winding Temperature Indicator)"
                          : "Core and Winding Temperature"}{" "}
                        - {selectedTransformerUnit}
                      </CardTitle>
                      <CardDescription>R, Y, B phase temperatures</CardDescription>
                      <ChartInfo
                        title={
                          selectedTransformerUnit === "ATR-1" ||
                          selectedTransformerUnit === "ATR-2" ||
                          selectedTransformerUnit === "ATR-3"
                            ? "WTI (Winding Temperature Indicator)"
                            : "Winding Temperature"
                        }
                        description={
                          selectedTransformerUnit === "ATR-1" ||
                          selectedTransformerUnit === "ATR-2" ||
                          selectedTransformerUnit === "ATR-3"
                            ? `Monitors winding temperature indicator for ${selectedTransformerUnit} transformer.`
                            : "Monitors temperature of transformer windings across all three phases."
                        }
                        details="Winding temperature directly impacts insulation life. Each phase may have different temperatures."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <WindingTemperature selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-4 lg:col-span-4 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">OLTC Status - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>On Load Tap Changer status</CardDescription>
                      <ChartInfo
                        title="On-Load Tap Changer Status"
                        description="Shows the current position and history of the tap changer."
                        details="The OLTC adjusts transformer voltage ratio while under load."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <OLTCStatus />
                    </CardContent>
                  </Card>
                </div>
                {/* Protection Systems Section */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4 text-center">
                    Protection Systems - {selectedTransformerUnit}
                  </h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    {/* BCH (Buchholz Relay) Card */}
                    <Card className="shadow-sm hover:shadow transition-shadow relative">
                      <CardHeader className="pb-2 bg-muted/30">
                        <CardTitle className="text-base">BCH (Buchholz Relay) - {selectedTransformerUnit}</CardTitle>
                        <CardDescription>Gas detection & oil flow monitoring</CardDescription>
                        <ChartInfo
                          title="Buchholz Relay (BCH)"
                          description="Monitors gas accumulation and oil flow disturbances in transformer."
                          details="BCH relay detects internal faults through gas generation and oil movement patterns."
                        />
                      </CardHeader>
                      <CardContent className="pt-4">
                        <div className="space-y-4">
                          {/* Current Status */}
                          <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                            <span className="text-sm font-medium">Current Status:</span>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <Badge variant="outline" className="bg-green-100 text-green-700">
                                Normal
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-green-100 text-green-700">
                                Normal
                              </Badge>
                            )}
                          </div>

                          {/* Status Timeline */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold">Recent Activity:</h4>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <div className="space-y-1 text-xs">
                                <div className="flex justify-between p-2 bg-red-50 rounded">
                                  <span>3:00 PM</span>
                                  <span className="text-red-600 font-medium">Major Gas + Trip</span>
                                </div>
                                <div className="flex justify-between p-2 bg-yellow-50 rounded">
                                  <span>12:00 PM</span>
                                  <span className="text-yellow-600 font-medium">Moderate Gas + Flow</span>
                                </div>
                                <div className="flex justify-between p-2 bg-yellow-50 rounded">
                                  <span>9:00 AM</span>
                                  <span className="text-yellow-600 font-medium">Small Gas</span>
                                </div>
                                <div className="flex justify-between p-2 bg-green-50 rounded">
                                  <span>6:00 PM</span>
                                  <span className="text-green-600 font-medium">Oil Flow Only</span>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-1 text-xs">
                                <div className="flex justify-between p-2 bg-red-50 rounded">
                                  <span>3:00 PM</span>
                                  <span className="text-red-600 font-medium">Major Gas + Trip</span>
                                </div>
                                <div className="flex justify-between p-2 bg-yellow-50 rounded">
                                  <span>12:00 PM</span>
                                  <span className="text-yellow-600 font-medium">Moderate Gas</span>
                                </div>
                                <div className="flex justify-between p-2 bg-yellow-50 rounded">
                                  <span>9:00 AM</span>
                                  <span className="text-yellow-600 font-medium">Small Gas</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Action Required */}
                          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <h4 className="text-sm font-semibold text-blue-800 mb-1">Action Required:</h4>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <p className="text-xs text-blue-700">
                                Urgent inspection required, immediate action needed to avoid further damage.
                              </p>
                            ) : (
                              <p className="text-xs text-blue-700">
                                Perform gas analysis – possible early arcing or fault
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* OSR (Oil Surge Relay) Card */}
                    <Card className="shadow-sm hover:shadow transition-shadow relative">
                      <CardHeader className="pb-2 bg-muted/30">
                        <CardTitle className="text-base">OSR (Oil Surge Relay) - {selectedTransformerUnit}</CardTitle>
                        <CardDescription>Oil surge level monitoring</CardDescription>
                        <ChartInfo
                          title="Oil Surge Relay (OSR)"
                          description="Monitors oil surge levels and displacement in transformer."
                          details="OSR protects against sudden oil movements that could indicate internal faults."
                        />
                      </CardHeader>
                      <CardContent className="pt-4">
                        <div className="space-y-4">
                          {/* Current Status */}
                          <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                            <span className="text-sm font-medium">Current Surge Level:</span>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <Badge variant="outline" className="bg-green-100 text-green-700">
                                0% (Normal)
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-red-100 text-red-700">
                                68% (Critical)
                              </Badge>
                            )}
                          </div>

                          {/* Surge Level Chart */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold">Surge Levels Today:</h4>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">9:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "35%" }}></div>
                                  </div>
                                  <span className="text-xs text-red-600 font-medium">35% (Trip)</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">12:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "40%" }}></div>
                                  </div>
                                  <span className="text-xs text-red-600 font-medium">40% (Trip)</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">6:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "30%" }}></div>
                                  </div>
                                  <span className="text-xs text-yellow-600 font-medium">30%</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">9:00 AM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "25%" }}></div>
                                  </div>
                                  <span className="text-xs text-yellow-600 font-medium">25%</span>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">12:00 AM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "68%" }}></div>
                                  </div>
                                  <span className="text-xs text-red-600 font-medium">68%</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">3:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "72%" }}></div>
                                  </div>
                                  <span className="text-xs text-red-600 font-medium">72%</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">12:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "65%" }}></div>
                                  </div>
                                  <span className="text-xs text-yellow-600 font-medium">65%</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Action Required */}
                          <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                            <h4 className="text-sm font-semibold text-red-800 mb-1">
                              {selectedTransformerUnit === "ATR-3" ? "Action Status:" : "Critical Action:"}
                            </h4>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <p className="text-xs text-green-700">
                                Normal condition restored, continue routine monitoring.
                              </p>
                            ) : (
                              <p className="text-xs text-red-700">Shutdown recommended – surge protection active</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* PRD (Pressure Relief Device) Card */}
                    <Card className="shadow-sm hover:shadow transition-shadow relative">
                      <CardHeader className="pb-2 bg-muted/30">
                        <CardTitle className="text-base">
                          PRD (Pressure Relief Device) - {selectedTransformerUnit}
                        </CardTitle>
                        <CardDescription>Pressure spike monitoring</CardDescription>
                        <ChartInfo
                          title="Pressure Relief Device (PRD)"
                          description="Monitors pressure spikes and PRD activation status."
                          details="PRD protects transformer from excessive internal pressure by providing relief path."
                        />
                      </CardHeader>
                      <CardContent className="pt-4">
                        <div className="space-y-4">
                          {/* Current Status */}
                          <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                            <span className="text-sm font-medium">Current Pressure:</span>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <Badge variant="outline" className="bg-yellow-100 text-yellow-700">
                                10.2 bar (Activated)
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-green-100 text-green-700">
                                1.48 bar (Normal)
                              </Badge>
                            )}
                          </div>

                          {/* Pressure Timeline */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold">Pressure History:</h4>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">12:00 AM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "100%" }}></div>
                                  </div>
                                  <span className="text-xs text-red-600 font-medium">10.2 bar</span>
                                  <Badge variant="outline" className="text-xs bg-red-100 text-red-700">
                                    Activated
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">12:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "100%" }}></div>
                                  </div>
                                  <span className="text-xs text-red-600 font-medium">11 bar</span>
                                  <Badge variant="outline" className="text-xs bg-red-100 text-red-700">
                                    Activated
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">9:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "95%" }}></div>
                                  </div>
                                  <span className="text-xs text-yellow-600 font-medium">9.5 bar</span>
                                  <Badge variant="outline" className="text-xs bg-yellow-100 text-yellow-700">
                                    Near Threshold
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">9:00 AM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "90%" }}></div>
                                  </div>
                                  <span className="text-xs text-yellow-600 font-medium">9 bar</span>
                                  <Badge variant="outline" className="text-xs bg-green-100 text-green-700">
                                    Normal
                                  </Badge>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">9:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "100%" }}></div>
                                  </div>
                                  <span className="text-xs text-red-600 font-medium">1.61 bar</span>
                                  <Badge variant="outline" className="text-xs bg-red-100 text-red-700">
                                    Activated
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">12:00 AM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "98%" }}></div>
                                  </div>
                                  <span className="text-xs text-green-600 font-medium">1.48 bar</span>
                                  <Badge variant="outline" className="text-xs bg-green-100 text-green-700">
                                    Normal
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs w-16">6:00 PM</span>
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "83%" }}></div>
                                  </div>
                                  <span className="text-xs text-yellow-600 font-medium">1.24 bar</span>
                                  <Badge variant="outline" className="text-xs bg-green-100 text-green-700">
                                    Normal
                                  </Badge>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Action Required */}
                          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <h4 className="text-sm font-semibold text-blue-800 mb-1">Action Required:</h4>
                            {selectedTransformerUnit === "ATR-3" ? (
                              <p className="text-xs text-blue-700">
                                PRD activated, inspect cause of pressure spike even if no leakage observed.
                              </p>
                            ) : (
                              <p className="text-xs text-blue-700">
                                Monitor pressure trends – check for internal heating
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>
            {/* Temperature, Electrical, and Mechanical tabs have a similar structure as Putki */}
            <TabsContent value="temperature" className="h-full space-y-6 p-4 md:p-6">
              <div className="container mx-auto">
                {/* Current Transformer Display */}
                <div className="mb-6 text-center">
                  <h3 className="text-lg font-semibold text-muted-foreground">
                    Temperature data for: <span className="text-primary font-bold">{selectedTransformerUnit}</span>
                  </h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="lg:col-span-2 shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">
                        {selectedTransformerUnit === "ATR-1" || selectedTransformerUnit === "ATR-2"
                          ? "OTI (Oil Temperature Indicator)"
                          : "Oil Temperature"}{" "}
                        Monitoring - {selectedTransformerUnit}
                      </CardTitle>
                      <CardDescription>Detailed temperature trends</CardDescription>
                      <ChartInfo
                        title={
                          selectedTransformerUnit === "ATR-1" || selectedTransformerUnit === "ATR-2"
                            ? "OTI Monitoring"
                            : "Oil Temperature Monitoring"
                        }
                        description={
                          selectedTransformerUnit === "ATR-1" || selectedTransformerUnit === "ATR-2"
                            ? "Detailed view of Oil Temperature Indicator over time."
                            : "Detailed view of transformer oil temperature over time."
                        }
                        details="Oil temperature trends help identify cooling issues and predict maintenance needs."
                      />
                    </CardHeader>
                    <CardContent className="p-4">
                      <OilTemperature detailed selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">Ambient Temperature - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>Current environmental temperature</CardDescription>
                      <ChartInfo
                        title="Ambient Temperature"
                        description="Shows the surrounding environmental temperature."
                        details="Ambient temperature affects transformer cooling efficiency."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <AmbientTemperature />
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">
                        {selectedTransformerUnit === "ATR-1" ||
                        selectedTransformerUnit === "ATR-2" ||
                        selectedTransformerUnit === "ATR-3"
                          ? "WTI (Winding Temperature Indicator)"
                          : "Core and Winding Temperature"}{" "}
                        Monitoring - {selectedTransformerUnit}
                      </CardTitle>
                      <CardDescription>Detailed phase temperature analysis</CardDescription>
                      <ChartInfo
                        title={
                          selectedTransformerUnit === "ATR-1" ||
                          selectedTransformerUnit === "ATR-2" ||
                          selectedTransformerUnit === "ATR-3"
                            ? "WTI Monitoring"
                            : "Winding Temperature Monitoring"
                        }
                        description={
                          selectedTransformerUnit === "ATR-1" ||
                          selectedTransformerUnit === "ATR-2" ||
                          selectedTransformerUnit === "ATR-3"
                            ? `Detailed view of Winding Temperature Indicator over time for ${selectedTransformerUnit}.`
                            : "Detailed view of all three phase winding temperatures."
                        }
                        details="Winding temperatures should be balanced across phases."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <WindingTemperature detailed selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="electrical" className="h-full space-y-6 p-4 md:p-6">
              <div className="container mx-auto">
                {/* Current Transformer Display */}
                <div className="mb-6 text-center">
                  <h3 className="text-lg font-semibold text-muted-foreground">
                    Electrical data for: <span className="text-primary font-bold">{selectedTransformerUnit}</span>
                  </h3>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <Card className="shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">Bushing Partial Discharge - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>PD intensity monitoring</CardDescription>
                      <ChartInfo
                        title="Bushing Partial Discharge"
                        description="Monitors partial discharge activity in transformer bushings."
                        details="Bushings are critical insulation components. PD in bushings can lead to failures."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <BushingPDMonitoring />
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">Tan Delta & Capacitance - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>Bushing electrical parameters</CardDescription>
                      <ChartInfo
                        title="Tan Delta & Capacitance"
                        description="Measures insulation quality of transformer bushings."
                        details="Tan Delta indicates insulation quality. Increasing values suggest deterioration."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <TanDeltaCapacitance />
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">Load Profile - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>Detailed load analysis</CardDescription>
                      <ChartInfo
                        title="Detailed Load Profile"
                        description="Comprehensive view of transformer loading patterns."
                        details="Shows main load, background load, and voltage variations throughout the day."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <LoadProfile detailed selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="mechanical" className="h-full space-y-6 p-4 md:p-6">
              <div className="container mx-auto">
                {/* Current Transformer Display */}
                <div className="mb-6 text-center">
                  <h3 className="text-lg font-semibold text-muted-foreground">
                    Mechanical data for: <span className="text-primary font-bold">{selectedTransformerUnit}</span>
                  </h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">Cooling System Status - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>Detailed cooling efficiency</CardDescription>
                      <ChartInfo
                        title="Cooling System Status"
                        description="Detailed view of transformer cooling components and efficiency."
                        details="Shows active cooling stages and their efficiency throughout the day."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <CoolingSystem detailed selectedTransformer={selectedTransformerUnit} />
                    </CardContent>
                  </Card>
                  <Card className="shadow-sm hover:shadow transition-shadow relative">
                    <CardHeader className="pb-2 bg-muted/30">
                      <CardTitle className="text-base">OLTC Status - {selectedTransformerUnit}</CardTitle>
                      <CardDescription>Detailed tap changer events</CardDescription>
                      <ChartInfo
                        title="On-Load Tap Changer Status"
                        description="Detailed view of tap changer operations and history."
                        details="Shows tap position distribution and recent tap change events."
                      />
                    </CardHeader>
                    <CardContent className="pt-4">
                      <OLTCStatusChart detailed />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="kpi" className="h-full space-y-6 p-4 md:p-6">
              <div className="container mx-auto">
                <div className="max-w-5xl mx-auto">
                  <div className="mb-6">
                    <h2 className="text-xl font-bold">Transformer KPI Analysis - {selectedTransformerUnit}</h2>
                    <p className="text-muted-foreground">
                      Comprehensive analysis of transformer health, risk, and criticality indices for{" "}
                      {selectedTransformerUnit}
                    </p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    {/* Health Index - Left Side */}
                    <Card className="border-l-4 border-l-green-500">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-100 rounded-full">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">Health Index (HI)</CardTitle>
                            <CardDescription>Overall transformer condition assessment</CardDescription>
                          </div>
                          <Badge className={`ml-auto ${kpiData.healthIndex.bgColor} ${kpiData.healthIndex.color}`}>
                            {kpiData.healthIndex.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-medium">Health Score</span>
                              <span className="text-sm font-bold">{kpiData.healthIndex.value}%</span>
                            </div>
                            <Progress value={kpiData.healthIndex.value} className="h-3" />
                          </div>
                        </div>
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <p className="text-sm leading-relaxed">{kpiData.healthIndex.analysis}</p>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="text-lg font-bold text-green-600">
                              {Math.max(75, kpiData.healthIndex.value - 5)}%
                            </div>
                            <div className="text-xs text-muted-foreground">Oil Quality</div>
                          </div>
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="text-lg font-bold text-green-600">
                              {Math.max(70, kpiData.healthIndex.value - 10)}%
                            </div>
                            <div className="text-xs text-muted-foreground">Insulation</div>
                          </div>
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="text-lg font-bold text-green-600">
                              {Math.max(65, kpiData.healthIndex.value - 15)}%
                            </div>
                            <div className="text-xs text-muted-foreground">Cooling System</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Risk Index - Right Side */}
                    <Card className="border-l-4 border-l-yellow-500">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-yellow-100 rounded-full">
                            <AlertTriangle className="h-5 w-5 text-yellow-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">Risk Index (RI)</CardTitle>
                            <CardDescription>Potential failure risk assessment</CardDescription>
                          </div>
                          <Badge className={`ml-auto ${kpiData.riskIndex.bgColor} ${kpiData.riskIndex.color}`}>
                            {kpiData.riskIndex.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-medium">Risk Level</span>
                              <span className="text-sm font-bold">
                                {kpiData.riskIndex.value}%{selectedTransformerUnit === "ATR-1" && " (5/10)"}
                              </span>
                            </div>
                            <Progress value={kpiData.riskIndex.value} className="h-3" />
                          </div>
                        </div>
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <p className="text-sm leading-relaxed">{kpiData.riskIndex.analysis}</p>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="p-3 bg-yellow-50 rounded-lg">
                            <div className="text-lg font-bold text-yellow-600">
                              {selectedTransformerUnit === "ATR-1"
                                ? Math.min(60, kpiData.riskIndex.value + 10)
                                : Math.min(60, kpiData.riskIndex.value + 10)}
                              %
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {selectedTransformerUnit === "ATR-1" ? "DGA Activity" : "PD Activity"}
                            </div>
                          </div>
                          <div className="p-3 bg-yellow-50 rounded-lg">
                            <div className="text-lg font-bold text-yellow-600">
                              {selectedTransformerUnit === "ATR-1"
                                ? Math.min(45, kpiData.riskIndex.value - 5)
                                : Math.min(50, kpiData.riskIndex.value - 5)}
                              %
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {selectedTransformerUnit === "ATR-1" ? "Thermal Aging" : "Load Stress"}
                            </div>
                          </div>
                          <div className="p-3 bg-yellow-50 rounded-lg">
                            <div className="text-lg font-bold text-yellow-600">
                              {selectedTransformerUnit === "ATR-1" ? "2" : Math.min(55, kpiData.riskIndex.value + 2)}
                              {selectedTransformerUnit !== "ATR-1" && "%"}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {selectedTransformerUnit === "ATR-1" ? "BCH/OSR Events" : "Age Factor"}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Criticality Index - Below Health Index */}
                    <Card
                      className={`border-l-4 ${
                        kpiData.criticalityIndex.status === "Medium"
                          ? "border-l-yellow-500"
                          : kpiData.criticalityIndex.status === "Low" || kpiData.criticalityIndex.status === "Very Low"
                            ? "border-l-red-500"
                            : "border-l-red-500"
                      }`}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-full ${
                              kpiData.criticalityIndex.status === "Medium" ? "bg-yellow-100" : "bg-red-100"
                            }`}
                          >
                            <Flame
                              className={`h-5 w-5 ${
                                kpiData.criticalityIndex.status === "Medium" ? "text-yellow-600" : "text-red-600"
                              }`}
                            />
                          </div>
                          <div>
                            <CardTitle className="text-lg">Criticality Index (CI)</CardTitle>
                            <CardDescription>System impact and urgency assessment</CardDescription>
                          </div>
                          <Badge
                            className={`ml-auto ${kpiData.criticalityIndex.bgColor} ${kpiData.criticalityIndex.color}`}
                          >
                            {kpiData.criticalityIndex.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-medium">Criticality Level</span>
                              <span className="text-sm font-bold">{kpiData.criticalityIndex.value}%</span>
                            </div>
                            <Progress value={kpiData.criticalityIndex.value} className="h-3" />
                          </div>
                        </div>
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <p className="text-sm leading-relaxed">{kpiData.criticalityIndex.analysis}</p>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div
                            className={`p-3 rounded-lg ${
                              kpiData.criticalityIndex.status === "Medium" ? "bg-yellow-50" : "bg-red-50"
                            }`}
                          >
                            <div
                              className={`text-lg font-bold ${
                                kpiData.criticalityIndex.status === "Medium" ? "text-yellow-600" : "text-red-600"
                              }`}
                            >
                              {selectedTransformerUnit === "ATR-1"
                                ? "High"
                                : Math.min(30, kpiData.criticalityIndex.value + 5) + "%"}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {selectedTransformerUnit === "ATR-1" ? "Load Impact" : "Failure Impact"}
                            </div>
                          </div>
                          <div
                            className={`p-3 rounded-lg ${
                              kpiData.criticalityIndex.status === "Medium" ? "bg-yellow-50" : "bg-red-50"
                            }`}
                          >
                            <div
                              className={`text-lg font-bold ${
                                kpiData.criticalityIndex.status === "Medium" ? "text-yellow-600" : "text-red-600"
                              }`}
                            >
                              {selectedTransformerUnit === "ATR-1"
                                ? "Critical"
                                : Math.min(35, kpiData.criticalityIndex.value + 8) + "%"}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {selectedTransformerUnit === "ATR-1" ? "Grid Section" : "Maintenance Urgency"}
                            </div>
                          </div>
                          <div
                            className={`p-3 rounded-lg ${
                              kpiData.criticalityIndex.status === "Medium" ? "bg-yellow-50" : "bg-red-50"
                            }`}
                          >
                            <div
                              className={`text-lg font-bold ${
                                kpiData.criticalityIndex.status === "Medium" ? "text-yellow-600" : "text-red-600"
                              }`}
                            >
                              {selectedTransformerUnit === "ATR-1"
                                ? "Medium"
                                : Math.min(25, kpiData.criticalityIndex.value + 3) + "%"}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {selectedTransformerUnit === "ATR-1" ? "Priority Level" : "System Dependency"}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Remaining Useful Life - New Card */}
                    <Card className="border-l-4 border-l-blue-500">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-full">
                            <Clock className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">Remaining Useful Life (RUL)</CardTitle>
                            <CardDescription>Estimated operational lifespan remaining</CardDescription>
                          </div>
                          <Badge
                            className={`ml-auto ${kpiData.remainingUsefulLife.bgColor} ${kpiData.remainingUsefulLife.color}`}
                          >
                            {kpiData.remainingUsefulLife.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-medium">Remaining Life</span>
                              <span className="text-sm font-bold">
                                {kpiData.remainingUsefulLife.value} {kpiData.remainingUsefulLife.unit}
                              </span>
                            </div>
                            <Progress value={(kpiData.remainingUsefulLife.value / 30) * 100} className="h-3" />
                          </div>
                        </div>
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <p className="text-sm leading-relaxed">{kpiData.remainingUsefulLife.analysis}</p>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">
                              {kpiData.remainingUsefulLife.value > 20
                                ? "Good"
                                : kpiData.remainingUsefulLife.value > 15
                                  ? "Fair"
                                  : kpiData.remainingUsefulLife.value > 10
                                    ? "Moderate"
                                    : "Poor"}
                            </div>
                            <div className="text-xs text-muted-foreground">Aging Rate</div>
                          </div>
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">
                              {kpiData.remainingUsefulLife.value > 20
                                ? "Stable"
                                : kpiData.remainingUsefulLife.value > 15
                                  ? "Declining"
                                  : "Critical"}
                            </div>
                            <div className="text-xs text-muted-foreground">IR Trends</div>
                          </div>
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">
                              {kpiData.remainingUsefulLife.value > 20
                                ? "Normal"
                                : kpiData.remainingUsefulLife.value > 15
                                  ? "Moderate"
                                  : kpiData.remainingUsefulLife.value > 10
                                    ? "High"
                                    : "Severe"}
                            </div>
                            <div className="text-xs text-muted-foreground">Load Pattern</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Overall Assessment - Full Width */}
                  <div className="mt-6">
                    <Card className="bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-50 border border-blue-200 shadow-md">
                      <CardHeader className="border-b border-blue-100 bg-blue-50/50">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-full">
                            <Info className="h-5 w-5 text-blue-600" />
                          </div>
                          <CardTitle className="text-lg text-blue-800">
                            Overall Assessment - {selectedTransformerUnit}
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="flex gap-4 items-start">
                          <div className="flex-1">
                            <p className="text-sm text-blue-700 leading-relaxed">
                              Transformer {selectedTransformerUnit} is currently operating with a health index of{" "}
                              {kpiData.healthIndex.value}% ({kpiData.healthIndex.status}). The risk level is{" "}
                              {kpiData.riskIndex.status.toLowerCase()} ({kpiData.riskIndex.value}%)
                              {selectedTransformerUnit === "ATR-1" && " (5/10) due to DGA gases and thermal aging"}.
                              Criticality index is {kpiData.criticalityIndex.status.toLowerCase()} (
                              {kpiData.criticalityIndex.value}%)
                              {selectedTransformerUnit === "ATR-1" && " as it feeds critical loads"}. Remaining useful
                              life is estimated at {kpiData.remainingUsefulLife.value} years.
                            </p>
                            <div className="mt-4 p-3 bg-blue-100/50 rounded-lg border border-blue-200">
                              <h4 className="text-sm font-semibold text-blue-800 mb-2">
                                Recommendations for {selectedTransformerUnit}:
                              </h4>
                              <ul className="text-xs text-blue-700 space-y-1 pl-4 list-disc">
                                {selectedTransformerUnit === "ATR-1" ? (
                                  <>
                                    <li>Monitor DGA levels closely due to moderate gas concentrations</li>
                                    <li>Address thermal aging through improved cooling strategies</li>
                                    <li>Schedule preventive maintenance to address insulation aging</li>
                                    <li>Continue monitoring BCH/OSR events for early fault detection</li>
                                    <li>Plan for future replacement within 10-15 years based on RUL</li>
                                  </>
                                ) : (
                                  <>
                                    {kpiData.healthIndex.value > 80 && <li>Continue regular monitoring protocols</li>}
                                    {kpiData.riskIndex.value > 40 && (
                                      <li>Increase monitoring frequency for risk factors</li>
                                    )}
                                    {kpiData.criticalityIndex.value > 30 && (
                                      <li>Schedule immediate maintenance intervention</li>
                                    )}
                                    <li>Monitor load profile during peak operational hours</li>
                                    <li>Verify cooling system efficiency and performance</li>
                                    {kpiData.remainingUsefulLife.value < 15 && (
                                      <li>Consider replacement planning within next 5-10 years</li>
                                    )}
                                  </>
                                )}
                              </ul>
                            </div>
                          </div>
                          <div className="hidden md:block w-24 h-24 bg-blue-100 rounded-full flex-shrink-0 relative overflow-hidden">
                            <div className="absolute inset-2 rounded-full border-4 border-blue-200 border-t-blue-500 animate-spin [animation-duration:3s]"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-lg font-bold text-blue-700">{kpiData.healthIndex.value}%</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  )
}
