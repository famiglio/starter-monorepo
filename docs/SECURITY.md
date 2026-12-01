# Security Policy

## Supported Versions

Security fixes are released for the latest published version of the package. Update to the latest version before you report a problem, to check that it is not already fixed.

## Report a Vulnerability

**Do not report security vulnerabilities in public issues, pull requests or discussions.**

Report them privately in one of these ways:

- **GitHub (preferred):** [open a private security advisory](https://github.com/famiglio/starter-monorepo/security/advisories/new) for this repository.
- **Email:** write to [info@dcdavidev.me](mailto:info@dcdavidev.me) with `[starter-monorepo security]` in the subject.

Include as much of this information as you can:

- The affected version.
- The type of problem, for example arbitrary command execution or a dependency with a known vulnerability.
- The steps or the code that reproduce the problem.
- The impact: what an attacker can do, and in which conditions.
- A suggested fix, if you have one.

## What Happens Next

1. We confirm that we received your report.
2. We investigate the problem and keep you informed of the progress.
3. If the report is confirmed, we prepare a fix and publish a new version of the package.
4. We publish a security advisory that describes the problem and the fixed versions. If you want, we credit you in the advisory.

Please keep the problem private until the advisory is published.

## Scope

Problems in scope include:

- Code in this package that runs unexpected commands or reads or writes unexpected files.
- A dependency of this package with a known vulnerability that affects how the package uses it.

Problems in the development tools that the repository uses (ESLint, Prettier, CSpell, Commitlint, czg, TypeScript, Vitest) should be reported to those projects.
