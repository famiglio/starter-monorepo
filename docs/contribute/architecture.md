# Architecture

This guide explains how the starter-package repository is organized and how the package is built and checked.

## Repository Layout

```text
starter-package/
├── src/                     # TypeScript sources
├── tests/                   # Vitest tests
├── dist/                    # build output (not committed)
├── docs/                    # contributor documentation
├── .changeset/              # pending changesets and the Changesets config
├── .config/                 # tool configuration (CSpell, drpx, Lefthook)
├── .github/                 # CI workflow, Renovate, issue and pull request templates
├── .vscode/                 # shared editor settings
├── commitlint.config.mjs
├── cz.config.mjs
├── eslint.config.mjs
├── prettier.config.mjs
├── package.json
├── pnpm-workspace.yaml      # the dependency catalog and pnpm settings
├── tsconfig.json            # type checking (check/node-library.json + test/vitest.json)
├── tsconfig.build.json      # build (build/node-library.json)
└── vitest.config.ts         # tests and coverage
```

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

`pnpm build` compiles `src/` to `dist/` with `tsc -p tsconfig.build.json`. The output is ECMAScript modules with type declarations, declaration maps and source maps. There is no bundler.

The `exports` field of `package.json` points to `dist/index.js` and `dist/index.d.ts`. Only `dist/` and `LICENSE` are published (`files`).

## Dependency Versions

The versions of the dependencies are set once in the `catalog` of [`pnpm-workspace.yaml`](../../pnpm-workspace.yaml). `package.json` refers to them with `catalog:`:

```json
{
  "devDependencies": {
    "eslint": "catalog:"
  }
}
```

When the package is published, pnpm replaces `catalog:` with the version from the catalog.

Renovate keeps the catalog up to date. Its configuration is in [`.github/renovate.json5`](../../.github/renovate.json5).
