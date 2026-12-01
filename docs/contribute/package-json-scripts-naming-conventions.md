# Package.json Scripts Naming Conventions

Every script in the `scripts` field of `package.json` follows one grammar:

```text
action[:target][:modifier]
```

- **action**: what the script does. One verb or a short, well-known name: `build`, `fmt`, `lint`.
- **target** (optional): what the action runs on, for example `types`, `spelling` or `workspace`.
- **modifier** (optional): how the action runs. The modifier always comes last.

Segments are separated by `:`. Words inside a segment are separated by `-`.

The full convention lives in the [npm script naming conventions gist](https://gist.github.com/dcdavidev/d3e7722932b87e2cd37843417603bc9b). This page applies it to starter-package.

## Modifiers

| Modifier | Meaning                                                       |
| -------- | ------------------------------------------------------------- |
| `check`  | Report problems and change nothing. Exits non-zero on errors. |
| `fix`    | Apply automatic fixes.                                        |

The bare action has the behaviour that people expect from it:

- `lint` only checks. Fixes are always opt-in with `:fix` (for example `lint:workspace:fix`).
- `fmt` writes the formatted files. `fmt:check` only checks, for CI.

## Rules

1. **Full words in targets.** Write `spelling`, not `spell`; `types`, not `ts`.
2. **Group related scripts under one action.** All checks that read the code without changing it are `lint:*`: `lint:workspace`, `lint:spelling`, `lint:types`. Do not add separate top-level names such as `spellcheck` or `typecheck`.
3. **An aggregate script runs every script in its group.** `lint` runs every `lint:*` check and `fmt:check`; `lint:fix` runs the fixing variants. Add a new check to both aggregates.
4. **Do not shadow pnpm built-ins.** `pnpm publish`, `pnpm version` and `pnpm install` are built-in commands. A script name must work with the short form `pnpm <name>`.
5. **Keep the `scripts` field sorted alphabetically.** Prettier sorts it for you.

## Named Exceptions

These scripts do not follow the grammar, because the names are conventions of their own:

- `build`, `test`: the standard names that tools expect.
- `commit`: runs the czg prompt.
- `prepare`: an npm lifecycle script. It runs after `pnpm install` and installs the Git hooks.

## Scripts

| Script               | What it does                                                                      |
| -------------------- | --------------------------------------------------------------------------------- |
| `build`              | Compiles `src/` to `dist/` with type declarations (`tsc -p tsconfig.build.json`). |
| `commit`             | Writes a Conventional Commits message with the czg prompt.                        |
| `fmt`                | Formats all files with Prettier.                                                  |
| `fmt:check`          | Checks formatting and changes nothing.                                            |
| `lint`               | Runs `lint:spelling`, `lint:types`, `lint:workspace` and `fmt:check`.             |
| `lint:fix`           | Runs `lint:spelling` and `lint:types`, then `lint:workspace:fix` and `fmt`.       |
| `lint:spelling`      | Checks spelling with CSpell.                                                      |
| `lint:types`         | Type-checks the sources and the tests without emitting files.                     |
| `lint:workspace`     | Checks every file with ESLint.                                                    |
| `lint:workspace:fix` | Checks every file with ESLint and applies the automatic fixes.                    |
| `prepare`            | Installs the Git hooks with Lefthook.                                             |
| `release:publish`    | Builds the package and publishes the new version with drpx.                       |
| `release:version`    | Bumps the version and writes the changelog from the pending changesets.           |
| `test`               | Runs the tests once (`vitest run`).                                               |
| `test:coverage`      | Runs the tests once and writes a coverage report to `coverage/`.                  |
| `test:watch`         | Runs the tests in watch mode.                                                     |

## Adding a Script

1. Pick the action. Reuse an existing one if it fits.
2. Add a target in full words if the action can run on more than one thing.
3. Add `check` or `fix` only if the script has a variant with that behaviour.
4. If the script belongs to a group with an aggregate (`lint`, `lint:fix`), add it to the aggregate.
