# Playwright_LevelingUp_TS

A TypeScript browser-automation suite built with **Playwright Test (`@playwright/test`)**, implementing a **fluent Page Object Model**, **custom Playwright Test fixtures**, **web-first auto-retrying assertions**, and **ESLint (`eslint-plugin-playwright`)**.

## Scenarios Covered

| Spec | Scenario | Project / Mode |
| :--- | :--- | :--- |
| `tests/checkboxes.spec.ts` | Check the first checkbox and verify both are checked | `chromium-headless` |
| `tests/file-upload.spec.ts` | Upload `upload-test.png` and verify confirmation & filename | `chromium-headless` |
| `tests/jquery-ui-droppable.spec.ts` | Drag item to drop target and verify `"Dropped!"` | `chromium-headless` |
| `tests/w3schools-html-table.spec.ts` | Look up `"Ernst Handel"` country (`"Austria"`) in HTML table | `chromium-headless` |
| `tests/duckduckgo.spec.ts` | Verify DuckDuckGo title, logo, and search results | `chromium-headless`, `chromium-headed` (`@headed`), `firefox` (`@firefox`) |
| `tests/config.spec.ts` | Validate JSON variable loading and missing/blank key errors | `chromium-headless` (no browser launched) |

## Architecture & Best Practices

- **Fluent Page Objects (`src/pages/`)**: All pages extend `BasePage` (`open(): Promise<this>`) and expose semantic `Locator` properties (`getByRole`, `getByTestId`, filtered locators) for web-first assertions.
- **Custom Fixtures (`src/fixtures/pages.fixture.ts`)**: Uses `test.extend(...)` so specs receive pre-configured Page Object instances directly without manual setup boilerplate.
- **Externalized Test Variables (`src/resources/test-variables.json`)**: URLs and asset paths are stored in JSON and validated via `src/config/test-variables.ts`.
- **Browser Projects (`playwright.config.ts`)**:
  - `chromium-headless`: Default headless Chromium for standard tests.
  - `chromium-headed`: Headed Chromium for `@headed` DuckDuckGo search tests (live search queries are gated by CAPTCHA in headless Chromium).
  - `firefox`: Headless Firefox for `@firefox` DuckDuckGo search verification.
- **Static Analysis**: Strict TypeScript (`tsc --noEmit`) and ESLint (`typescript-eslint` + `eslint-plugin-playwright` enforcing `prefer-web-first-assertions`, `missing-playwright-await`, and `no-wait-for-timeout`).

## Project Structure

```text
├── .github/workflows/playwright-tests.yml
├── eslint.config.mjs
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── src/
│   ├── config/test-variables.ts
│   ├── fixtures/pages.fixture.ts
│   ├── pages/
│   │   ├── base.page.ts
│   │   ├── checkboxes.page.ts
│   │   ├── duckduckgo.page.ts
│   │   ├── file-upload.page.ts
│   │   ├── jquery-ui-droppable.page.ts
│   │   └── w3schools-html-table.page.ts
│   └── resources/
│       ├── images/upload-test.png
│       └── test-variables.json
└── tests/
    ├── checkboxes.spec.ts
    ├── config.spec.ts
    ├── duckduckgo.spec.ts
    ├── file-upload.spec.ts
    ├── jquery-ui-droppable.spec.ts
    └── w3schools-html-table.spec.ts
```

## Requirements

- **Node.js** `>=22` (LTS)
- **npm**

## Setup

```bash
git clone https://github.com/EslamAboglala/Playwright_LevelingUp_TS.git
cd Playwright_LevelingUp_TS
npm install
npx playwright install chromium firefox
```

## Running Checks & Tests

```bash
# Lint with ESLint + eslint-plugin-playwright
npm run lint

# Type-check with TypeScript
npm run typecheck

# Run the full Playwright suite
npm test

# Open the HTML test report
npm run test:report
```

Run a single project if needed:

```bash
npx playwright test --project=chromium-headless
npx playwright test --project=firefox
```

## GitHub Actions

The workflow in `.github/workflows/playwright-tests.yml` runs on every push and pull request (`ubuntu-24.04`, Node 22):
1. Installs dependencies (`npm ci`) and Chromium/Firefox browsers (`npx playwright install --with-deps chromium firefox`).
2. Runs `npm run lint` and `npm run typecheck`.
3. Runs `xvfb-run --auto-servernum npm test`.
