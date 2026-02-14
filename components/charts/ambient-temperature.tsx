"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"

export function AmbientTemperature() {
  const [temperature] = useState(28.5)
  const minTemp = 0
  const maxTemp = 50
  const progress = ((temperature - minTemp) / (maxTemp - minTemp)) * 100

  // Determine color based on temperature
  let color = "bg-green-500"
  if (temperature > 35) color = "bg-red-500"
  else if (temperature > 30) color = "bg-orange-500"

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="relative w-6 h-40 bg-muted rounded-full overflow-hidden mb-4">
        <div
          className={`absolute bottom-0 w-full ${color} transition-all duration-500`}
          style={{ height: `${progress}%` }}
        />
        <div className="absolute inset-0 flex flex-col justify-between p-1">
          <span className="text-[8px] text-center">{maxTemp}°C</span>
          <span className="text-[8px] text-center">{minTemp}°C</span>
        </div>
      </div>
      <div className="text-3xl font-bold">{temperature.toFixed(1)}°C</div>
      <div className="text-sm text-muted-foreground mt-1">Ambient Temperature</div>
      <div className="w-full mt-4">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>Min: {minTemp}°C</span>
          <span>Max: {maxTemp}°C</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>
    </div>
  )
}
