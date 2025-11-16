# Agent Guidelines for deep-agents-ui

## Commands

- **Dev**: `yarn dev` (Next.js with Turbopack)
- **Build**: `yarn build`
- **Lint**: `yarn lint` / `yarn lint:fix`
- **Format**: `yarn format` / `yarn format:check`
- **Test**: No tests configured yet

## Code Style

- **Framework**: Next.js 15 + React 19 + TypeScript
- **Client Components**: Use `"use client"` directive
- **Imports**: Group by React, UI components, icons, local components, types, external libs
- **Path Aliases**: Use `@/` for `src/` imports
- **Naming**: PascalCase (components/interfaces), camelCase (functions/variables/properties)
- **Types**: Strict mode enabled, explicit `any` allowed, optional props with `?`
- **Styling**: Tailwind CSS with `cn()` utility (clsx + tailwind-merge)
- **Formatting**: Prettier with singleAttributePerLine, tailwindcss plugin
- **Linting**: TypeScript ESLint recommended, unused vars error (\_ prefixed ignored)
- **Error Handling**: Early returns, type guards, defensive programming
