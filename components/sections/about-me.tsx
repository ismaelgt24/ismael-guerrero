import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import TechPeriodicTable from '@/components/sections/tech-periodic-table';
import Image from 'next/image';
import { Badge } from '../ui/badge';
import type { TechFamily } from '@/lib/techs';

export default function AboutMe() {

    type Tech = {
  atomicNumber: number
  symbol: string
  name: string
  family: TechFamily
  summary: string
}

const TECHS: Tech[] = [
  {
    atomicNumber: 1,
    symbol: "Ts",
    name: "TypeScript",
    family: "Frontend",
    summary: "Tipado estricto para aplicaciones escalables.",
  },
  {
    atomicNumber: 2,
    symbol: "Py",
    name: "Python",
    family: "Backend",
    summary: "Scripts, procesamiento de datos y automatización.",
  },
  {
    atomicNumber: 3,
    symbol: "Sq",
    name: "SQL",
    family: "Database",
    summary: "Consultas y modelado de datos relacionales.",
  },
  {
    atomicNumber: 4,
    symbol: "Rc",
    name: "React",
    family: "Frontend",
    summary: "Interfaces modulares y componentes interactivos.",
  },
  {
    atomicNumber: 5,
    symbol: "Nx",
    name: "Next.js",
    family: "Frontend",
    summary: "App Router, SSR y arquitectura full-stack.",
  },
  {
    atomicNumber: 6,
    symbol: "Vu",
    name: "Vue",
    family: "Frontend",
    summary: "Componentes reactivos y Single-File Components.",
  },
  {
    atomicNumber: 7,
    symbol: "Ns",
    name: "NestJS",
    family: "Backend",
    summary: "APIs estructuradas y arquitectura modular.",
  },
  {
    atomicNumber: 8,
    symbol: "Ex",
    name: "Express",
    family: "Backend",
    summary: "Servicios HTTP ligeros y flexibles.",
  },
  {
    atomicNumber: 9,
    symbol: "Nd",
    name: "Node.js",
    family: "Backend",
    summary: "Runtime de servidor en JavaScript y TypeScript.",
  },
  {
    atomicNumber: 10,
    symbol: "Pm",
    name: "Prisma ORM",
    family: "Database",
    summary: "Consultas tipadas y migraciones limpias.",
  },
  {
    atomicNumber: 11,
    symbol: "To",
    name: "TypeORM",
    family: "Database",
    summary: "Entidades y mapeo objeto-relacional.",
  },
  {
    atomicNumber: 12,
    symbol: "Pg",
    name: "PostgreSQL",
    family: "Database",
    summary: "Relacional robusto, integridad y consultas avanzadas.",
  },
  {
    atomicNumber: 13,
    symbol: "Or",
    name: "OracleSQL",
    family: "Database",
    summary: "Consultas enterprise y procedimientos almacenados.",
  },
  {
    atomicNumber: 14,
    symbol: "Mg",
    name: "MongoDB",
    family: "Database",
    summary: "Documentos flexibles y escalabilidad horizontal.",
  },
  {
    atomicNumber: 15,
    symbol: "Rd",
    name: "Redis",
    family: "Database",
    summary: "Caché en memoria y respuestas de baja latencia.",
  },
  {
    atomicNumber: 16,
    symbol: "Gt",
    name: "Git",
    family: "DevOps & Tools",
    summary: "Control de versiones y flujos colaborativos.",
  },
  {
    atomicNumber: 17,
    symbol: "Dk",
    name: "Docker",
    family: "DevOps & Tools",
    summary: "Contenedores y entornos reproducibles.",
  },
]
  return (
    <section id="AboutMe" className="container mx-auto flex min-h-dvh flex-col overflow-x-clip px-4 py-8 sm:px-6 sm:py-12 md:py-16 lg:py-20 2xl:max-w-[1400px]">
      {/* Grid / Contenedor de alto completo */}
      <div className="flex flex-1 flex-col justify-center gap-6 md:grid md:flex-none md:my-auto md:grid-cols-2 md:items-center md:gap-10 lg:gap-16">
        {/* Columna de imagen (visible desde md) */}
        <div className="hidden md:block">
          <div className="relative mx-auto w-full max-w-md">
            <Image
              src="/About_Me.jpg"
              alt="Ismael Guerrero"
              width={500}
              height={600}
              className="h-96 w-full rounded-xl object-cover object-bottom lg:h-[28rem] xl:h-[30rem]"
            />

            {/* SVG Element */}
            <div className="pointer-events-none absolute bottom-0 start-0 -z-[1] -translate-x-6 translate-y-6 lg:-translate-x-8 lg:translate-y-8">
              <svg
                className="h-auto w-28 text-muted-foreground/60 lg:w-36 xl:w-40"
                width="696"
                height="653"
                viewBox="0 0 696 653"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="72.5" cy="29.5" r="29.5" fill="currentColor" />
                <circle cx="171.5" cy="29.5" r="29.5" fill="currentColor" />
                <circle cx="270.5" cy="29.5" r="29.5" fill="currentColor" />
                <circle cx="369.5" cy="29.5" r="29.5" fill="currentColor" />
                <circle cx="468.5" cy="29.5" r="29.5" fill="currentColor" />
                <circle cx="567.5" cy="29.5" r="29.5" fill="currentColor" />
                <circle cx="666.5" cy="29.5" r="29.5" fill="currentColor" />
                <circle cx="29.5" cy="128.5" r="29.5" fill="currentColor" />
                <circle cx="128.5" cy="128.5" r="29.5" fill="currentColor" />
                <circle cx="227.5" cy="128.5" r="29.5" fill="currentColor" />
                <circle cx="326.5" cy="128.5" r="29.5" fill="currentColor" />
                <circle cx="425.5" cy="128.5" r="29.5" fill="currentColor" />
                <circle cx="524.5" cy="128.5" r="29.5" fill="currentColor" />
                <circle cx="623.5" cy="128.5" r="29.5" fill="currentColor" />
                <circle cx="72.5" cy="227.5" r="29.5" fill="currentColor" />
                <circle cx="171.5" cy="227.5" r="29.5" fill="currentColor" />
                <circle cx="270.5" cy="227.5" r="29.5" fill="currentColor" />
                <circle cx="369.5" cy="227.5" r="29.5" fill="currentColor" />
                <circle cx="468.5" cy="227.5" r="29.5" fill="currentColor" />
                <circle cx="567.5" cy="227.5" r="29.5" fill="currentColor" />
                <circle cx="666.5" cy="227.5" r="29.5" fill="currentColor" />
                <circle cx="29.5" cy="326.5" r="29.5" fill="currentColor" />
                <circle cx="128.5" cy="326.5" r="29.5" fill="currentColor" />
                <circle cx="227.5" cy="326.5" r="29.5" fill="currentColor" />
                <circle cx="326.5" cy="326.5" r="29.5" fill="currentColor" />
                <circle cx="425.5" cy="326.5" r="29.5" fill="currentColor" />
                <circle cx="524.5" cy="326.5" r="29.5" fill="currentColor" />
                <circle cx="623.5" cy="326.5" r="29.5" fill="currentColor" />
                <circle cx="72.5" cy="425.5" r="29.5" fill="currentColor" />
                <circle cx="171.5" cy="425.5" r="29.5" fill="currentColor" />
                <circle cx="270.5" cy="425.5" r="29.5" fill="currentColor" />
                <circle cx="369.5" cy="425.5" r="29.5" fill="currentColor" />
                <circle cx="468.5" cy="425.5" r="29.5" fill="currentColor" />
                <circle cx="567.5" cy="425.5" r="29.5" fill="currentColor" />
                <circle cx="666.5" cy="425.5" r="29.5" fill="currentColor" />
                <circle cx="29.5" cy="524.5" r="29.5" fill="currentColor" />
                <circle cx="128.5" cy="524.5" r="29.5" fill="currentColor" />
                <circle cx="227.5" cy="524.5" r="29.5" fill="currentColor" />
                <circle cx="326.5" cy="524.5" r="29.5" fill="currentColor" />
                <circle cx="425.5" cy="524.5" r="29.5" fill="currentColor" />
                <circle cx="524.5" cy="524.5" r="29.5" fill="currentColor" />
                <circle cx="623.5" cy="524.5" r="29.5" fill="currentColor" />
                <circle cx="72.5" cy="623.5" r="29.5" fill="currentColor" />
                <circle cx="171.5" cy="623.5" r="29.5" fill="currentColor" />
                <circle cx="270.5" cy="623.5" r="29.5" fill="currentColor" />
                <circle cx="369.5" cy="623.5" r="29.5" fill="currentColor" />
                <circle cx="468.5" cy="623.5" r="29.5" fill="currentColor" />
                <circle cx="567.5" cy="623.5" r="29.5" fill="currentColor" />
                <circle cx="666.5" cy="623.5" r="29.5" fill="currentColor" />
              </svg>
            </div>
            {/* End SVG Element */}
          </div>
        </div>
        {/* End Col */}

        {/* Columna de texto */}
        <div className="relative flex flex-col justify-center gap-6 md:block md:flex-none md:gap-0">
          <div className=" relative pt-4 md:pt-0">
            <div className="flex flex-col gap-6 relative z-10">
              {/* Título: agrandado solo en móvil (text-4xl), mantiene sm:text-4xl en adelante */}
              <h2 className="hidden md:block mb-4 text-5xl font-bold tracking-tight text-primary sm:mb-5 sm:text-6xl lg:text-5xl xl:text-6xl">
                Acerca de mi
              </h2>

              
            <footer className="flex flex-col md:hidden gap-7 md:mt-8">
                <div className="flex items-center">
                <div className="shrink-0 md:hidden">
                    <Avatar className=" size-30 sm:size-28">
                    <AvatarImage
                        src="/About_Me.jpg"
                        alt="Ismael's Avatar"
                        className="object-cover object-[50%_95%]"
                    />
                    <AvatarFallback className="text-2xl sm:text-3xl">IG</AvatarFallback>
                    </Avatar>
                </div>
                <div className="flex-row ms-4 sm:ms-5 md:ms-0">
                    <div className="text-primary text-2xl font-bold sm:text-3xl xl:text-2xl">
                    Ismael Guerrero
                    </div>
                    <div className="font-bold text-md text-muted-foreground">
                    Desarrollador de Software
                    </div>                
                </div>
                </div>
            </footer>

              {/* Párrafo principal: agrandado solo en móvil (text-lg), mantiene sm:text-lg en adelante */}
              <p className="text-lg leading-relaxed text-foreground/90 sm:text-lg lg:text-xl">
                Soy un ingeniero de software full-stack con sólida trayectoria en TypeScript, Node.js y React. Especializado en la construcción de aplicaciones escalables para entornos de producción y en la gestión de bases de datos relacionales utilizando Prisma, TypeORM y PostgreSQL. Comprometido con la excelencia técnica, manteniendo un fuerte enfoque en la entrega de código limpio, probado y mantenible.
              </p>

              {/* <TechPeriodicTable /> */}
                                        <div className="w-full md:col-span-2">
                {/* <div className="flex flex-wrap gap-2">
                    {TECHS.map((tech) => (
                    <Badge key={tech.atomicNumber} variant="primary">
                        {tech.name}
                    </Badge>
                    ))}
                </div> */}
            </div>
            </div>
          </div>
          {/* </footer>  */}
        </div>

      </div>
      {/* End Grid */}
    </section>
  );
}