# Contributing

Thank you for helping improve starter-monorepo. This guide explains how to propose a change and where to find the detailed contributor guides.

## Ways to Contribute

- **Report a bug:** [open an issue](https://github.com/famiglio/starter-monorepo/issues/new/choose) with the version, what you did, what you expected and what happened. Include the smallest code that shows the problem.
- **Suggest a feature:** open an issue that describes the problem you want to solve before you write the code, so that we can agree on the approach.
- **Fix or improve something:** open a pull request. For anything larger than a small fix, open an issue first.
- **Report a security problem:** do not open a public issue. Follow the [security policy](./SECURITY.md).

## Make a Change

1. Fork the repository and clone your fork. Set up your environment as described in [Development Environment](./contribute/development-environment.md).
2. Create a branch from `main`:

   ```bash
   git switch -c fix/greeting
   ```

3. Make your change. Follow the [code conventions](./contribute/code-conventions.md), add or update the [tests](./contribute/tests.md), and update the README when the behaviour of the package changes.
4. Check your change:

   ```bash
   pnpm build
   pnpm lint
   pnpm test
   ```

   `pnpm lint:fix` fixes most lint and formatting problems for you.

5. If users of the package will notice the change, add a changeset (see [Release](../README.md#release)):

   ```bash
   pnpm changeset
   ```

6. Commit with a [Conventional Commit](./contribute/commit-style.md) message. The interactive prompt writes one for you:

   ```bash
   pnpm commit
   ```

7. Push your branch and open a pull request against `main`. Describe what changed and why, and link the issue that it closes.

CI runs the same checks on your pull request (see [Continuous Integration](./contribute/tests.md#continuous-integration)). The Git hooks check your work at each step: the staged files are linted, formatted and spell-checked before each commit, and the commit message is checked by Commitlint. The full lint and the tests run in CI only, so run `pnpm lint` and `pnpm test` before you push to catch problems early.

## Contributor Guides

| Guide                                                                                              | Read it to learn                                                        |
| -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [Development Environment](./contribute/development-environment.md)                                 | The tools you need, how to set up the repository and the editor.        |
| [Architecture](./contribute/architecture.md)                                                       | How the repository is organized and how the package is built.           |
| [Code Conventions](./contribute/code-conventions.md)                                               | The TypeScript, JSDoc, formatting and lint rules.                       |
| [Commit Message Style](./contribute/commit-style.md)                                               | How to write commit messages, with types and scopes.                    |
| [Package.json Scripts Naming Conventions](./contribute/package-json-scripts-naming-conventions.md) | How scripts are named, and what each script does.                       |
| [Checks and Tests](./contribute/tests.md)                                                          | How to run the tests, and how to write new ones.                        |
| [Release](../README.md#release)                                                                    | How to add a changeset, and how the package is versioned and published. |

## Pull Request Checklist

- [ ] `pnpm build`, `pnpm lint` and `pnpm test` pass.
- [ ] New features and bug fixes have tests.
- [ ] Changes that users will notice have a changeset (`pnpm changeset`).
- [ ] Each commit message follows the [commit style](./contribute/commit-style.md).
- [ ] New and changed exports have JSDoc comments.
- [ ] The README describes any change to the package's behaviour or options.
- [ ] New dependencies are added to the pnpm catalog and referenced with `catalog:`.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](../LICENSE) of this repository.
