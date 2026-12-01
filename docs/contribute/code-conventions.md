# Code Conventions

This guide describes the code rules of starter-monorepo. Most rules are enforced automatically: the repository lints, formats and spell-checks itself with `@famiglio/eslint-plugin`, `@famiglio/prettier-config` and `@famiglio/cspell-config`.

## Language and Modules

- Write source code in **TypeScript**. The `tsconfig` presets of `@famiglio/typescript-config` turn on `strict`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`.
- The package is a pure ECMAScript module (`"type": "module"`). Do not use CommonJS: no `require` and `module.exports`, and in TypeScript no `export =` and `import foo = require('foo')`.
- The package uses `module: NodeNext`. Relative imports must include the `.js` extension, also in `.ts` files:

  ```ts
  import { greet } from './greet.js';
  ```

- Import Node.js built-in modules with the `node:` prefix, for example `node:fs` and `node:path`.
- Import packages with bare specifiers declared in `package.json`. Do not use URL imports (`https://...`), or `npm:` and `jsr:` specifiers in the source code.
- Give every exported value an explicit type: a return type for each function, a type for each class property, and a type annotation for each constant. The build uses `isolatedDeclarations`, which needs it:

  ```ts
  export const defaultName: string = 'World';
  ```

- Use `import type` for imports that are only types (`verbatimModuleSyntax`).
- Do not use TypeScript-only runtime syntax such as `enum` and `namespace` (`erasableSyntaxOnly`). Use `as const` objects and arrays instead.
- With `exactOptionalPropertyTypes`, leave out an optional property instead of setting it to `undefined`.

## JSDoc

Every file starts with a `@file` comment that says what the file contains:

```ts
/**
 * @file Entry point of the package.
 */
```

Document every exported function, constant, type and interface, and every member of an exported interface. Start with a description. For functions, describe each parameter with `@param name - description` and the return value with `@returns`. Do not repeat the types in the tags: TypeScript already has them.

```ts
/**
 * Builds a greeting for the given name.
 *
 * @param name - The name to greet.
 * @returns The greeting.
 */
export function greet(name = 'World'): string {
  // ...
}
```

Add `@example` when the use of a function is not obvious. Use `{@link name}` to refer to another export. Write scoped package names in backticks (`` `@famiglio/cz-config` ``): otherwise JSDoc reads `@famiglio` as a tag.

## Formatting (Prettier)

The root [`prettier.config.mjs`](../../prettier.config.mjs) uses `@famiglio/prettier-config`:

| Option           | Value    |
| :--------------- | :------- |
| `printWidth`     | `80`     |
| `tabWidth`       | `2`      |
| `semi`           | `true`   |
| `singleQuote`    | `true`   |
| `trailingComma`  | `all`    |
| `arrowParens`    | `always` |
| `bracketSpacing` | `true`   |
| `endOfLine`      | `lf`     |

Prettier also formats `package.json` (sorted keys), shell scripts, TOML and XML files. The shared editor settings are in [`.editorconfig`](../../.editorconfig).

Do not format files by hand: run `pnpm fmt`, or let the pre-commit hook format the staged files.

## Linting (ESLint)

The root [`eslint.config.mjs`](../../eslint.config.mjs) uses the `recommended` configuration of `@famiglio/eslint-plugin`.

### JavaScript and TypeScript

- The recommended rules of `@eslint/js`, `typescript-eslint` and `eslint-plugin-unicorn`.
- **Unused variables** are errors. To keep an unused argument or variable on purpose, start its name with `_`.
- **File names** use `kebab-case`, for example `parse-options.ts`.
- **Imports and exports are sorted** with `eslint-plugin-simple-import-sort`: Node.js built-ins first, then frameworks and third-party packages, then assets, styles and relative imports. `pnpm lint:fix` sorts them for you.
- **JSDoc:** `eslint-plugin-jsdoc` checks the JSDoc comments. Functions, classes and methods without a JSDoc description are reported.
- **Dependencies:** `eslint-plugin-node-dependencies` checks that the dependencies support the Node.js versions in `engines`.

### Other Files

- **JSON:** `@eslint/json` checks `.json`, `.json5` and `.jsonc` files. `tsconfig*.json` and `.vscode/*.json` files are parsed as JSONC, so they can contain comments.
- **Markdown:** `@eslint/markdown` checks `.md` files.
- **CSS:** `@eslint/css` checks `.css` files.
- **Shell:** `@eslint/shell` checks `.sh` and `.bash` files.
- **Prettier:** `eslint-plugin-prettier` reports formatting differences as ESLint errors.

## Spelling (CSpell)

`pnpm lint:spelling` checks every file with CSpell. The configuration is in [`.config/cspell.yaml`](../../.config/cspell.yaml). The pre-commit hook checks the staged files. Both show the suggested corrections of each unknown word, and both report an unknown `cspell:` directive, such as a misspelled `cspell:ignore`, which CSpell would otherwise skip silently.

If CSpell reports a word that is correct:

- For a word that the project uses often, such as a tool or package name, add it to [`.config/cspell/project-words.txt`](../../.config/cspell/project-words.txt).
- For a word that appears only once, add a `cspell:ignore` comment to that file:

  ```ts
  // cspell:ignore quux
  ```

Fix real misspellings. Do not add a word just to make the check pass.

These CSpell commands help when a check fails. Run them from the repository root:

| Command                                            | What it does                                                        |
| -------------------------------------------------- | ------------------------------------------------------------------- |
| `pnpm exec cspell check <file>`                    | Prints the file with the unknown words highlighted.                 |
| `pnpm exec cspell trace --only-found <word>`       | Shows which dictionaries contain a word.                            |
| `pnpm exec cspell suggestions <word>`              | Lists the suggested corrections for a word.                         |
| `pnpm exec cspell dictionaries`                    | Lists the dictionaries that the configuration enables.              |
| `echo '<text>' \| pnpm exec cspell stdin://<file>` | Checks a text as if it were in `<file>`, before you write it there. |

## Dependencies

- Add the version of a new dependency to the `catalog` in [`pnpm-workspace.yaml`](../../pnpm-workspace.yaml) and refer to it with `catalog:` in `package.json`.
- A dependency that the user's project must install is a peer dependency.

## Running the Checks

| Command                   | What it does                                                                    |
| :------------------------ | :------------------------------------------------------------------------------ |
| `pnpm lint`               | Runs every check: spelling, type checks, ESLint and formatting.                 |
| `pnpm lint:fix`           | Applies the automatic ESLint and Prettier fixes, and checks types and spelling. |
| `pnpm lint:workspace`     | Checks the code with ESLint.                                                    |
| `pnpm lint:workspace:fix` | Checks the code and applies the automatic fixes.                                |
| `pnpm lint:spelling`      | Checks spelling and `cspell:` directives with CSpell.                           |
| `pnpm lint:types`         | Type-checks the sources and the tests.                                          |
| `pnpm fmt`                | Formats all files with Prettier.                                                |
| `pnpm fmt:check`          | Checks formatting and changes nothing.                                          |
