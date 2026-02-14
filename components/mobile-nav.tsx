"use client"

import { useState } from "react"
import { Menu, AlertCircle, Thermometer, Zap, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DirectThemeToggle } from "@/components/direct-theme-toggle"

export function MobileNav({
  activeTransformer,
  setActiveTransformer,
}: {
  activeTransformer: string
  setActiveTransformer: (value: string) => void
}) {
  const [open, setOpen] = useState(false)

  const handleTransformerChange = (transformer: string) => {
    setActiveTransformer(transformer)
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Transformer Monitoring
          </SheetTitle>
        </SheetHeader>

        <div className="px-2 py-4 border-b">
          <h3 className="text-sm font-medium mb-3">Select Transformer</h3>
          <div className="grid grid-cols-1 gap-3">
            <Button
              variant={activeTransformer === "putki" ? "default" : "outline"}
              className="justify-start"
              onClick={() => handleTransformerChange("putki")}
            >
              Putki
            </Button>
            <Button
              variant={activeTransformer === "kalyaneshwari" ? "default" : "outline"}
              className="justify-start"
              onClick={() => handleTransformerChange("kalyaneshwari")}
            >
              Kalyaneshwari
            </Button>
          </div>
        </div>

        <nav className="grid gap-2 px-2 py-4">
          <h3 className="text-sm font-medium mb-3">Dashboard Sections</h3>
          <Button variant="ghost" className="justify-start" onClick={() => setOpen(false)}>
            <AlertCircle className="h-4 w-4 mr-2" />
            Overview
          </Button>
          <Button variant="ghost" className="justify-start" onClick={() => setOpen(false)}>
            <Thermometer className="h-4 w-4 mr-2" />
            Temperature
          </Button>
          <Button variant="ghost" className="justify-start" onClick={() => setOpen(false)}>
            <Zap className="h-4 w-4 mr-2" />
            Electrical
          </Button>
          <Button variant="ghost" className="justify-start" onClick={() => setOpen(false)}>
            <Settings className="h-4 w-4 mr-2" />
            Mechanical
          </Button>
        </nav>

        <div className="mt-auto p-4 flex justify-between items-center border-t">
          <span className="text-sm font-medium">Theme</span>
          <DirectThemeToggle />
        </div>
      </SheetContent>
    </Sheet>
  )
}
