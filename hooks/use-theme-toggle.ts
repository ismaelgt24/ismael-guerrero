"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function useThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return React.useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }, [resolvedTheme, setTheme])
}
