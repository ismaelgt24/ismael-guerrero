import type { ComponentType, CSSProperties } from "react";
import {
  TypescriptOriginal,
  PythonOriginal,
  PostgresqlOriginal,
  DockerOriginal,
  GithubOriginal,
  FigmaOriginal,
  SlackOriginal,
  AmazonwebservicesOriginalWordmark,
  ReactOriginal,
  NextjsOriginal,
  TailwindcssOriginal,
  NodejsOriginal,
  GitOriginal,
  Html5Original,
  Css3Original,
  JavascriptOriginal,
  VuejsOriginal,
  NestjsOriginal,
  ExpressOriginal,
  MongodbOriginal,
  RedisOriginal,
  LinuxOriginal,
  ViteOriginal,
  VitejsOriginal,
  PrismaOriginal,
  OracleOriginal,
  MysqlOriginal,
  SupabaseOriginal,
  PostmanOriginal,
  JestPlain
  

} from "devicons-react";
import { Marquee } from "@/components/shadcn-space/animations/marquee";
import { cn } from "@/lib/utils";

type TechIcon = ComponentType<{ className?: string }>;

type Integration = {
  name: string;
  category: string;
  icon: TechIcon;
  tint: string;
};

const rowOne: Integration[] = [
  { name: "HTML", category: "Lenguaje", icon: Html5Original, tint: "bg-blue-500/10" },
  { name: "CSS", category: "Lenguaje", icon: Css3Original, tint: "bg-blue-500/10" },
  { name: "JavaScript", category: "Lenguaje", icon: JavascriptOriginal, tint: "bg-blue-500/10" },
  { name: "TypeScript", category: "Lenguaje", icon: TypescriptOriginal, tint: "bg-blue-500/10" },
  { name: "Python", category: "Lenguaje", icon: PythonOriginal, tint: "bg-amber-400/10" },
  { name: "React", category: "Frontend", icon: ReactOriginal, tint: "bg-sky-400/10" },
  { name: "Git", category: "Control de versiones", icon: GitOriginal, tint: "bg-muted" },
  { name: "Next.js", category: "Frontend", icon: NextjsOriginal, tint: "bg-muted" },
  { name: "PostgreSQL", category: "Base de datos", icon: PostgresqlOriginal, tint: "bg-blue-500/10" },
  { name: "Oracle", category: "Base de datos", icon: OracleOriginal, tint: "bg-purple-500/10" },
  { name: "MySQL", category: "Base de datos", icon: MysqlOriginal, tint: "bg-purple-500/10" },
  { name: "GitHub", category: "Control de versiones", icon: GithubOriginal, tint: "bg-muted" },
  { name: "Linux", category: "SO", icon: LinuxOriginal, tint: "bg-purple-500/10" },
  { name: "Supabase", category: "Base de datos", icon: SupabaseOriginal, tint: "bg-purple-500/10" },
  { name: "Jest", category: "Testing", icon: JestPlain, tint: "bg-red-500/10" },
];

const rowTwo: Integration[] = [
  { name: "Node.js", category: "Runtime", icon: NodejsOriginal, tint: "bg-emerald-500/10" },
  { name: "Vite", category: "Compilación", icon: VitejsOriginal, tint: "bg-purple-500/10" },
  { name: "Tailwind CSS", category: "Styling", icon: TailwindcssOriginal, tint: "bg-sky-400/10" },
  { name: "Docker", category: "Containers", icon: DockerOriginal, tint: "bg-blue-500/10" },
  { name: "Figma", category: "Design", icon: FigmaOriginal, tint: "bg-orange-400/10" },
  { name: "AWS", category: "Cloud", icon: AmazonwebservicesOriginalWordmark, tint: "bg-amber-400/10" },
  { name: "Vue", category: "Frontend", icon: VuejsOriginal, tint: "bg-emerald-500/10" },
  { name: "PrismaORM", category: "Backend", icon: PrismaOriginal, tint: "bg-rose-500/10" },
  // { name: "TypeORM", category: "Backend", icon: Typo3Original, tint: "bg-rose-500/10" },
  { name: "NestJS", category: "Backend", icon: NestjsOriginal, tint: "bg-rose-500/10" },
  { name: "Express", category: "Backend", icon: ExpressOriginal, tint: "bg-muted" },
  { name: "MongoDB", category: "Base de datos", icon: MongodbOriginal, tint: "bg-emerald-500/10" },
  { name: "Redis", category: "Base de datos", icon: RedisOriginal, tint: "bg-red-500/10" },
  { name: "Postman", category: "Testing", icon: PostmanOriginal, tint: "bg-red-500/10" },
];

function IntegrationTile({ item }: { item: Integration }) {
  const IconComponent = item.icon;

  return (
    <div className="bg-background flex w-52 items-center gap-3 rounded-xl border border-secondary/80 p-3">
      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", item.tint)}>
        <IconComponent className="size-6" />
      </span>
      <span className="flex flex-col">
        <span className="text-foreground text-sm font-medium">{item.name}</span>
        <span className="text-muted-foreground text-xs">{item.category}</span>
      </span>
    </div>
  );
}

export default function Marquee06() {
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="relative flex w-full flex-col overflow-hidden">
        <Marquee pauseOnHover style={{ "--duration": "36s" } as CSSProperties}>
          {rowOne.map((item) => (
            <IntegrationTile key={item.name} item={item} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover style={{ "--duration": "36s" } as CSSProperties}>
          {rowTwo.map((item) => (
            <IntegrationTile key={item.name} item={item} />
          ))}
        </Marquee>
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-linear-to-r" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-linear-to-l" />
      </div>
    </div>
  );
}