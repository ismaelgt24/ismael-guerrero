# Ismael Guerrero — Portfolio

Next.js 16 portfolio built with the App Router, Tailwind CSS v4 and shadcn/ui.

## Development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript
- `npm run format` — format with Prettier

## Adding components

Run the shadcn CLI from the project root:

```bash
npx shadcn@latest add button
```

Components are written to `components/ui` and imported via the `@/` alias:

```tsx
import { Button } from "@/components/ui/button"
```
