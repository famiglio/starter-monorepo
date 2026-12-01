# starter-monorepo

Starter template for TypeScript monorepos, set up with
[Turborepo](https://turborepo.dev/) and the
[Famiglio](https://github.com/famiglio/spellbook) toolchain.

## What you get

- **Monorepo**: a pnpm workspace with `apps/` and `packages/`, and Turborepo
  to run and cache the tasks of every package.
- **TypeScript**: ESM output in `dist/`, with type declarations, built from
  the `@famiglio/typescript-config` presets.
- **Linting**: ESLint with `@famiglio/eslint-plugin`, Prettier with
  `@famiglio/prettier-config`, and spell checking with CSpell.
- **Tests**: Vitest, with V8 coverage reports.
- **Commits**: Conventional Commits, checked by Commitlint. Write commit
  messages with the czg prompt.
- **Git hooks**: Lefthook fixes and checks the staged files before each commit,
  and checks the commit message.
- **Releases**: Changesets for the versions and the changelogs, and
  [drpx](https://github.com/famiglio/spellbook/tree/main/packages/drpx) to
  run the release and publish the packages.

## Requirements

- Node.js 26 or later (see `.nvmrc`)
- pnpm 12

## Use this template

1. Select **Use this template** on GitHub, or clone the repository.
2. In the root `package.json`, change `name`, `description`, `keywords`,
   `homepage`, `bugs`, `repository` and `author`. Rename
   `packages/example` and change the same fields in its `package.json`.
3. In `.changeset/config.json`, change `repo` to your repository.
4. Replace the repository, package name and contact email in the documentation
   and in this README. This command lists every file that still mentions them:

   ```sh
   grep -rlE 'famiglio/starter-monorepo|starter-monorepo|@famiglio/example|info@dcdavidev\.me' \
     README.md docs .github packages
   ```

5. On GitHub, turn on **Private vulnerability reporting** (Settings → Advanced
   Security), which [`docs/SECURITY.md`](./docs/SECURITY.md) points to, and
   install the [Renovate app](https://github.com/apps/renovate).
6. Install the dependencies. This also installs the Git hooks:

   ```sh
   pnpm install
   ```

7. Add your packages to `packages/` and your applications to `apps/`. Copy
   `packages/example` to start a new package.

## Scripts

Run these scripts from the repository root.

| Script                 | What it does                                               |
| ---------------------- | ---------------------------------------------------------- |
| `pnpm build`           | Build every package.                                       |
| `pnpm test`            | Run the tests of every package once.                       |
| `pnpm test:coverage`   | Run the tests and write a coverage report in each package. |
| `pnpm lint`            | Check spelling, types, lint rules and formatting.          |
| `pnpm lint:fix`        | Fix lint and formatting problems, then check the rest.     |
| `pnpm preview:pack`    | Build the packages and list the files each would publish.  |
| `pnpm fmt`             | Format all files with Prettier.                            |
| `pnpm commit`          | Write a Conventional Commits message with czg.             |
| `pnpm release:publish` | Build the packages and release them with drpx.             |

`build`, `lint`, `lint:fix`, `preview:pack`, `test` and `test:coverage` run through Turborepo, which skips
the tasks whose inputs have not changed. To run a script in one package, use
`pnpm --filter`, for example:

```sh
pnpm --filter @famiglio/example test:watch
```

## Release

1. Describe each change in a changeset:

   ```sh
   pnpm changeset
   ```

2. Build and release the packages:

   ```sh
   pnpm release:publish
   ```

`release:publish` builds the packages, then runs drpx. drpx uses Changesets as
its release engine: it applies the pending changesets (`changeset version`),
builds the packages again with the new versions, commits, tags, pushes and
publishes them. Do not run `changeset version` yourself: when drpx finds no
pending changeset, it creates an automatic patch changeset. drpx reads its settings from `.config/drpx.yml`.

## Project layout

```text
.
├── .changeset/        Changesets configuration
├── .config/           CSpell, drpx and Lefthook configuration
├── apps/              Applications
├── packages/
│   └── example/       Example package (@famiglio/example)
├── pnpm-workspace.yaml Workspace packages and dependency catalog
└── turbo.json         Turborepo tasks
```

## Contributing

Read the [contributing guide](./docs/CONTRIBUTING.md) before you open a pull
request, and follow the [code of conduct](./docs/CODE_OF_CONDUCT.md). Report
vulnerabilities privately, as described in the
[security policy](./docs/SECURITY.md).

## License

[MIT](./LICENSE)
