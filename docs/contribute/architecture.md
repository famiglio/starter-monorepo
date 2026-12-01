# Architecture

This guide explains how the starter-monorepo repository is organized and how the package is built and checked.

## Repository Layout

```text
starter-monorepo/
├── apps/                    # applications (empty in the template)
├── packages/
│   └── example/             # @famiglio/example, a package to copy
│       ├── src/             # TypeScript sources
│       ├── tests/           # Vitest tests
│       ├── dist/            # build output (not committed)
│       ├── package.json
│       ├── tsconfig.json    # type checking (check/node-library.json + test/vitest.json)
│       ├── tsconfig.build.json # build (build/node-library.json)
│       └── vitest.config.ts # tests and coverage
├── docs/                    # contributor documentation
├── .changeset/              # pending changesets and the Changesets config
├── .config/                 # tool configuration (CSpell, drpx, Lefthook)
├── .github/                 # CI workflow, Renovate, issue and pull request templates
├── .vscode/                 # shared editor settings
├── commitlint.config.mjs
├── cz.config.mjs
├── eslint.config.mjs
├── prettier.config.mjs
├── package.json             # private root: repository-wide scripts and tools
├── pnpm-workspace.yaml      # the workspace packages, the dependency catalog and pnpm settings
└── turbo.json               # the Turborepo tasks
```

The repository is a pnpm workspace. Every folder in `apps/` and `packages/` that has a `package.json` is a workspace package. The root `package.json` is private and is never published.

## Tasks

[Turborepo](https://turborepo.dev/) runs the tasks of the packages. [`turbo.json`](../../turbo.json) defines them:

- `build`, `lint:types`, `test` and `test:coverage` are package tasks. Each package defines the scripts it needs, and Turborepo runs them in every package that has them. They depend on `^build`, so a package is built before the packages that use it.
- `preview:pack` is a package task that depends on the `build` of the same package. It lists the files that the package would publish, and it is never cached.
- `lint:spelling`, `lint:workspace`, `lint:workspace:fix`, `fmt:check` and `fmt` are root tasks (`//#`). They run CSpell, ESLint and Prettier once over the whole repository.
- `lint` and `lint:fix` only group other tasks: they have no script of their own. Each one runs its steps in order and stops at the first failure: `lint:spelling`, then `lint:workspace` (or `lint:workspace:fix`), then `fmt:check` (or `fmt`). The root scripts `pnpm lint` and `pnpm lint:fix` then run `lint:types` in every package, on the final files. `lint:types` is not in the chain of `turbo.json` because the check and fix chains share it. The fixing tasks are never cached.

Turborepo caches the results in `.turbo/` and skips a task when its inputs have not changed. The cached outputs are `dist/` for `build` and `coverage/` for `test:coverage`.

## The Famiglio Toolchain

The repository configuration files load the shared packages of the [Famiglio spellbook](https://github.com/famiglio/spellbook):

| File                    | Loads                                        |
| :---------------------- | :------------------------------------------- |
| `eslint.config.mjs`     | `@famiglio/eslint-plugin` (`recommended`)    |
| `prettier.config.mjs`   | `@famiglio/prettier-config`                  |
| `.config/cspell.yaml`   | `@famiglio/cspell-config`                    |
| `commitlint.config.mjs` | `@famiglio/commitlint-config`                |
| `cz.config.mjs`         | `@famiglio/cz-config`                        |
| `tsconfig*.json`        | The presets of `@famiglio/typescript-config` |
| `.config/drpx.yml`      | The release settings of `@famiglio/drpx`     |

These packages share their data through `@famiglio/shared-spells`, so the tools agree with each other: ESLint and CSpell skip the same files, and Commitlint accepts exactly the commit types and scopes that czg offers.

## Build

`pnpm build` builds every package. In `@famiglio/example`, `tsc -p tsconfig.build.json` compiles `src/` to `dist/`. The output is ECMAScript modules with type declarations, declaration maps and source maps. There is no bundler.

The `exports` field of the package's `package.json` points to `dist/index.js` and `dist/index.d.ts`. Only `dist/` and `LICENSE` are published (`files`).

## Release

[drpx](https://github.com/famiglio/spellbook/tree/main/packages/drpx) runs the release, with [Changesets](https://github.com/changesets/changesets) as its release engine. `pnpm release:publish` builds the packages with Turborepo, so a build error stops the release before any file changes, then runs drpx. drpx applies the pending changesets with `changeset version`, builds the packages again with the new versions, then commits, tags, pushes and publishes them. Its settings are in [`.config/drpx.yml`](../../.config/drpx.yml).

Do not run `changeset version` yourself before a release: when drpx finds no pending changeset, it creates an automatic patch changeset.

## Dependency Versions

The versions of the dependencies are set once in the `catalog` of [`pnpm-workspace.yaml`](../../pnpm-workspace.yaml). Each `package.json` refers to them with `catalog:`:

```json
{
  "devDependencies": {
    "eslint": "catalog:"
  }
}
```

When the package is published, pnpm replaces `catalog:` with the version from the catalog.

Renovate keeps the catalog up to date. Its configuration is in [`.github/renovate.json5`](../../.github/renovate.json5).
