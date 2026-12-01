# Package.json Scripts Naming Conventions

Every script in the `scripts` field of `package.json` follows one grammar:

```text
action[:target][:modifier]
```

- **action**: what the script does. One verb or a short, well-known name: `build`, `fmt`, `lint`.
- **target** (optional): what the action runs on, for example `types`, `spelling` or `workspace`.
- **modifier** (optional): how the action runs. The modifier always comes last.

Segments are separated by `:`. Words inside a segment are separated by `-`.

The full convention lives in the [npm script naming conventions gist](https://gist.github.com/dcdavidev/d3e7722932b87e2cd37843417603bc9b). This page applies it to starter-monorepo.

The scripts in the root `package.json` run on the whole repository. `build`, `lint`, `lint:fix`, `lint:types`, `preview:pack`, `test` and `test:coverage` call [Turborepo](https://turborepo.dev/), which runs the script with the same name in every package that defines it. The other root scripts run their tool once over all files.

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
3. **An aggregate script runs every script in its group.** `lint` runs every `lint:*` check and `fmt:check`; `lint:fix` runs the fixing variants. The aggregates are chains of tasks in `turbo.json` that end with the `lint` and `lint:fix` tasks, followed by `lint:types` in the root scripts. Add a new check to both chains.
4. **Do not shadow pnpm built-ins.** `pnpm publish`, `pnpm version` and `pnpm install` are built-in commands. A script name must work with the short form `pnpm <name>`.
5. **Keep the `scripts` field sorted alphabetically.** Prettier sorts it for you.

## Named Exceptions

These scripts do not follow the grammar, because the names are conventions of their own:

- `build`, `test`: the standard names that tools expect.
- `commit`: runs the czg prompt.
- `prepare`: an npm lifecycle script. It runs after `pnpm install` and installs the Git hooks.

## Scripts

| Script               | What it does                                                                    |
| -------------------- | ------------------------------------------------------------------------------- |
| `build`              | Builds every package with Turborepo (`turbo run build`).                        |
| `commit`             | Writes a Conventional Commits message with the czg prompt.                      |
| `fmt`                | Formats all files with Prettier.                                                |
| `fmt:check`          | Checks formatting and changes nothing.                                          |
| `lint`               | Runs `lint:spelling`, `lint:workspace`, `fmt:check` and `lint:types`, in order. |
| `lint:fix`           | Runs `lint:spelling`, `lint:workspace:fix`, `fmt` and `lint:types`, in order.   |
| `lint:spelling`      | Checks spelling and `cspell:` directives with CSpell.                           |
| `lint:types`         | Type-checks the sources and the tests of every package.                         |
| `lint:workspace`     | Checks every file with ESLint.                                                  |
| `lint:workspace:fix` | Checks every file with ESLint and applies the automatic fixes.                  |
| `prepare`            | Installs the Git hooks with Lefthook.                                           |
| `preview:pack`       | Builds every package and lists the files that each one would publish.           |
| `release:publish`    | Builds the packages, then releases and publishes them with drpx.                |
| `test`               | Runs the tests of every package once.                                           |
| `test:coverage`      | Runs the tests and writes a coverage report to each package's `coverage/`.      |

Each package defines `build`, `lint:types`, `preview:pack`, `test`, `test:coverage` and `test:watch` for its own files. `preview:pack` lists the files that the package would publish (`pnpm pack --dry-run`). Run it from the root with `pnpm preview:pack`, which builds the packages first. Run a package script with `pnpm --filter <package> <script>`, for example `pnpm --filter @famiglio/example test:watch`.

## Adding a Script

1. Pick the action. Reuse an existing one if it fits.
2. Add a target in full words if the action can run on more than one thing.
3. Add `check` or `fix` only if the script has a variant with that behaviour.
4. If the script belongs to a group with an aggregate (`lint`, `lint:fix`), add it to the chain of the aggregate in `turbo.json`.
