"use client";

import React, { useMemo, useState } from "react";

export type TechFamily = "Frontend" | "Backend" | "Database" | "DevOps & Tools";

export interface PeriodicTech {
  atomicNumber: number;
  symbol: string;
  name: string;
  family: TechFamily;
  summary: string;
}

export const PERIODIC_STACK: PeriodicTech[] = [
  { atomicNumber: 1, symbol: "Ts", name: "TypeScript", family: "Frontend", summary: "Tipado estricto para apps escalables" },
  { atomicNumber: 2, symbol: "Nx", name: "Next.js", family: "Frontend", summary: "App Router, SSR y arquitectura full-stack" },
  { atomicNumber: 3, symbol: "Rc", name: "React", family: "Frontend", summary: "Interfaces modulares y componentes interactivos" },
  { atomicNumber: 4, symbol: "Tw", name: "Tailwind CSS", family: "Frontend", summary: "Sistemas de diseño rápidos y responsivos" },
  { atomicNumber: 5, symbol: "Ns", name: "NestJS", family: "Backend", summary: "APIs estructuradas y arquitectura modular" },
  { atomicNumber: 6, symbol: "Nd", name: "Node.js", family: "Backend", summary: "Servicios y lógica de servidor en JS/TS" },
  { atomicNumber: 7, symbol: "Pg", name: "PostgreSQL", family: "Database", summary: "Modelado relacional, integridad y RLS" },
  { atomicNumber: 8, symbol: "Pm", name: "Prisma ORM", family: "Database", summary: "Consultas tipadas y migraciones limpias" },
  { atomicNumber: 9, symbol: "To", name: "TypeORM", family: "Database", summary: "Mapeo objeto-relacional y entidades" },
  { atomicNumber: 10, symbol: "Dk", name: "Docker", family: "DevOps & Tools", summary: "Contenerización y entornos reproducibles" },
  { atomicNumber: 11, symbol: "Gt", name: "Git", family: "DevOps & Tools", summary: "Control de versiones y flujos colaborativos" },
  { atomicNumber: 12, symbol: "Ph", name: "Phaser 3", family: "Frontend", summary: "Prototipado y mecánicas 2D en navegador" },
];

const FAMILIES: ("All" | TechFamily)[] = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "DevOps & Tools",
];

export default function HeroPeriodicStack() {
  const [selectedFamily, setSelectedFamily] = useState<"All" | TechFamily>("All");
  const [activeTech, setActiveTech] = useState<PeriodicTech>(
    PERIODIC_STACK[0] ?? {
      atomicNumber: 0,
      symbol: "—",
      name: "Sin selección",
      family: "Frontend",
      summary: "",
    }
  );

  const filteredTechs = useMemo(() => {
    if (selectedFamily === "All") return PERIODIC_STACK;
    return PERIODIC_STACK.filter((item) => item.family === selectedFamily);
  }, [selectedFamily]);

  return (
    <section className="min-h-[90svh] bg-[#f4f2ee] text-[#0d0d0d] px-6 py-12 flex items-center">
        {/* Tabla periódica interactiva */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {FAMILIES.map((family) => {
                const isActive = selectedFamily === family;
                return (
                  <button
                    key={family}
                    type="button"
                    onClick={() => setSelectedFamily(family)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition cursor-pointer ${
                      isActive
                        ? "bg-[#0d0d0d] text-white"
                        : "bg-white text-[#3a3a3a] border border-black/10 hover:border-black/30"
                    }`}
                  >
                    {family}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-mono text-[#77756f]">
              {filteredTechs.length} elementos
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {filteredTechs.map((tech) => {
              const isSelected = activeTech.atomicNumber === tech.atomicNumber;
              return (
                <button
                  key={tech.atomicNumber}
                  type="button"
                  onMouseEnter={() => setActiveTech(tech)}
                  onFocus={() => setActiveTech(tech)}
                  onClick={() => setActiveTech(tech)}
                  className={`group text-left rounded-2xl p-3.5 transition-all duration-200 border cursor-pointer ${
                    isSelected
                      ? "bg-[#0d0d0d] text-white border-[#0d0d0d] -translate-y-1 shadow-md"
                      : "bg-white text-[#0d0d0d] border-black/10 hover:-translate-y-0.5 hover:border-black/30"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono opacity-70">
                    <span>{String(tech.atomicNumber).padStart(2, "0")}</span>
                    <span>{tech.family.split(" ")[0]}</span>
                  </div>

                  <div className="text-2xl font-bold tracking-tight mt-1">
                    {tech.symbol}
                  </div>

                  <div className="text-xs font-medium truncate mt-1">
                    {tech.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Barra inferior con el detalle del elemento activo */}
          <div className="rounded-2xl bg-white border border-black/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <span className="text-xs font-mono text-[#77756f] mr-2">
                #{String(activeTech.atomicNumber).padStart(2, "0")} · {activeTech.symbol}
              </span>
              <strong className="text-sm font-semibold">{activeTech.name}</strong>
              <span className="text-xs text-[#77756f] ml-2">({activeTech.family})</span>
            </div>
            <p className="text-xs sm:text-sm text-[#3a3a3a]">{activeTech.summary}</p>
          </div>
        </div>
    </section>
  );
}