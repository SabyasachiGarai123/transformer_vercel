"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import DuvalTriangleImageOverlay from "@/components/DuvalTriangleImageOverlay"
import DuvalTriangle4ImageOverlay from "@/components/DuvalTriangle4ImageOverlay"
import DuvalTriangle5ImageOverlay from "@/components/DuvalTriangle5ImageOverlay"

interface DuvalTriangleProps {
  transformer?: string
}

export function DuvalTriangle({ transformer }: DuvalTriangleProps) {
  const [activeTab, setActiveTab] = useState("DT-1")

  if (transformer === "ATR-3") {
    return (
      <div className="space-y-4">
        <div className="flex gap-2 mb-4">
          <Button
            variant={activeTab === "DT-1" ? "default" : "outline"}
            onClick={() => setActiveTab("DT-1")}
            className="px-4 py-2"
          >
            DT-1
          </Button>
          <Button
            variant={activeTab === "DT-2" ? "default" : "outline"}
            onClick={() => setActiveTab("DT-2")}
            className="px-4 py-2"
          >
            DT-2
          </Button>
          <Button
            variant={activeTab === "DT-3" ? "default" : "outline"}
            onClick={() => setActiveTab("DT-3")}
            className="px-4 py-2"
          >
            DT-3
          </Button>
        </div>

        {activeTab === "DT-1" && (
          <Card className="relative">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Duval Triangle Analysis - DT-1</CardTitle>
              <CardDescription>Interactive gas composition fault diagnosis</CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <DuvalTriangleImageOverlay
                width={760}
                height={620}
                imgSrc="/duval1.png"
                anchors={{
                  A: { x: 50, y: 580 }, // left base (CH4 100%)
                  B: { x: 710, y: 580 }, // right base (C2H4 100%)
                  C: { x: 380, y: 40 }, // top (C2H2 100%)
                }}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === "DT-2" && (
          <Card className="relative">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Duval Triangle Analysis - DT-2</CardTitle>
              <CardDescription>Interactive Triangle 2 for PD, T1, T2 analysis</CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <DuvalTriangle4ImageOverlay
                width={760}
                height={620}
                imgSrc="/duval4.png"
                anchors={{
                  A: { x: 60, y: 500 }, // left base (C2H6)
                  B: { x: 700, y: 500 }, // right base (CH4)
                  C: { x: 380, y: 80 }, // top (H2)
                }}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === "DT-3" && (
          <Card className="relative">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Duval Triangle Analysis - DT-3</CardTitle>
              <CardDescription>Interactive Triangle 3 for T2/T3 thermal fault analysis</CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <DuvalTriangle5ImageOverlay
                width={760}
                height={620}
                imgSrc="/duval5.png"
                anchors={{
                  A: { x: 60, y: 500 }, // left base (C2H6)
                  B: { x: 700, y: 500 }, // right base (C2H4)
                  C: { x: 380, y: 80 }, // top (CH4)
                }}
              />
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Triangle Visualization - Content Removed */}
      <Card className="relative">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Duval Triangle Analysis</CardTitle>
          <CardDescription>Gas composition fault diagnosis</CardDescription>
        </CardHeader>
        <CardContent className="relative"></CardContent>
      </Card>

      {/* Fault Types Legend - Content Removed */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Fault Types Legend</CardTitle>
        </CardHeader>
        <CardContent></CardContent>
      </Card>
    </div>
  )
}
