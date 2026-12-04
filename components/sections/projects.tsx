import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AppWindowMac } from 'lucide-react';
import Image from 'next/image';

function projectHost(link: string) {
  try {
    return new URL(link).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

export default function MyProjects() {
  const projects = [
    {
      title: 'Codomi',
      image: '/Codomi.png',
      imageAlt: 'Pantalla de inicio de sesión de Codomi',
      description:
        'Aplicación web para la administración de condominios residenciales en Caracas.',
      client: 'Proyecto personal',
      role: 'Ingeniero en Software & Desarrollador Full Stack',
      technologies: ['React.Js', 'Nest.Js', 'TypeORM', 'PostgreSQL'],
      year: '2026',
      link: 'https://codomi.vercel.app/auth/login',
    },
  ];

  return (
    <section
      id="Projects"
      aria-labelledby="projects-title"
      className="container mx-auto overflow-x-clip px-4 py-10 sm:px-6 sm:py-12 md:py-16 lg:py-24 2xl:max-w-[1400px]"
    >
      <h2
        id="projects-title"
        className="text-primary mb-6 text-sm font-semibold tracking-wider uppercase md:mb-8 lg:text-base"
      >
        Mis Proyectos
      </h2>
      <div className="mb-8 text-center md:mb-12 lg:mb-16">
        <p className="mx-auto max-w-3xl text-lg text-pretty text-foreground/70">
          Aplicaciones que he diseñado y construido de punta a punta.
        </p>
      </div>

      <div className="space-y-10 md:space-y-12">
        {projects.map((project) => {
          const host = projectHost(project.link);

          return (
            <article
              key={project.title}
              className="overflow-hidden rounded-2xl border border-border/40 bg-muted/10 lg:mx-auto lg:w-3/4"
            >
              {/* Window chrome */}
              <div className="flex items-center gap-1.5 border-b border-border/40 bg-foreground/[0.03] px-4 py-2.5">
                <span aria-hidden="true" className="size-2 rounded-full bg-foreground/20" />
                <span aria-hidden="true" className="size-2 rounded-full bg-foreground/20" />
                <span aria-hidden="true" className="size-2 rounded-full bg-foreground/20" />
                {host ? (
                  <span className="ml-2 min-w-0 truncate font-mono text-xs text-foreground/70">
                    {host}
                  </span>
                ) : null}
              </div>

              {/* Project screenshot */}
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1867}
                height={901}
                sizes="(min-width: 1536px) 1014px, (min-width: 1280px) calc(75vw - 2.25rem), (min-width: 1024px) calc(75vw - 2.25rem), (min-width: 768px) calc(100vw - 3rem), calc(100vw - 2rem)"
                className="h-auto w-full"
              />

              {/* Project details */}
              <div className="px-5 pb-5 pt-5 sm:px-6 sm:pb-6 sm:pt-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                    {project.title}
                  </h3>
                  <span className="font-mono text-sm tabular-nums text-foreground/70">
                    {project.year}
                  </span>
                </div>

                <p className="mt-1 md:mt-3 max-w-2xl text-pretty text-base leading-relaxed text-foreground/80">
                  {project.description}
                </p>

                <ul className="mt-1 md:mt-4 flex flex-wrap gap-2" aria-label="Tecnologías">
                  {project.technologies.map((tech) => (
                    <li key={tech}>
                      <Badge variant="quiet">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4 border-t border-border/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <p className="text-sm text-foreground/70">
                  {project.client} <span aria-hidden="true">·</span> {project.role}
                </p>
                <Button
                  asChild
                  size="lg"
                  className="w-full shrink-0 rounded-4xl px-5 text-sm text-white focus-visible:ring-foreground sm:w-auto lg:px-6"
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    Ver proyecto
                    <AppWindowMac aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
