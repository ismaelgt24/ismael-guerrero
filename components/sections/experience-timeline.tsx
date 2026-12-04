import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

const events: {
  year: string
  title: string
  copy: string
  tag: string
}[] = [
  {
    year: "Oct 2025 - Jun 2026",
    title: "Ingeniero en Software",
    copy: "Diseño de la arquitectura y despliegue de un MVP listo para producción para una plataforma de agendamiento con TypeScript y stack web moderno, gestionando entregas end-to-end bajo marcos ágiles y pruebas de UI.",
    tag: "Inky",
  },
  {
    year: "May 2024 - May 2026",
    title: "Auxiliar Docente",
    copy: "Mentoría a estudiantes en principios fundamentales de ingeniería de software y modelado UML, además del diseño y evaluación de pruebas técnicas sobre arquitectura de sistemas y desarrollo web.",
    tag: "Universidad Central de Venezuela",
  },
  {
    year: "Nov 2023 - Mar 2025",
    title: "Desarrollador FrontEnd",
    copy: "Desarrollo de la arquitectura frontend para una plataforma administrativa de condominios bajo Scrum con React, Vue y Tailwind CSS, integrando microservicios y optimizando flujos con prototipos y pruebas de usabilidad.",
    tag: "Núcleo ENII",
  },
  {
    year: "Mar 2023 - Nov 2023",
    title: "Desarrollador Moodle",
    copy: "Gestión de infraestructura, despliegue de servidores y configuración de bases de datos para una plataforma e-learning a gran escala, incluyendo plugins personalizados, módulos interactivos y pruebas técnicas de usabilidad.",
    tag: "Olimpiada Juvenil de Ciencias",
  },
]

export default function ExperienceTimeline() {
  return (
    <section 
    id="Experience" 
    className="container mx-auto flex flex-col overflow-x-clip px-4 py-8 sm:px-6 sm:py-12 md:min-h-dvh md:py-16 lg:py-20 2xl:max-w-[1400px]"
    >
          <h2 
          className="text-primary md:text-sm font-semibold tracking-wider uppercase lg:text-base mb-6 md:mb-8"
          >
            Mi experiencia
          </h2>
      <div className="mx-auto w-full max-w-3xl lg:max-w-4xl">
        <div className="mb-14 text-center">
          <h2 
          className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight"
          >
            2+ Años de experiencia en desarrollo de software
          </h2>
          <p className="text-md mx-auto mt-3 max-w-lg text-muted-foreground md:text-lg">
            Trabajando en productos junto a equipos multidisciplinarios.
          </p>
        </div>

        <ol className="relative flex flex-col gap-12">
          <span
            className="absolute top-2 bottom-2 left-3 w-px bg-border md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {events.map((event, i) => {
            const right = i % 2 === 1
            return (
              <li
                key={event.year}
                className="relative flex items-start md:grid md:grid-cols-2 md:gap-x-12"
              >
                <span
                  className="absolute top-1.5 left-3 z-10 size-2.5 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2"
                  aria-hidden="true"
                />

                <div
                  className={cn(
                    "pl-10 md:pl-0",
                    right
                      ? "md:col-start-2 md:pl-12 md:text-left"
                      : "md:col-start-1 md:pr-12 md:text-right"
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-wrap items-center gap-2.5",
                      !right && "md:justify-end"
                    )}
                  >
                    <span className="font-mono text-sm font-semibold tabular-nums md:text-base">
                      {event.year}
                    </span>
                    
                  </div>
                  <h3 className="mt-2 font-heading text-base font-semibold md:text-xl lg:text-2xl">
                    {event.title}
                  </h3>
                  <Separator className="my-2" />
                  <Badge variant="secondary">{event.tag}</Badge>
                  <p className="mt-1.5 text-sm/relaxed text-muted-foreground md:text-base/relaxed lg:text-lg/relaxed">
                    {event.copy}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}