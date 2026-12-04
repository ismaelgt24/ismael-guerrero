export type TechFamily = "Frontend" | "Backend" | "Database" | "DevOps & Tools"
import oracleLogo from "@/components/icons/oracle-logo"
import { SVGProps } from "react"

export type Tech = {
  atomicNumber: number
  symbol: SVGProps<SVGSVGElement>,
  name: string
  family: TechFamily
  summary: string
}


export const TECHS: Tech[] = [
  // {
  //   atomicNumber: 1,
  //   symbol: "Ts",
  //   name: "TypeScript",
  //   family: "Frontend",
  //   summary: "Tipado estricto para aplicaciones escalables.",
  // },
  // {
  //   atomicNumber: 2,
  //   symbol: "Py",
  //   name: "Python",
  //   family: "Backend",
  //   summary: "Scripts, procesamiento de datos y automatización.",
  // },
  // {
  //   atomicNumber: 3,
  //   symbol: "Sq",
  //   name: "SQL",
  //   family: "Database",
  //   summary: "Consultas y modelado de datos relacionales.",
  // },
  // {
  //   atomicNumber: 4,
  //   symbol: "Rc",
  //   name: "React",
  //   family: "Frontend",
  //   summary: "Interfaces modulares y componentes interactivos.",
  // },
  // {
  //   atomicNumber: 5,
  //   symbol: "Nx",
  //   name: "Next.js",
  //   family: "Frontend",
  //   summary: "App Router, SSR y arquitectura full-stack.",
  // },
  // {
  //   atomicNumber: 6,
  //   symbol: "Vu",
  //   name: "Vue",
  //   family: "Frontend",
  //   summary: "Componentes reactivos y Single-File Components.",
  // },
  // {
  //   atomicNumber: 7,
  //   symbol: "Ns",
  //   name: "NestJS",
  //   family: "Backend",
  //   summary: "APIs estructuradas y arquitectura modular.",
  // },
  // {
  //   atomicNumber: 8,
  //   symbol: "Ex",
  //   name: "Express",
  //   family: "Backend",
  //   summary: "Servicios HTTP ligeros y flexibles.",
  // },
  // {
  //   atomicNumber: 9,
  //   symbol: "Nd",
  //   name: "Node.js",
  //   family: "Backend",
  //   summary: "Runtime de servidor en JavaScript y TypeScript.",
  // },
  // {
  //   atomicNumber: 10,
  //   symbol: "Pm",
  //   name: "Prisma ORM",
  //   family: "Database",
  //   summary: "Consultas tipadas y migraciones limpias.",
  // },
  // {
  //   atomicNumber: 11,
  //   symbol: "To",
  //   name: "TypeORM",
  //   family: "Database",
  //   summary: "Entidades y mapeo objeto-relacional.",
  // },
  // {
  //   atomicNumber: 12,
  //   symbol: "Pg",
  //   name: "PostgreSQL",
  //   family: "Database",
  //   summary: "Relacional robusto, integridad y consultas avanzadas.",
  // },
  {
    atomicNumber: 13,
    symbol: oracleLogo,
    name: "OracleSQL",
    family: "Database",
    summary: "Consultas enterprise y procedimientos almacenados.",
  },
  // {
  //   atomicNumber: 14,
  //   symbol: "Mg",
  //   name: "MongoDB",
  //   family: "Database",
  //   summary: "Documentos flexibles y escalabilidad horizontal.",
  // },
  // {
  //   atomicNumber: 15,
  //   symbol: "Rd",
  //   name: "Redis",
  //   family: "Database",
  //   summary: "Caché en memoria y respuestas de baja latencia.",
  // },
  // {
  //   atomicNumber: 16,
  //   symbol: "Gt",
  //   name: "Git",
  //   family: "DevOps & Tools",
  //   summary: "Control de versiones y flujos colaborativos.",
  // },
  // {
  //   atomicNumber: 17,
  //   symbol: "Dk",
  //   name: "Docker",
  //   family: "DevOps & Tools",
  //   summary: "Contenedores y entornos reproducibles.",
  // },
]

export const FAMILIES: ("All" | TechFamily)[] = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "DevOps & Tools",
]

export const FAMILY_SHORT: Record<TechFamily, string> = {
  Frontend: "Front",
  Backend: "Back",
  Database: "DB",
  "DevOps & Tools": "Ops",
}

export const FALLBACK_TECH: Tech = {
  atomicNumber: 0,
  symbol: "—",
  name: "Sin selección",
  family: "Frontend",
  summary: "",
}
