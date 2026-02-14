"use client"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, AlertTriangle, Flame } from "lucide-react"

interface KPIPopupProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function KPIPopup({ open, onOpenChange }: KPIPopupProps) {
  // Sample KPI data based on transformer analysis
  const kpiData = {
    healthIndex: {
      value: 85,
      status: "Good",
      color: "text-green-600",
      bgColor: "bg-green-100",
      analysis:
        "Transformer is operating within normal parameters. Oil quality is good, temperature levels are stable, and electrical parameters are within acceptable ranges.",
    },
    riskIndex: {
      value: 35,
      status: "Medium",
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      analysis:
        "Some monitoring required. Partial discharge levels are elevated during peak hours. Load profile shows occasional stress periods that need attention.",
    },
    criticalityIndex: {
      value: 15,
      status: "Low",
      color: "text-red-600",
      bgColor: "bg-red-100",
      analysis:
        "Low criticality level indicates stable operation. No immediate maintenance required, but continued monitoring recommended for optimal performance.",
    },
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Transformer KPI Analysis</DialogTitle>
          <DialogDescription>
            Comprehensive analysis of transformer health, risk, and criticality indices
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 mt-6">
          {/* Health Index */}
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
                  <div className="text-lg font-bold text-green-600">92%</div>
                  <div className="text-xs text-muted-foreground">Oil Quality</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">88%</div>
                  <div className="text-xs text-muted-foreground">Insulation</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">85%</div>
                  <div className="text-xs text-muted-foreground">Cooling System</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Risk Index */}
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
                    <span className="text-sm font-bold">{kpiData.riskIndex.value}%</span>
                  </div>
                  <Progress value={kpiData.riskIndex.value} className="h-3" />
                </div>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm leading-relaxed">{kpiData.riskIndex.analysis}</p>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="text-lg font-bold text-yellow-600">42%</div>
                  <div className="text-xs text-muted-foreground">PD Activity</div>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="text-lg font-bold text-yellow-600">28%</div>
                  <div className="text-xs text-muted-foreground">Load Stress</div>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="text-lg font-bold text-yellow-600">35%</div>
                  <div className="text-xs text-muted-foreground">Age Factor</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Criticality Index */}
          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-full">
                  <Flame className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Criticality Index (CI)</CardTitle>
                  <CardDescription>System impact and urgency assessment</CardDescription>
                </div>
                <Badge className={`ml-auto ${kpiData.criticalityIndex.bgColor} ${kpiData.criticalityIndex.color}`}>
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
                <div className="p-3 bg-red-50 rounded-lg">
                  <div className="text-lg font-bold text-red-600">12%</div>
                  <div className="text-xs text-muted-foreground">Failure Impact</div>
                </div>
                <div className="p-3 bg-red-50 rounded-lg">
                  <div className="text-lg font-bold text-red-600">18%</div>
                  <div className="text-xs text-muted-foreground">Maintenance Urgency</div>
                </div>
                <div className="p-3 bg-red-50 rounded-lg">
                  <div className="text-lg font-bold text-red-600">15%</div>
                  <div className="text-xs text-muted-foreground">System Dependency</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-lg text-blue-800">Overall Assessment</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-blue-700 leading-relaxed">
                The transformer is currently operating in good condition with a high health index of 85%. While there is
                a medium risk level (35%) primarily due to elevated PD activity during peak hours, the low criticality
                index (15%) indicates no immediate action is required. Continued monitoring and scheduled maintenance
                will ensure optimal performance and longevity.
              </p>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
