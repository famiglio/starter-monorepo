# starter-package

Starter template for TypeScript npm packages, set up with the
[Famiglio](https://github.com/famiglio/spellbook) toolchain.

## What you get

- **TypeScript**: ESM output in `dist/`, with type declarations, built from
  the `@famiglio/typescript-config` presets.
- **Linting**: ESLint with `@famiglio/eslint-plugin`, Prettier with
  `@famiglio/prettier-config`, and spell checking with CSpell.
- **Tests**: Vitest, with V8 coverage reports.
- **Commits**: Conventional Commits, checked by Commitlint. Write commit
  messages with the czg prompt.
- **Git hooks**: Lefthook fixes and checks the staged files before each commit,
  and checks the commit message.
- **Releases**: Changesets for versions and changelogs, and
  [drpx](https://github.com/famiglio/spellbook/tree/main/packages/drpx) to
  publish.

## Requirements

- Node.js 26 or later (see `.nvmrc`)
- pnpm 12

## Use this template

1. Select **Use this template** on GitHub, or clone the repository.
2. In `package.json`, change `name`, `description`, `keywords`, `homepage`,
   `bugs`, `repository` and `author`.
3. In `.changeset/config.json`, change `repo` to your repository.
4. Replace the repository, package name and contact email in the documentation
   and in this README. This command lists every file that still mentions them:

   ```sh
   grep -rlE 'famiglio/starter-package|starter-package|info@dcdavidev\.me' \
     README.md docs .github
   ```

5. On GitHub, turn on **Private vulnerability reporting** (Settings → Advanced
   Security), which [`docs/SECURITY.md`](./docs/SECURITY.md) points to, and
   install the [Renovate app](https://github.com/apps/renovate).
6. Install the dependencies. This also installs the Git hooks:

   ```sh
   pnpm install
   ```

7. Write your code in `src/` and your tests in `tests/`.

## Scripts

| Script                 | What it does                                           |
| ---------------------- | ------------------------------------------------------ |
| `pnpm build`           | Compile `src/` to `dist/`.                             |
| `pnpm test`            | Run the tests once.                                    |
| `pnpm test:watch`      | Run the tests in watch mode.                           |
| `pnpm test:coverage`   | Run the tests and write a coverage report.             |
| `pnpm lint`            | Check spelling, types, lint rules and formatting.      |
| `pnpm lint:fix`        | Fix lint and formatting problems, then check the rest. |
| `pnpm fmt`             | Format all files with Prettier.                        |
| `pnpm commit`          | Write a Conventional Commits message with czg.         |
| `pnpm release:version` | Apply the pending changesets to the version.           |
| `pnpm release:publish` | Build the package and publish it with drpx.            |

## Release

1. Describe each change in a changeset:

   ```sh
   pnpm changeset
   ```

2. Update the version and the changelog:

   ```sh
   pnpm release:version
   ```

3. Build and publish:

   ```sh
   pnpm release:publish
   ```

drpx reads its settings from `.config/drpx.yml`.

## Project layout

```text
.
├── .changeset/        Changesets configuration
├── .config/           CSpell, drpx and Lefthook configuration
├── src/               Source code
├── tests/             Vitest tests
├── tsconfig.json      Type checking
├── tsconfig.build.json Build to dist/
└── vitest.config.ts   Test and coverage configuration
```

## Contributing

Read the [contributing guide](./docs/CONTRIBUTING.md) before you open a pull
request, and follow the [code of conduct](./docs/CODE_OF_CONDUCT.md). Report
vulnerabilities privately, as described in the
[security policy](./docs/SECURITY.md).

## License

[MIT](./LICENSE)
