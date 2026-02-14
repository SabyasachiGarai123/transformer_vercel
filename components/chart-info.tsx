"use client"

import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface ChartInfoProps {
  title: string
  description: string
  details?: string
}

export function ChartInfo({ title, description, details }: ChartInfoProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 rounded-full p-0">
          <Info className="h-4 w-4" />
          <span className="sr-only">More information</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {details && <div className="text-sm mt-2">{details}</div>}
      </DialogContent>
    </Dialog>
  )
}
