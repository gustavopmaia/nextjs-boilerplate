<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Stack

- **Next.js** (App Router) — Server Components by default; add `"use client"` only when needed
- **React 19** — use Server Actions, `useTransition`, `useOptimistic`, `use()` where appropriate
- **TypeScript** — strict mode
- **Tailwind CSS v4**
- **shadcn/ui** — components live in `src/components/ui/` (auto-managed, do not edit directly)
- **Axios** — HTTP client via `src/lib/http.ts` wrapper
- **SWR** — client-side data fetching via custom hooks in `src/hooks/`

## Project layout

```
src/
├── app/
│   ├── (auth)/          # login, register — no auth required
│   ├── (dashboard)/     # protected routes
│   └── api/             # Route Handlers
├── components/
│   ├── ui/              # shadcn/ui (auto-managed)
│   └── shared/          # reusable app components (e.g. PageHeader)
├── hooks/               # SWR-based custom hooks
│   └── use-user.ts      # current user via usersService.getMe()
├── lib/
│   ├── http.ts          # Axios wrapper
│   └── utils.ts         # cn() utility
├── services/
│   ├── auth.service.ts  # login, register, logout
│   └── users.service.ts # getMe, updateMe, list, get, update, delete
├── types/
│   ├── index.ts         # barrel — import types from here
│   ├── auth.ts          # User, LoginPayload, RegisterPayload, AuthResponse
│   └── api.ts           # ApiError, PaginatedResponse
└── proxy.ts             # JWT cookie auth guard (Next.js 16 renamed middleware.ts → proxy.ts)
```

## Conventions

- All API calls go through `src/lib/http.ts` → `src/services/*.service.ts` → hooks or Server Actions
- Import shared types from `@/types` (the barrel), not from `@/types/auth` or `@/types/api` directly
- Throw `HttpError` (exported from `lib/http.ts`) for HTTP failures; catch it at the call site
- Client fetching: use `useSWR` via hooks in `src/hooks/`; canonical hook for the current user is `useUser` from `hooks/use-user.ts`
- Auth: JWT stored in `httpOnly` cookie named `token`; `proxy.ts` protects `/dashboard` and redirects unauthenticated requests to `/login`
- **Next.js 16 note**: the route auth guard is `src/proxy.ts` with `export function proxy(...)` — NOT `middleware.ts`. This is a breaking change in Next.js 16.
- Add shadcn components with `npx shadcn@latest add <component>` — never edit `ui/` files manually

## Commands

```bash
npm run dev      # start dev server
npm run build    # production build
npm run lint     # ESLint
npx prettier --write .  # format
```
