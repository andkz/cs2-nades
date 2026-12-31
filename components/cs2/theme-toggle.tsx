"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ThemeToggle({
  compact = false,
  className,
}: {
  compact?: boolean
  className?: string
}) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = !mounted || resolvedTheme === "dark"

  const toggle = () => {
    setTheme(isDark ? "light" : "dark")
  }

  if (compact) {
    return (
      <Button
        variant="outline"
        size="icon"
        onClick={toggle}
        aria-label={isDark ? "Przełącz na jasny motyw" : "Przełącz na ciemny motyw"}
        title={isDark ? "Jasny motyw (klawisz D)" : "Ciemny motyw (klawisz D)"}
        className={className}
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
      </Button>
    )
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggle}
      aria-label={isDark ? "Przełącz na jasny motyw" : "Przełącz na ciemny motyw"}
      className={cn("w-full justify-between font-mono text-xs", className)}
    >
      <span className="flex items-center gap-2">
        {isDark ? <MoonIcon /> : <SunIcon />}
        <span>Motyw: {isDark ? "Dark" : "Light"}</span>
      </span>
      <span className="text-muted-foreground">D</span>
    </Button>
  )
}
