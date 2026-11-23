import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { Menu, Code , CodeXml  } from 'lucide-react';
import { MyLogo } from './my-logo';

import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const navItems = [
  {
    title: 'Inicio',
    href: '#',
  },
  {
    title: 'Acerca de mí',
    href: '#',
  },
  {
    title: 'Experiencia',
    href: '#',
  },
  {
    title: 'Proyectos',
    href: '#',
  },
  {
    title: 'Contacto',
    href: '#',
  },
];

function Navbar() {
  return (
    <div className="fixed top-0 z-50 w-full bg-background/55 backdrop-blur-md">
      <nav className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-12 px-6 sm:px-4 ">
        <a href="#" className="[&_svg]:text-primary inline-flex h-9 min-w-0 items-center gap-1.5 text-base leading-none font-bold tracking-tight whitespace-nowrap sm:gap-2 sm:text-xl md:text-2xl lg:flex-1">
          <Code className="size-7" />
          Ismael Guerrero
          <CodeXml className="size-7" />
        </a>
        <div className="hidden gap-3 lg:inline-flex">
          {navItems.map((item) => (
            <Button key={item.title} asChild variant={'ghost'}>
              <a href={item.href}>{item.title}</a>
            </Button>
          ))}
        </div>
        <div className="hidden justify-end lg:flex lg:flex-1">
          <ThemeToggle />
        </div>
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="neutral" size="icon" aria-label="Open Menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[90%] max-w-sm flex-col px-6 py-6">
              <SheetDescription className="sr-only">Navigation menu</SheetDescription>
              <SheetTitle>
                <a href="#" className="[&_svg]:text-primary inline-flex mt-4 h-9 items-center gap-2 text-2xl/none font-bold tracking-tight min-w-0 leading-none whitespace-nowrap">
                  <Code className="size-7" />
                    Ismael Guerrero
                  <CodeXml className="size-7" />
                </a>
              </SheetTitle>
              <nav className="-mx-4 my-3 flex flex-1 flex-col gap-2">
                {navItems.map((item) => (
                  <Button key={item.title} asChild className="justify-start text-base" variant={'ghost'}>
                    <a href={item.href}>{item.title}</a>
                  </Button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </div>
  );
}

export { Navbar };
