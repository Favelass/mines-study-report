# Mines Study Report

Summarise study sessions from a CSV file. The CLI validates the input, groups time by course and by week, and compares weekly totals with your goal. It prints readable text or JSON.

## Install and run

Use Node.js 24 and npm 11. No account or API key is required.

```bash
git clone --branch lecture-5 https://github.com/Favelass/mines-study-report.git
cd mines-study-report
npm ci
npm run build
node dist/cli.js examples/sessions.csv --course TFSD --weekly-goal 150
```

The example reports four TFSD sessions and 270 minutes. Weeks begin on Monday in UTC, and date filters include both endpoints. Required CSV columns are `date`, `course`, `minutes` and `focus`. The optional `notes` column accepts quoted text. Duration must be an integer between 1 and 1440 minutes, and focus must be an integer from 1 to 5.

Use `node dist/cli.js --help` to see all flags. Add `--json` to write JSON to stdout and `--log-level info` to show progress on stderr. Logging is disabled by default and accepts `trace`, `debug`, `info`, `warn`, `error`, `fatal` and `off`. Input failures still produce diagnostics and an exit status of 1.

Follow the [first-report tutorial](docs/tutorials/tutorial.md) to create a CSV, set a weekly goal and export JSON. See the [API reference](docs/reference.md) for the TypeScript report module.

## Verify and contribute

Install the dependencies once with `npm ci` and run the checks from the project root.

```bash
npm run lint
npm test
npm run test:coverage
npm run docs
```

`npm run lint` runs TypeScript with [`tsconfig.check.json`](tsconfig.check.json) in `noEmit` mode. The checks include unused symbols, missing return paths, unreachable statements and switch fall-through. They run without producing build output.

Enable the versioned pre-commit hook from the project root.

```bash
git config --local core.hooksPath .githooks
```

Git runs the executable [pre-commit hook](.githooks/pre-commit) before recording a commit. The hook runs the same TypeScript check as `npm run lint` and stops the commit if the analysis fails. Before opening a pull request, run the tests and regenerate the reference if public API comments changed.

## Package and support

Run `npm pack` to compile and create an installable archive. See [Releases](https://github.com/Favelass/mines-study-report/releases) for tagged source archives and [Issues](https://github.com/Favelass/mines-study-report/issues) to report a reproducible problem or suggest a change.

## License

Frédéric Dardinier · [MIT](LICENSE). The license permits reuse, modification and redistribution while retaining the copyright and license notices.
