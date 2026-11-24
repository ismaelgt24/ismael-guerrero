import { GithubIcon } from "@/components/icons/github-icon";
import { LinkedinIcon } from "@/components/icons/linkedin";
// import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const navLinks = [
	{ href: "#", label: "Features" },
	{ href: "#", label: "Blog" },
	{ href: "#", label: "About" },
	{ href: "#", label: "Contact" },
	{ href: "#", label: "Licence" },
	{ href: "#", label: "Privacy" },
];

const socialLinks = [
	{
		href: "#",
		label: "LinkedIn",
		icon: <LinkedinIcon />,
	},
	{
		href: "#",
		label: "Github",
		icon: <GithubIcon />,
	},
];

export function Footer() {
return (
    <footer className="bg-background w-full border-t border-t-foreground/10 dark:border-t-foreground/20">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-10 md:h-24 md:flex-row md:px-6 md:py-0 2xl:max-w-[1400px]">
        <div className="flex flex-col items-start px-8 md:px-0">
            <a href="#" className="[&_svg]:text-primary flex mt-4 h-9 items-center text-2xl/none font-bold tracking-tight min-w-0 leading-none whitespace-nowrap">
                <ChevronLeft  className="size-7 m-0" />
                Ismael Guerrero
                <ChevronRight  className="size-7 m-0" />
            </a>
            <p className="text-muted-foreground text-center text-sm leading-loose md:text-left">
            Desarrollador Web Full Stack.
            </p>
        </div>
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-6">
          {/* <nav className="flex gap-4 md:gap-6">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              Contact
            </a>
          </nav> */}
          <p className="text-muted-foreground text-center text-sm md:text-left">
            &copy; {new Date().getFullYear()}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
