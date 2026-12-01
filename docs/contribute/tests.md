# Tests

This guide explains how to run the tests, how they are configured, and how to write new ones. Each package is tested with [Vitest](https://vitest.dev/).

## Run the Tests

Run the tests of every package once:

```bash
pnpm test
```

Run the tests of one package in watch mode while you work. Vitest runs the tests again when a file changes:

```bash
pnpm --filter @famiglio/example test:watch
```

Run one test file only. Pass a file name filter after the script name of the package:

```bash
pnpm --filter @famiglio/example test index
```

Write a coverage report to the `coverage/` folder of each package (open `coverage/index.html` in a browser):

```bash
pnpm test:coverage
```

No Git hook runs the tests. CI runs them on every pull request and every push to `main` (see below), so run `pnpm test` before you push.

## Continuous Integration

The [Code Quality, Tests, and Build](../../.github/workflows/code-quality-and-tests.yml) workflow runs on every pull request and on every push to `main`. After `pnpm install --frozen-lockfile` and `pnpm build`, it checks the commit messages of the pull request with Commitlint, then runs `pnpm lint:workspace`, `pnpm fmt:check`, `pnpm lint:spelling`, `pnpm lint:types` and `pnpm test`, each as a separate step, so the failing check is easy to find.

## Configuration

- Each package has its own `vitest.config.ts`, for example [`packages/example/vitest.config.ts`](../../packages/example/vitest.config.ts). It runs the files in the package's `tests/` folder that end with `.test.ts`, and restores mocks and environment variables after each test (`restoreMocks`, `unstubEnvs`).
- The coverage report covers the files in the package's `src/` folder, with the V8 provider.
- Vitest runs the TypeScript sources directly, so the tests do not need a build.

## Write Tests

- Every new feature, utility function or bug fix must have tests.
- Put the tests in the `tests/` folder of the package, not next to the source files. `pnpm lint:types` type-checks them with the `test/vitest.json` preset of `@famiglio/typescript-config`. The build leaves `tests/` out.
- Name each test file after the module that it tests, with the `.test.ts` extension, for example `tests/parse-options.test.ts` for `src/parse-options.ts`. Put shared helpers in a file without `.test`, such as `tests/helpers.ts`.
- Name the top-level `describe` block after the function or module under test:

  ```ts
  describe('greet', () => {
    // ...
  });
  ```

- Import the Vitest functions explicitly. Globals are not enabled:

  ```ts
  import { describe, expect, it } from 'vitest';
  ```

- Import the code under test from `../src/` with the `.js` extension:

  ```ts
  import { greet } from '../src/index.js';
  ```

- Tests that write files must use a temporary folder (`mkdtempSync(path.join(os.tmpdir(), '<prefix>-'))`) and remove it after the test. Do not write files into the repository.
- Test files follow the same lint rules as the source code, including JSDoc comments on helper functions.
