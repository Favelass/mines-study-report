# Produce your first weekly study report

Use Node.js 24 and npm 11. Clone the project, install its locked dependencies and build it.

```bash
git clone --branch lecture-5 https://github.com/Favelass/mines-study-report.git
cd mines-study-report
npm ci
npm run build
```

Create `my-sessions.csv` in the project directory.

```csv
date,course,minutes,focus,notes
2026-11-23,TFSD,45,4,Reviewed the debugger
2026-11-25,TFSD,60,5,Practised conditional breakpoints
2026-11-25,Math,30,3,Reviewed exercises
```

Generate a report for TFSD and set a weekly target of two hours.

```bash
node dist/cli.js my-sessions.csv --course TFSD --weekly-goal 120
```

The summary counts two sessions and 105 minutes. The group for the week beginning Monday 23 November shows 15 minutes below goal. The weighted focus score is 4.57 out of 5.

Export the same report as machine-readable JSON.

```bash
node dist/cli.js my-sessions.csv --course TFSD --weekly-goal 120 --json --log-level info > report.json
```

The terminal reports that it wrote a report for two sessions and 105 minutes. `report.json` contains the report only. Open it and find `weeks[0].remainingMinutes`, which is `15`.

To see input validation in action, change the first date to `2026-11-31` and rerun the command. The tool reports an invalid calendar date and exits with status 1. Restore `2026-11-23` to use the example again.
