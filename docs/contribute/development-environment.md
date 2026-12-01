# Development Environment

This guide explains which tools you need to work on starter-monorepo, how to set up the repository and how to configure your editor.

## Requirements

| Tool    | Version            | Where it is set                                          |
| :------ | :----------------- | :------------------------------------------------------- |
| Node.js | 26 or later        | [`.nvmrc`](../../.nvmrc), `engines` in `package.json`    |
| pnpm    | 12                 | `packageManager` in [`package.json`](../../package.json) |
| Git     | Any recent version |                                                          |

If you use [nvm](https://github.com/nvm-sh/nvm) or [fnm](https://github.com/Schniz/fnm), run `nvm use` or `fnm use` in the repository to switch to the right Node.js version.

Install pnpm as described in the [pnpm installation guide](https://pnpm.io/installation). pnpm reads the `packageManager` field and switches to the version that the repository needs.

## Set Up the Repository

```bash
git clone https://github.com/YOUR-USERNAME/starter-monorepo.git
cd starter-monorepo
pnpm install
```

`pnpm install` also installs the Git hooks with [Lefthook](https://lefthook.dev). The hooks are defined in [`.config/lefthook.yml`](../../.config/lefthook.yml):

| Hook            | What it does                                                                                               |
| :-------------- | :--------------------------------------------------------------------------------------------------------- |
| `pre-commit`    | Runs ESLint and Prettier on the staged files and stages the fixes, then checks their spelling with CSpell. |
| `commit-msg`    | Checks the commit message with Commitlint.                                                                 |
| `post-merge`    | Runs `pnpm install` when a pull or merge changes `pnpm-lock.yaml`.                                         |
| `post-checkout` | Runs `pnpm install` when you switch to a branch with a different `pnpm-lock.yaml`.                         |

If the hooks are not installed, run `pnpm exec lefthook install`. To skip the hooks for one command, set `LEFTHOOK=0`, for example `LEFTHOOK=0 git commit`. Use this only when you have a good reason: CI runs the same checks on every pull request.

## Everyday Commands

```bash
pnpm build                                 # build every package with Turborepo
pnpm lint                                  # spelling, type checks, ESLint and formatting
pnpm lint:fix                              # apply the automatic fixes and check the rest
pnpm test                                  # run the tests once
pnpm --filter @famiglio/example test:watch # watch the tests of one package
pnpm commit                                # write a commit message with the interactive prompt
```

See [Package.json Scripts Naming Conventions](./package-json-scripts-naming-conventions.md) for every script.

## TypeScript Versions

The repository installs two TypeScript versions:

- `@typescript/native` (TypeScript 7, the native compiler) provides the `tsc` command used by the `build` and `lint:types` scripts.
- `typescript` (TypeScript 6) is used by `typescript-eslint` and by your editor.

## Editor Setup

The repository includes settings for [Visual Studio Code](https://code.visualstudio.com/) in [`.vscode/`](../../.vscode). When you open the repository, VS Code offers to install the recommended extensions, among them:

- ESLint, Prettier and EditorConfig
- Code Spell Checker (CSpell)
- Commitlint
- YAML and JSON5
- GitHub Actions

With these extensions, VS Code formats files with Prettier when you save, applies ESLint fixes when you ask for them, and checks spelling with the repository CSpell configuration. Use the workspace TypeScript version when VS Code asks.

If you use another editor, install its EditorConfig, ESLint, Prettier and CSpell plugins. The shared settings (UTF-8, LF line endings, 2-space indentation, final newline) are in [`.editorconfig`](../../.editorconfig).
