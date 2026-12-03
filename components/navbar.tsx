'use client';

import { useState, type MouseEvent } from 'react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { Menu, Code , CodeXml, ChevronLeft, ChevronRight  } from 'lucide-react';

import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

function scrollWhenUnlocked(callback: () => void) {
  const startedAt = performance.now();
  const attempt = () => {
    const locked =
      document.body.hasAttribute('data-scroll-locked') ||
      document.body.style.overflow === 'hidden' ||
      document.documentElement.style.overflow === 'hidden';
    if (!locked) {
      callback();
      return;
    }
    if (performance.now() - startedAt < 1200) {
      requestAnimationFrame(attempt);
    }
  };
  requestAnimationFrame(attempt);
}

const navItems = [
  {
    title: 'Inicio',
    href: '#Home',
  },
  {
    title: 'Acerca de mí',
    href: '#AboutMe',
  },
  {
    title: 'Habilidades',
    href: '#Skills',
  },
  {
    title: 'Experiencia',
    href: '#Experience',
  },
  {
    title: 'Proyectos',
    href: '#Projects',
  },
  {
    title: 'Contacto',
    href: '#Contact',
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const handleMobileNav =
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setOpen(false);

      if (href === '#') {
        scrollWhenUnlocked(() =>
          window.scrollTo({ top: 0, behavior: scrollBehavior() })
        );
        return;
      }

      const target = document.getElementById(href.slice(1));
      if (!target) return;
      scrollWhenUnlocked(() =>
        target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
      );
    };

  return (
    <div className="fixed top-0 z-50 w-full bg-background/55 backdrop-blur-md">
      <nav className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-12 px-6 sm:px-4 ">
        <a href="#" className="[&_svg]:text-primary inline-flex h-9 min-w-0 items-center gap-0 leading-none font-bold tracking-tight whitespace-nowrap sm:gap-0 text-xl md:text-2xl lg:flex-1">
          <ChevronLeft  className="size-7 m-0" />
          Ismael Guerrero
          <ChevronRight  className="size-7 m-0" />
        </a>
        <div className="hidden gap-3 lg:inline-flex">
          {navItems.map((item) => (
            <Button key={item.title} asChild variant={'ghost'} className="rounded-4xl">
              <a href={item.href}>{item.title}</a>
            </Button>
          ))}
        </div>
        <div className="hidden justify-end lg:flex lg:flex-1">
          <ThemeToggle />
        </div>
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="neutral" size="icon" aria-label="Open Menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[90%] max-w-sm flex-col px-6 py-6">
              <SheetDescription className="sr-only">Navigation menu</SheetDescription>
              <SheetTitle>
                <a href="#" onClick={handleMobileNav('#')} className="[&_svg]:text-primary inline-flex mt-4 h-9 items-center gap-2 text-2xl/none font-bold tracking-tight min-w-0 leading-none whitespace-nowrap">
                  <ChevronLeft  className="size-7 m-0" />
                  Ismael Guerrero
                  <ChevronRight  className="size-7 m-0" />
                </a>
              </SheetTitle>
              <nav className="-mx-4 my-3 flex flex-1 flex-col gap-2">
                {navItems.map((item) => (
                  <Button key={item.title} asChild className="justify-start text-base" variant={'ghost'}>
                    <a href={item.href} onClick={handleMobileNav(item.href)}>{item.title}</a>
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
