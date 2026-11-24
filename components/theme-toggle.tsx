"use client"

import { Moon, Sun } from "lucide-react"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"
import { useThemeToggle } from "@/hooks/use-theme-toggle"
import { cn } from "@/lib/utils"

type ThemeToggleProps = {
  variant?: ComponentProps<typeof Button>["variant"]
  className?: string
}

export function ThemeToggle({ variant = "neutral", className = "" }: ThemeToggleProps) {
  const toggleTheme = useThemeToggle()

  return (
    <Button
      type="button"
      variant={variant}
      size="icon-lg"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={cn("relative rounded-4xl", className)}
    >
      <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
