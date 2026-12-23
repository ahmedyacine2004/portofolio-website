# Portfolio Website

A full-stack portfolio monorepo built with Next.js, NestJS, MongoDB, React, and TypeScript.

## Workspace

- `apps/client` — Next.js frontend
- `apps/server` — NestJS API
- `packages` — shared packages
- `docs` — technical documentation

## Development

Install dependencies from the repository root:

```bash
npm install
```

Start the frontend and backend in separate terminals:

```bash
npm run dev:client
npm run dev:server
```

## Quality checks

```bash
npm run lint:client
npm run lint:server
npm run build:client
npm run build:server
```

Use the shared Consola logger through `apps/client/src/lib/logger.ts` and `apps/server/src/common/logger.ts`. Application code must not call browser or Node console methods directly.

See [docs/README.md](./docs/README.md) for the documentation map.
