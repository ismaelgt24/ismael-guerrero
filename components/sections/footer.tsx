import { GithubIcon } from "@/components/icons/github-icon";
import { LinkedinIcon } from "@/components/icons/linkedin";
import { ChevronLeft, ChevronRight } from "lucide-react";

const socialLinks = [
	{
		href: "https://www.linkedin.com/in/ismaelgt24",
		label: "LinkedIn",
		icon: LinkedinIcon,
	},
	{
		href: "https://github.com/ismaelgt24",
		label: "GitHub",
		icon: GithubIcon,
	},
];

export function Footer() {
	return (
		<footer className="bg-background overflow-x-clip mx-auto px-4 sm:px-6 w-full border-t border-t-foreground/10 dark:border-t-foreground/20">
            {/* className="container mx-auto flex flex-col overflow-x-clip " */}
			<div className="container flex flex-col md:flex-row overflow-x-clip mx-auto px-4 sm:px-6 w-full justify-between items-center gap-3 md:gap-1.5 px-4 py-8 text-center 2xl:max-w-[1400px]">
				{/* Nombre con el logo, igual que en el Navbar */}
				{/* <a
					href="#"
					className="[&_svg]:text-primary inline-flex items-center text-2xl/none font-bold leading-none tracking-tight whitespace-nowrap"
				>
					<ChevronLeft className="size-7" />
					Ismael Guerrero
					<ChevronRight className="size-7" />
				</a>

				<p className="text-muted-foreground text-sm">Desarrollador de Software</p> */}

				<p className="text-muted-foreground text-xs">
					&copy; {new Date().getFullYear()} Ismael Guerrero. Todos los
					derechos reservados.
				</p>
				{/* Redes sociales */}
				<div className="flex items-center gap-2">
					{socialLinks.map(({ href, label, icon: Icon }) => (
						<a
							key={label}
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={label}
							className="text-muted-foreground hover:text-primary transition-all duration-200 hover:-translate-y-0.5"
						>
							<Icon className="size-6" />
						</a>
					))}
				</div>

			</div>
		</footer>
	);
}
