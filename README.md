# Next.js Boilerplate

Next.js (App Router) + React 19 + TypeScript starter with auth, shadcn/ui, and a typed HTTP client.

## Stack

- Next.js (App Router) · React 19 · TypeScript
- Tailwind CSS v4 · shadcn/ui
- Axios (HTTP client) · SWR (client-side fetching)

## Getting started

```bash
cp .env.local.example .env.local
# fill in NEXT_PUBLIC_API_URL

npm install
npm run dev
```

## Project structure

```
src/
├── app/(auth)/          # login, register
├── app/(dashboard)/     # protected pages
├── components/ui/       # shadcn/ui (auto-managed)
├── components/shared/   # reusable components (PageHeader, …)
├── hooks/               # SWR hooks (use-user, use-users, …)
├── lib/http.ts          # Axios wrapper
├── services/            # API service functions
├── types/index.ts       # shared types barrel
└── proxy.ts             # auth redirect guard (Next.js 16 equivalent of middleware.ts)
```

## Auth flow

- JWT returned by the API is stored in an `httpOnly` cookie named `token`
- `proxy.ts` checks for that cookie and redirects unauthenticated users to `/login`
- Authenticated users hitting `/login` or `/register` are redirected to `/dashboard`
- **Note**: Next.js 16 renamed `middleware.ts` → `proxy.ts` with `export function proxy(...)`

## Adding shadcn components

```bash
npx shadcn@latest add <component>
```
