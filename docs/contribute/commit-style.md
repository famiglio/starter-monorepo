# Commit Message Style

This guide explains how to write commit messages for starter-monorepo. Every commit message must follow the [Conventional Commits](https://www.conventionalcommits.org/) specification. The rules come from `@famiglio/commitlint-config`, and the interactive prompt comes from `@famiglio/cz-config`. Both packages share the same commit types and scopes.

## Use the czg Prompt

The easiest way to write a valid commit message is the interactive [czg](https://cz-git.qbb.sh/cli/) prompt. `czg` is a dev dependency of the repository, so you do not have to install it. Stage your changes, then run:

```bash
pnpm commit
```

czg reads its configuration from [`cz.config.mjs`](../../cz.config.mjs) in the repository root.

The prompt asks for these values, in this order:

1. The **type** of change.
2. One or more **scopes** (optional).
3. A short **subject**, in the imperative mood.
4. A longer **body** (optional). Type `|` to start a new line.
5. **Breaking changes** (optional, only for `feat` and `fix`).
6. The **issues** that the commit closes (optional).

The prompt then shows the full message and asks you to confirm it.

To commit `docs: fix typos` without answering the questions, run `pnpm commit :fd`.

You can also write the message yourself with `git commit`. The `commit-msg` hook checks it in the same way.

## Message Format

```text
<type>(<scope>): <subject>

[optional body]

[optional footer(s)]
```

For example:

```text
feat: add the farewell function
```

### Types

| Type       | Use it for                                                     |
| :--------- | :------------------------------------------------------------- |
| `feat`     | A new feature.                                                 |
| `fix`      | A bug fix.                                                     |
| `docs`     | Documentation only changes.                                    |
| `style`    | Changes that do not affect the meaning of the code.            |
| `refactor` | A code change that neither fixes a bug nor adds a feature.     |
| `perf`     | A code change that improves performance.                       |
| `test`     | Adding missing tests or correcting existing tests.             |
| `build`    | Changes that affect the build system or external dependencies. |
| `ci`       | Changes to the CI configuration files and scripts.             |
| `chore`    | Other changes that do not modify source or test files.         |
| `revert`   | Reverts a previous commit.                                     |

### Scopes

The scope is optional. Use it when a change affects one package only. The valid scopes are found when the configuration is loaded, by asking pnpm for the workspace packages:

- The name of each workspace package, for example `@famiglio/example`.
- `release`: reserved for release commits. Do not use it for other commits.

Any other scope, such as `deps`, is rejected.

### Rules

Commitlint checks these rules:

- The **type** must be one of the types in the table above.
- Each **scope** must be one of the valid scopes.
- The **subject** must not be empty and must not end with a period.
- The **header** (the first line) has a maximum of 72 characters.
- Each line of the **body** and of the **footer** has a maximum of 100 characters.

Also follow these guidelines:

- Write the subject in the imperative mood: "add", not "added" or "adds".
- Use the body to explain _what_ changed and _why_, not _how_.
- To mark a breaking change, add a `BREAKING CHANGE:` footer that describes the change and how to migrate.
- To close an issue, add a footer such as `closed: #31`.

## Validation

You do not have to check the message by hand: the `commit-msg` Git hook runs Commitlint on every commit. If the message is not valid, the commit is cancelled and Commitlint lists the problems. Fix the message and commit again.

To check the last commit message manually, run:

```bash
pnpm exec commitlint --from HEAD~1 --to HEAD --verbose
```
