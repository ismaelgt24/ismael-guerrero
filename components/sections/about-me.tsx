import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';

export default function AboutMe() {
  return (
    <section className="container mx-auto flex min-h-dvh flex-col overflow-x-clip px-4 py-8 sm:px-6 sm:py-12 md:py-16 lg:py-20 2xl:max-w-[1400px]">
      {/* Grid / Contenedor de alto completo */}
      <div className="flex flex-1 flex-col md:grid md:flex-none md:my-auto md:grid-cols-2 md:items-center md:gap-10 lg:gap-16">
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
        <div className="relative flex flex-1 flex-col justify-between gap-8 md:block md:flex-none md:gap-0">
          <div className="relative my-auto pt-4 md:my-0 md:pt-0">
            <svg
              className="pointer-events-none absolute start-0 top-0 size-16 -translate-x-3 -translate-y-1 text-muted-foreground/15 sm:size-20 md:size-24 md:-translate-x-8 md:-translate-y-4"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M7.39762 10.3C7.39762 11.0733 7.14888 11.7 6.6514 12.18C6.15392 12.6333 5.52552 12.86 4.76621 12.86C3.84979 12.86 3.09047 12.5533 2.48825 11.94C1.91222 11.3266 1.62421 10.4467 1.62421 9.29999C1.62421 8.07332 1.96459 6.87332 2.64535 5.69999C3.35231 4.49999 4.33418 3.55332 5.59098 2.85999L6.4943 4.25999C5.81354 4.73999 5.26369 5.27332 4.84476 5.85999C4.45201 6.44666 4.19017 7.12666 4.05926 7.89999C4.29491 7.79332 4.56983 7.73999 4.88403 7.73999C5.61716 7.73999 6.21938 7.97999 6.69067 8.45999C7.16197 8.93999 7.39762 9.55333 7.39762 10.3Z"
                fill="currentColor"
              />
            </svg>

            <div className="relative z-10">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-primary sm:mb-5 sm:text-4xl lg:text-5xl xl:text-6xl">
                Acerca de mi
              </h2>

              <p className="text-base leading-relaxed text-foreground/90 sm:text-lg lg:text-xl">
                Soy un ingeniero de software full-stack con sólida trayectoria en TypeScript, Node.js y React. Especializado en la construcción de aplicaciones escalables para entornos de producción y en la gestión de bases de datos relacionales utilizando Prisma, TypeORM y PostgreSQL. Comprometido con la excelencia técnica, manteniendo un fuerte enfoque en la entrega de código limpio, probado y mantenible.
              </p>
            </div>
          </div>

          <footer className="pt-2 md:mt-8 md:pt-0">
            <div className="flex items-center">
              <div className="shrink-0 md:hidden">
                <Avatar className="size-16 sm:size-20">
                  <AvatarImage
                    src="/About_Me.jpg"
                    alt="Ismael's Avatar"
                    className="object-cover object-bottom"
                  />
                  <AvatarFallback>IG</AvatarFallback>
                </Avatar>
              </div>
              <div className="ms-3.5 sm:ms-4 md:ms-0">
                <div className="text-base font-semibold sm:text-lg lg:text-xl xl:text-2xl">
                  Ismael Guerrero
                </div>
                <div className="text-sm text-muted-foreground sm:text-base lg:text-lg">
                  Desarrollador de Software
                </div>
              </div>
            </div>
          </footer>
        </div>
        {/* End Col */}
      </div>
      {/* End Grid */}
    </section>
  );
}