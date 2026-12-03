"use client"

import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  FAMILIES,
  FAMILY_SHORT,
  FALLBACK_TECH,
  TECHS,
  type TechFamily,
} from "@/lib/techs"

export default function TechPeriodicTable() {
  const [selectedFamily, setSelectedFamily] = useState<"All" | TechFamily>("All")
  const [activeNumber, setActiveNumber] = useState(TECHS[0]?.atomicNumber ?? 0)

  const filtered = useMemo(
    () =>
      selectedFamily === "All"
        ? TECHS
        : TECHS.filter((tech) => tech.family === selectedFamily),
    [selectedFamily]
  )

  const activeTech =
    TECHS.find((tech) => tech.atomicNumber === activeNumber) ?? FALLBACK_TECH

  const selectFamily = (family: "All" | TechFamily) => {
    setSelectedFamily(family)
    const list =
      family === "All" ? TECHS : TECHS.filter((tech) => tech.family === family)
    if (!list.some((tech) => tech.atomicNumber === activeNumber)) {
      const first = list[0]
      if (first) setActiveNumber(first.atomicNumber)
    }
  }

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold tracking-tight text-primary sm:text-xl">
          Mis Tecnologías
        </h3>
        <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
          {filtered.length} elementos
        </span>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {FAMILIES.map((family) => {
          const isActive = selectedFamily === family
          return (
            <Badge
              key={family}
              asChild
              variant={isActive ? "primary" : "outline"}
              className={cn(
                "cursor-pointer px-2.5 py-0.5 text-[11px] transition-colors sm:text-xs",
                !isActive &&
                  "bg-card hover:border-primary/60 hover:text-primary"
              )}
            >
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => selectFamily(family)}
              >
                {family}
              </button>
            </Badge>
          )
        })}
      </div>

      <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {filtered.map((tech) => {
          const isSelected = tech.atomicNumber === activeNumber
          return (
            <Badge
              key={tech.atomicNumber}
              asChild
              variant={isSelected ? "primary" : "outline"}
              className={cn(
                "flex h-full w-full flex-col items-start justify-start gap-0.5 rounded-md px-1.5 py-1.5 text-left whitespace-normal transition-all duration-200",
                isSelected
                  ? "-translate-y-0.5 shadow-md"
                  : "bg-card hover:-translate-y-0.5 hover:border-primary/60"
              )}
            >
              <button
                type="button"
                aria-pressed={isSelected}
                onMouseEnter={() => setActiveNumber(tech.atomicNumber)}
                onFocus={() => setActiveNumber(tech.atomicNumber)}
                onClick={() => setActiveNumber(tech.atomicNumber)}
              >
                <span
                  className={cn(
                    "flex items-center justify-between font-mono text-[8px] sm:text-[9px]",
                    isSelected ? "text-white/70" : "text-muted-foreground"
                  )}
                >
                  <span>{String(tech.atomicNumber).padStart(2, "0")}</span>
                  <span>{FAMILY_SHORT[tech.family]}</span>
                </span>
                <span className="mt-0.5 block text-sm leading-none font-bold tracking-tight sm:text-base">
                  {tech.symbol}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block truncate text-[9px] font-medium sm:text-[10px]",
                    isSelected ? "text-white/90" : "text-foreground/80"
                  )}
                >
                  {tech.name}
                </span>
              </button>
            </Badge>
          )
        })}
      </div>

      {/*
      <div className="mt-3 flex flex-col gap-1 rounded-lg border border-border bg-card px-3 py-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
            #{String(activeTech.atomicNumber).padStart(2, "0")} ·{" "}
            {activeTech.symbol}
          </span>
          <strong className="text-xs font-semibold sm:text-sm">
            {activeTech.name}
          </strong>
          <span className="text-[10px] text-muted-foreground sm:text-xs">
            ({activeTech.family})
          </span>
        </div>
        <p className="text-[10px] text-muted-foreground sm:text-xs">
          {activeTech.summary}
        </p>
      </div>
      */}
    </div>
  )
}
