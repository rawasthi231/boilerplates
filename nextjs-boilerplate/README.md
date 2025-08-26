# Next.js Boilerplate

A production-ready, fully type-safe Next.js (v15) boilerplate using the App Router, TypeScript, Tailwind CSS, i18n, SEO, centralized API utility, and best practices.

## Features
- App Router with `page.tsx` in route directories (kebab-case folders, PascalCase components)
- TypeScript everywhere, strict mode
- Tailwind CSS with light/dark theming and persistent preference
- i18n with next-i18next (English default, all user text via i18n)
- SEO best practices: next-seo, meta/canonical/OG tags
- Centralized, type-safe API utility (no fetch/axios in pages)
- Jest + @testing-library/react for testing
- React Hook Form + Yup for forms
- Example state management (Context API)
- ESLint, Prettier, strict code quality
- Environment variables, security best practices
- Modular, SOLID, DRY, KISS, constants for config

## Getting Started

```bash
npm install
npm run dev
```

## Folder Structure
- `src/app/` - App Router pages/layouts
- `src/components/` - UI components
- `src/context/` - Context providers (theme, i18n, etc.)
- `src/lib/` - Utilities (API, etc.)
- `src/constants/` - Config/constants
- `src/types/` - TypeScript types
- `src/utils/` - Utility functions
- `public/` - Static assets

## Theming & i18n Demo
- Switch light/dark mode and language on the home page

## Testing
```bash
npm run test
```

## Linting & Formatting
```bash
npm run lint
```

## Security & Best Practices
- All secrets in environment variables
- No logic in JSX, all data fetching via server components/actions
- Centralized error handling

---
MIT License
