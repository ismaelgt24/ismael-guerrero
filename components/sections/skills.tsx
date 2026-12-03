"use client"

import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { FAMILIES, FAMILY_SHORT, TECHS, type TechFamily } from "@/lib/techs"

export default function Skills() {
  const [selectedFamily, setSelectedFamily] = useState<"All" | TechFamily>("All")
  const [hoveredNumber, setHoveredNumber] = useState<number | null>(null)

  const filtered = useMemo(
    () =>
      selectedFamily === "All"
        ? TECHS
        : TECHS.filter((tech) => tech.family === selectedFamily),
    [selectedFamily]
  )

  const hoveredTech =
    hoveredNumber == null
      ? undefined
      : TECHS.find((tech) => tech.atomicNumber === hoveredNumber)

  const selectFamily = (family: "All" | TechFamily) => {
    setSelectedFamily(family)
    setHoveredNumber(null)
  }

  return (
    <section
      id="Skills"
      className="flex w-full items-center justify-center bg-background px-6 py-16 text-foreground"
    >
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
            Mis habilidades
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground md:text-lg">
            Mi stack técnico organizado como una tabla periódica. Filtra por
            familia y explora cada tecnología.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {FAMILIES.map((family) => {
              const isActive = selectedFamily === family
              return (
                <Badge
                  key={family}
                  asChild
                  variant={isActive ? "primary" : "outline"}
                  className={cn(
                    "cursor-pointer px-3.5 py-1.5 font-mono text-xs transition",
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

          <span className="font-mono text-xs text-muted-foreground">
            {filtered.length} elementos
          </span>
        </div>

        <div
          className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8"
          onMouseLeave={() => setHoveredNumber(null)}
          onBlur={() => setHoveredNumber(null)}
        >
          {filtered.map((tech) => {
            const isHovered = hoveredNumber === tech.atomicNumber
            return (
              <Badge
                key={tech.atomicNumber}
                asChild
                variant={isHovered ? "primary" : "outline"}
                className={cn(
                  "flex h-full w-full flex-col items-start justify-start gap-0 rounded-2xl px-3.5 py-3.5 text-left whitespace-normal transition-all duration-200",
                  isHovered
                    ? "-translate-y-1 shadow-md"
                    : "bg-card hover:-translate-y-0.5 hover:border-primary/60"
                )}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredNumber(tech.atomicNumber)}
                  onFocus={() => setHoveredNumber(tech.atomicNumber)}
                >
                  <div
                    className={cn(
                      "flex items-center justify-between font-mono text-[11px]",
                      isHovered ? "text-white/70" : "text-muted-foreground"
                    )}
                  >
                    <span>{String(tech.atomicNumber).padStart(2, "0")}</span>
                    <span>{FAMILY_SHORT[tech.family]}</span>
                  </div>

                  <div className="mt-1 text-2xl font-bold tracking-tight">
                    {tech.symbol}
                  </div>

                  <div
                    className={cn(
                      "mt-1 truncate text-xs font-medium",
                      isHovered ? "text-white/90" : "text-foreground/80"
                    )}
                  >
                    {tech.name}
                  </div>
                </button>
              </Badge>
            )
          })}
        </div>

        <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          {hoveredTech ? (
            <>
              <div>
                <span className="mr-2 font-mono text-xs text-muted-foreground">
                  #{String(hoveredTech.atomicNumber).padStart(2, "0")} ·{" "}
                  {hoveredTech.symbol}
                </span>
                <strong className="text-sm font-semibold">
                  {hoveredTech.name}
                </strong>
                <span className="ml-2 text-xs text-muted-foreground">
                  ({hoveredTech.family})
                </span>
              </div>
              <p className="text-xs text-muted-foreground sm:text-sm">
                {hoveredTech.summary}
              </p>
            </>
          ) : (
            <>
              <strong className="text-sm font-semibold">Explora la tabla</strong>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Pasa el cursor sobre una tecnología para ver su detalle.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
