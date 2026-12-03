import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Download } from 'lucide-react';

export default function AboutMe() {
  return (
    <section
      id="AboutMe"
      aria-labelledby="about-title"
      className="container mx-auto flex scroll-mt-20 flex-col overflow-x-clip px-4 py-8 sm:px-6 sm:py-12 md:min-h-dvh md:py-16 lg:py-20 2xl:max-w-[1400px]"
    >
      <h2
        id="about-title"
        className="text-primary text-sm font-semibold tracking-wider uppercase lg:text-base mb-6 md:mb-8"
      >
        Acerca de mí
      </h2>

      {/* Grid / Contenedor de alto completo */}
      <div className="flex flex-1 flex-col justify-center gap-6 md:grid md:flex-none md:my-auto md:grid-cols-2 md:items-center md:gap-10 lg:gap-16">
        {/* Columna de imagen (visible desde md) */}
        <div className="hidden md:block">
          <div className="relative isolate mx-auto w-full max-w-md">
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
          <div className="relative pt-4 md:pt-0">
            <div className="relative z-10 flex flex-col gap-6">
              <header className="flex flex-col gap-7">
                <div className="flex items-center">
                  <div className="shrink-0 md:hidden">
                    <Avatar className="size-30 sm:size-28">
                      <AvatarImage
                        src="/About_Me.jpg"
                        alt=""
                        className="object-cover object-[50%_95%]"
                      />
                      <AvatarFallback className="text-2xl sm:text-3xl">IG</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="ms-4 flex-row sm:ms-5 md:ms-0">
                    <h3 className="text-2xl font-bold text-primary sm:text-3xl xl:text-2xl">
                      Ismael Guerrero
                    </h3>
                    <p className="text-md font-bold text-muted-foreground">
                      Desarrollador de Software
                    </p>
                  </div>
                </div>
              </header>

              <p className="text-lg leading-relaxed text-foreground/90 sm:text-lg lg:text-xl">
                Soy un desarrollador de software full-stack con sólida trayectoria en TypeScript, Node.js y React. Especializado en la construcción de aplicaciones escalables para entornos de producción y en la gestión de bases de datos relacionales utilizando Prisma, TypeORM y PostgreSQL. Comprometido con la excelencia técnica, manteniendo un fuerte enfoque en la entrega de código limpio, probado y mantenible.
              </p>

              <div className="flex w-full flex-wrap items-stretch gap-3 pt-1 sm:flex-row sm:items-center lg:gap-4">
                <Button
                  asChild
                  size="lg"
                  className="text-white rounded-4xl px-5 py-5 text-sm lg:px-6 lg:text-base"
                >
                  <a href="#Skills" className="inline-flex items-center justify-center">
                    Ver habilidades
                  </a>
                </Button>

                <Button
                  asChild
                  variant="neutral"
                  size="lg"
                  className="group rounded-4xl px-5 py-5 text-sm lg:px-6 lg:text-base"
                >
                  <a
                    href="/CV_IsmaelGuerrero_ES.pdf"
                    download="IsmaelGuerrero_CV.pdf"
                    className="inline-flex items-center justify-center"
                  >
                    Ver mi CV
                    <Download className="ml-2 h-4 w-4 opacity-70 transition-opacity group-hover:opacity-100" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Grid */}
    </section>
  );
}
