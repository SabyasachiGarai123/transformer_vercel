"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"

export function DirectThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  // Initialize on mount
  useEffect(() => {
    // Check if dark mode is already active
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [])

  // Function to toggle dark mode
  const toggleDarkMode = () => {
    if (document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.remove("dark")
      setIsDark(false)
      localStorage.setItem("theme", "light")
    } else {
      document.documentElement.classList.add("dark")
      setIsDark(true)
      localStorage.setItem("theme", "dark")
    }
  }

  return (
    <Button variant="outline" size="icon" onClick={toggleDarkMode} aria-label="Toggle theme">
      {isDark ? <Moon className="h-[1.2rem] w-[1.2rem]" /> : <Sun className="h-[1.2rem] w-[1.2rem]" />}
    </Button>
  )
}
