# @famiglio/example

Example package of the
[starter-monorepo](https://github.com/famiglio/starter-monorepo) template.
Copy this folder to start a new package, then change `name`, `description`,
`homepage` and `repository.directory` in its `package.json`.

## Usage

```ts
import { greet } from '@famiglio/example';

greet('Famiglio'); // 'Hello, Famiglio!'
```

## Scripts

Run them from the repository root with `pnpm --filter @famiglio/example <script>`.

| Script          | What it does                                   |
| --------------- | ---------------------------------------------- |
| `build`         | Compile `src/` to `dist/`.                     |
| `lint:types`    | Type-check the sources and the tests.          |
| `preview:pack`  | List the files that `pnpm pack` would publish. |
| `test`          | Run the tests once.                            |
| `test:coverage` | Run the tests and write a coverage report.     |
| `test:watch`    | Run the tests in watch mode.                   |

`preview:pack` does not build the package. Run it from the repository root
with `pnpm preview:pack --filter @famiglio/example`, which builds it first.

## License

[MIT](./LICENSE)
