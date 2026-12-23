# Logging

The project uses Consola instead of direct `console` calls so logs have consistent tags and levels across the client and server.

## Client

The browser logger is defined in `apps/client/src/lib/logger.ts` and is configured for browser environments. Import the shared `logger` instance and use its level methods:

- `logger.info()` for expected informational events
- `logger.warn()` for recoverable issues
- `logger.error()` for failures that need investigation
- `logger.success()` for successful completion events

Keep sensitive user data, credentials, and full request payloads out of logs.

## Server

The server logger is defined in `apps/server/src/common/logger.ts`. It uses the `portfolio-server` tag and is shared by bootstrap and database modules.

## Conventions

- Never call `console.log`, `console.warn`, or `console.error` in application code.
- Use a stable message describing the operation, then pass the error object as the second argument.
- Log only actionable context.
- Prefer the existing logger instance over creating a new logger per file.
