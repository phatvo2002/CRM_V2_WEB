# CRM V2 Web Application Development Guidelines

## Project Overview

CRM V2 is a modern Customer Relationship Management web application built with Next.js 15, React 18, TypeScript, and Tailwind CSS.

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **State Management**: Zustand
- **Date Handling**: date-fns

## Development Standards

### File Organization

- All source code in `src/` directory
- Use barrel exports from index files
- Keep components small and focused
- Use TypeScript for type safety

### Component Guidelines

- Use functional components with hooks
- Mark client components with `'use client'`
- Create reusable components in `src/components/`
- Use TypeScript interfaces for props

### Styling Rules

- Use Tailwind CSS utility classes
- Define custom styles in `src/styles/globals.css`
- Follow the defined color scheme (primary: #3B82F6, secondary: #10B981, accent: #F59E0B)
- Use responsive design patterns (mobile-first)

### Naming Conventions

- Components: PascalCase (e.g., `CustomerCard.tsx`)
- Files: Lowercase with hyphen (e.g., `customer-service.ts`)
- Types: PascalCase interfaces (e.g., `Customer`, `ApiResponse<T>`)
- Constants: UPPER_SNAKE_CASE

### Code Quality

- Run ESLint: `npm run lint`
- Check types: `npm run type-check`
- Format code: `npm run format`
- Fix linting issues before committing

## Folder Structure Standards

```
src/
├── app/          → Next.js routing and layouts
├── components/   → Reusable React components
├── context/      → React Context providers
├── hooks/        → Custom React hooks
├── lib/          → Shared utilities and helpers
├── store/        → Global state (Zustand)
├── styles/       → CSS files
├── types/        → TypeScript type definitions
└── utils/        → Utility functions (api, formatters, validation)
```

## Performance Best Practices

- Use Next.js Image component for images
- Implement code splitting for large features
- Use React.memo for expensive components
- Optimize bundle size

## API Integration

- Use Axios client from `src/utils/api.ts`
- Handle errors with try-catch or .catch()
- Include proper typing for API responses
- Use environment variables for API URLs

## Database/Backend

- Type all API responses using TypeScript interfaces
- Define models in `src/types/index.ts`
- Keep API logic separate from components

## Testing Recommendations

- Consider Jest for unit tests
- Consider React Testing Library for component tests
- Use TypeScript for type coverage

## Commit Message Standards

- `feat: add new feature`
- `fix: resolve bug`
- `refactor: restructure code`
- `style: formatting changes`
- `docs: documentation updates`
- `test: add tests`

## Security Best Practices

- Never commit `.env` files
- Use environment variables for sensitive data
- Validate user input on frontend
- Sanitize data before displaying

## Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
