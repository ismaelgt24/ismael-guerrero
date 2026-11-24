import { Button } from '@/components/ui/button';
import { TypewriterText } from '@/components/ui/typewriter-text';
import { WordRotate } from '@/components/ui/word-rotate';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';

const roleWords = [
  'Desarrollador Web',
  'Full-Stack Developer',
  'Frontend Engineer',
  'Desarrollador de Software',
];

const productionPhrases = [
  'llegan a producción',
  'escalan sin fricción',
  'resuelven problemas reales',
  'se vuelven productos',
  'hacen crecer negocios',
  'nunca se quedan a medias'
];

export default function Home() {
  return (
    <div id="Home" className="relative overflow-hidden min-h-screen sm: mt-10 md:mt-1" >
      {/* Background gradient accent */}
      <div className="bg-primary/10 absolute -top-32 -left-32 h-96 w-96 rounded-full blur-3xl" />
      <div className="bg-primary/5 absolute -right-32 -bottom-32 h-96 w-96 rounded-full blur-3xl" />

      <div className="relative container mx-auto grid grid-cols-1 items-center gap-8 px-4 py-16 md:grid-cols-5 md:gap-12 md:py-20 lg:py-24 xl:gap-16 2xl:max-w-[1400px]">
        {/* Text column - takes 3/5 on desktop, full on mobile */}
        <div className="flex flex-col justify-center md:col-span-3 md:pr-6 xl:pr-12">
          <div className="space-y-6 md:space-y-8">
            {/* Label with dots */}
            <div className="flex items-center space-x-3">
              <span className="bg-primary h-1.5 w-1.5 rounded-full"></span>
              <h2 className="text-primary text-sm font-semibold tracking-wider uppercase">
                <WordRotate words={roleWords} />
              </h2>
            </div>

            {/* Main heading with multi-line approach */}
            <h1 className="scroll-m-20 mb-2 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              <span className="block scroll-m-20 text-xl font-bold tracking-tight md:text-3xl lg:text-4xl mt-2">Soy</span>
                <span>
                  <span className="text-primary">Ismael Guerrero</span>
                  {/* <span>.</span> */}
              </span>
            </h1>

          <h2 className="scroll-m-20 text-lg font-bold tracking-tight md:text-2xl lg:text-3xl mt-2">
            <span className="grid">
              {productionPhrases.map((phrase) => (
                <span
                  key={phrase}
                  aria-hidden
                  className="invisible col-start-1 row-start-1"
                >
                  <span className="mt-1">Creo aplicaciones que {phrase}</span>
                  <span className="ml-1 inline-block h-[0.85em] w-[2px] translate-y-[0.1em]" />
                </span>
              ))}
              <span className="col-start-1 row-start-1">
                <span className="mt-1">Creo aplicaciones que </span>
                <TypewriterText
                  phrases={productionPhrases}
                  className="text-primary"
                />
              </span>
            </span>
          </h2>

            {/* Description text */}
            <p className="text-muted-foreground max-w-xl text-lg">
              Me dedico al desarrollo web porque disfruto aterrizar ideas y resolver problemas reales con código. Construyo aplicaciones pensadas para durar: rápidas, agradables de usar y listas para crecer cuando el proyecto lo pida.
            </p>

            {/* Featured clients section */}
            {/* <div className="pt-2">
              <p className="text-muted-foreground mb-3 text-sm font-medium">
                TRUSTED BY
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <div className="text-muted-foreground/70 hover:text-foreground font-semibold transition-colors">
                  STUDIO
                </div>
                <div className="text-muted-foreground/70 hover:text-foreground font-semibold transition-colors">
                  ARTLAB
                </div>
                <div className="text-muted-foreground/70 hover:text-foreground font-semibold transition-colors">
                  DESIGNCO
                </div>
                <div className="text-muted-foreground/70 hover:text-foreground font-semibold transition-colors">
                  VISUALS+
                </div>
              </div>
            </div> */}

            {/* Call to action buttons */}
            <div className="flex gap-4 sm:flex-row">
              <Button size="lg" className="group p-5 text-md rounded-4xl">
                ¡Hablemos!
                {/* <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /> */}
              </Button>

              <Button variant="ghost" size="lg" className="group p-5 text-md rounded-4xl">
                Ver mi CV
                <Download className="ml-2 h-4 w-4 opacity-70 transition-opacity group-hover:opacity-100" />
              </Button>
            </div>
          </div>
        </div>

        {/* Image column - takes 2/5 on desktop, full on mobile */}
        <div className="relative flex aspect-[4/5] w-full items-center md:col-span-2 md:aspect-auto md:h-[600px]">
          {/* Decorative element */}
          <div className="border-primary/20 bg-background/50 absolute -top-6 -right-6 h-20 w-20 rounded-md border backdrop-blur-sm"></div>

          {/* Main image with frame */}
          <div className="border-muted/30 bg-muted/10 relative z-10 h-full w-full overflow-hidden rounded-2xl border shadow-xl">
            <img
              // src="https://images.pixieset.com/820334621/03e29e4716510659f2e6492e028fcf62-large.jpg"
              src="/Home_Pic.png"
              alt="Designer's workspace with contemporary design elements"
              className="h-full w-full object-cover object-[20%_25%]"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
          </div>

          {/* Decorative element */}
          <div className="border-primary/10 bg-background/50 absolute -bottom-6 -left-6 h-24 w-24 rounded-full border backdrop-blur-sm"></div>
        </div>
      </div>
    </div>
  );
}
