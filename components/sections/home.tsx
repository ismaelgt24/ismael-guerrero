import { Button } from '@/components/ui/button';
import { TypewriterText } from '@/components/ui/typewriter-text';
import { WordRotate } from '@/components/ui/word-rotate';
import { Download } from 'lucide-react';

const roleWords = [
  'Desarrollador Web',
  'Full-Stack Developer',
  'Frontend Engineer',
  'Backend Engineer',
  'Desarrollador de Software',
];

const productionPhrases = [
  'llegan a producción',
  'escalan sin fricción',
  'resuelven problemas',
  'se vuelven productos',
  'hacen crecer negocios',
  'nunca se quedan a medias',
];

export default function Home() {
  return (
    <section
      id="Home"
      className="relative flex min-h-screen items-center overflow-hidden md:pt-24 sm:mt-10 md:mt-1 lg:pt-0"
    >
      {/* Background gradient accent */}
      <div className="bg-primary/10 pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full blur-3xl sm:h-96 sm:w-96" />
      <div className="bg-primary/5 pointer-events-none absolute -right-32 -bottom-32 h-80 w-80 rounded-full blur-3xl sm:h-96 sm:w-96" />

      <div className="relative container mx-auto grid grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12 md:gap-8 md:py-16 lg:gap-12 lg:py-20 xl:gap-16 2xl:max-w-[1400px]">
        {/* Columna de texto: full en móvil, 7/12 desde tablet (md) */}
        <div className="flex flex-col justify-center md:col-span-7 md:pr-2 lg:pr-6 xl:pr-10">
          <div className="space-y-5 sm:space-y-6 lg:space-y-7">
            {/* Label */}
            <div className="flex items-center gap-3">
              <span className="bg-primary h-2 w-2 shrink-0 rounded-full" />
              <h2 className="text-primary text-sm font-semibold tracking-wider uppercase lg:text-base">
                <WordRotate words={roleWords} />
              </h2>
            </div>

            {/* Heading principal */}
            <h1 className="scroll-m-20 text-4xl font-bold tracking-tight sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl">
              <span className="mb-1 block text-xl font-bold tracking-tight sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl">
                Soy
              </span>
              <span className="text-primary">Ismael Guerrero</span>
            </h1>

            {/* Subtítulo animado */}
            <h2 className="scroll-m-20 text-lg font-bold tracking-tight sm:text-xl md:text-lg lg:text-xl xl:text-2xl">
              <span className="grid">
                {productionPhrases.map((phrase) => (
                  <span
                    key={phrase}
                    aria-hidden
                    className="invisible col-start-1 row-start-1"
                  >
                    <span>Creo aplicaciones que {phrase}</span>
                  </span>
                ))}
                <span className="col-start-1 row-start-1">
                  <span>Creo aplicaciones que </span>
                  <TypewriterText
                    phrases={productionPhrases}
                    className="text-primary"
                  />
                </span>
              </span>
            </h2>

            {/* Descripción */}
            <p className="text-muted-foreground max-w-xl text-base leading-relaxed md:text-sm lg:text-base xl:text-lg">
              Me dedico al desarrollo web porque disfruto aterrizar ideas y
              resolver problemas reales con código. Construyo aplicaciones
              pensadas para durar: rápidas, agradables de usar y listas para
              crecer cuando el proyecto lo pida.
            </p>

            {/* Botones */}
            <div className="flex w-full justify-normal items-stretch gap-3 pt-1 sm:flex-row sm:items-center md:gap-3 lg:gap-4">
              <Button
                asChild
                size="lg"
                className="text-white rounded-4xl px-5 py-5 text-sm lg:px-6 lg:text-base"
              >
                <a
                  href="#Contact"
                  className="inline-flex items-center justify-center"
                >
                ¡Hablemos!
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

        {/* Columna de imagen: full centrada en móvil, 5/12 a la derecha desde tablet (md) */}
        <div className="hidden md:block md:relative mx-auto w-full max-w-sm sm:max-w-md md:col-span-5 md:max-w-none">
          {/* Adorno superior derecho */}
          <div className="border-primary/20 bg-background/50 pointer-events-none absolute -top-4 -right-4 h-14 w-14 rounded-md border backdrop-blur-sm lg:-top-6 lg:-right-6 lg:h-20 lg:w-20" />

          {/* Marco proporcional en todos los tamaños (sin altura fija que deforme en iPad) */}
          <div className="border-muted/30 bg-muted/10 relative z-10 aspect-[4/5] w-full overflow-hidden rounded-4xl border shadow-xl">
            <img
              src="/avatar/dark_avatar.png"
              alt="Foto de Ismael Guerrero"
              className="hidden dark:block  h-full w-full object-cover object-[20%_25%]"
            />
            <img
              src="/avatar/light_avatar.png"
              alt="Foto de Ismael Guerrero"
              className="block dark:hidden h-full w-full object-cover object-[20%_25%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          {/* Adorno inferior izquierdo */}
          <div className="border-primary/10 bg-background/50 pointer-events-none absolute -bottom-4 -left-4 h-16 w-16 rounded-full border backdrop-blur-sm lg:-bottom-6 lg:-left-6 lg:h-24 lg:w-24" />
        </div>
      </div>
    </section>
  );
}