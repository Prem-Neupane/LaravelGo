---
name: playwright
description: Use when creating, debugging, or reviewing Playwright end-to-end browser tests, playwright.config.ts, browser automation, screenshots, traces, or web UI regression coverage in this LaravelGo repository.
---

# Playwright

Use Playwright Test with TypeScript for browser-level coverage of LaravelGo's Inertia and React UI. Test user-visible behavior through real browser navigation and interaction; keep domain and persistence assertions in Go feature tests.

## Repository conventions

- Put browser tests under `tests/e2e/` unless the repository establishes a more specific location.
- Keep selectors user-facing and resilient: roles, labels, visible text, and test IDs only when needed.
- Cover unauthenticated redirects, authenticated page access, validation feedback, authorization-aware UI, and successful navigation.
- Do not treat hidden UI actions as authorization. Protected routes must remain server-authorized.
- Keep credentials and tokens out of tests, fixtures, traces, screenshots, and notes.
- Prefer deterministic test data and isolated accounts; do not depend on production data.

## Configuration

Use `playwright.config.ts` at repository root when adding Playwright tests. Configure `baseURL`, browser projects, retries in CI, failure screenshots, and `trace: 'on-first-retry'`. Use `webServer` only when its command starts a complete application server suitable for browser tests; otherwise require the developer to start the LaravelGo stack separately.

Example shape:

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    reporter: 'html',
    use: {
        baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:8000',
        screenshot: 'only-on-failure',
        trace: 'on-first-retry',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

Adapt configuration to existing package scripts and runtime ports. Do not invent a server command that does not exist.

## Test workflow

1. Inspect routes, page components, auth flow, and existing test data before writing a test.
2. Start the complete application stack or use an explicitly configured `webServer`.
3. Use `test`, `expect`, and locator assertions from `@playwright/test`.
4. Run focused tests first, then the complete E2E suite.
5. Inspect traces, screenshots, and HTML reports for failures; never commit generated artifacts.
6. Run repository checks after changes: `npm run check`, `npm run types:check`, and `npm run build`.

## Failure diagnosis

- Redirect or `401/403`: inspect auth/session setup and backend route authorization before changing selectors.
- Missing page or asset: verify Go server, Vite build/dev server, Inertia route name, and `baseURL`.
- Flaky timing: wait on locator state or a user-visible response; do not add arbitrary sleeps.
- Cross-browser issue: reproduce with the named project and preserve the smallest failing test.

## MCP

When browser inspection or interactive automation is needed, use the configured Playwright MCP server. MCP interaction does not replace committed Playwright tests.
