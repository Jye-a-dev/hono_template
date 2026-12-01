# AGENTS.md — Hono TypeScript ESM Architecture Rules

## Core Stack & Module System

- Runtime: Node.js 22+ with native ESM (`"type": "module"` in `package.json`).
- Framework: Hono + `@hono/zod-openapi` (`OpenAPIHono`) + `@hono/node-server`.
- Validation & Docs: `@hono/zod-openapi` (`z`) for runtime validation and OpenAPI 3.1 specs.
- NEVER use CommonJS legacy (`require`, `module.exports`, `__dirname`, `__filename`). Use ESM `import`/`export` and `import.meta.url` when needed.
- Always use `@/*` path aliases configured in `tsconfig.json` for internal cross-folder imports.

## Architecture: Thin Controllers/Routes + Feature-Based Hybrid

- `src/index.ts`: Server bootstrap only (`serve`, graceful `SIGINT`/`SIGTERM` shutdown). No routes or business logic.
- `src/app.ts`: App composition (`OpenAPIHono`, global middlewares, Swagger `/docs` & `/docs-json`, error handlers, module mounting).
- `src/config/env.ts`: Fail-fast Zod validation of environment variables loaded via `dotenv/config`.
- `src/common/`: Cross-cutting concerns (`errors/`, `middlewares/`, `responses/`, `swagger/`).
- `src/utils/`: Shared utilities such as the Pino logger (`@/utils/logger`).
- `src/modules/<feature>/`: Feature-isolated folders containing:
  - `*.schema.ts`: Zod OpenAPI schemas, DTOs, and `createRoute` route definitions.
  - `*.service.ts`: Pure business logic and data operations. Throw `AppError` subclasses for domain errors.
  - `*.controller.ts`: Thin route handlers calling services and returning unified responses (`ok`, `created`).
  - `*.routes.ts`: `OpenAPIHono` sub-router wiring `createRoute` definitions to controller handlers.
  - `*.types.ts`: Feature-specific TypeScript types inferred from schemas or domain models.

## Mandatory Conventions

- Every HTTP endpoint MUST be defined with `createRoute` and registered on an `OpenAPIHono` instance with explicit request/response Zod OpenAPI schemas.
- Always return responses via helpers in `@/common/responses` (`{ success, data, message, timestamp }`).
- Throw `AppError` (from `@/common/errors`) instead of manually constructing error JSON in controllers or services.
- Configure `secureHeaders` carefully so Swagger UI (`/docs`) inline scripts/assets render without CSP breakage.
- Use Pino logger (`@/utils/logger`) for all operational logs; avoid `console.log`.
- Validate all edits before finishing: `npm run type-check`, `npm run lint`, and `npm run build` (on Windows PowerShell, use `npm.cmd` / `npx.cmd`).
- Follow Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`) enforced by Husky + Commitlint.
- Never hardcode secrets or change `.env.example` defaults (`PORT=3000`); keep docs and OpenAPI schemas in sync with code.
