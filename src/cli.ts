#!/usr/bin/env node
import { writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { Command, Option } from 'commander';
import { readSessions } from './sessions.js';
import { makeReport, formatReport, type StudyReport } from './report.js';
import { createLogger, logLevels, type LogLevel } from './logging.js';

interface CliOptions {
  from?: string;
  until?: string;
  course?: string;
  weeklyGoal: string;
  json?: boolean;
  logLevel: LogLevel;
}

const writeLog = (line: string) => process.stderr.write(line);
let log = createLogger('off', writeLog);

function fail(level: 'error' | 'fatal', error: unknown): void {
  const message = error instanceof Error ? error.message : String(error);
  const context = level === 'fatal' ? 'Report aborted' : 'Input rejected';
  if (!log(level, `${context}: ${message}`)) writeLog(`Error: ${message}\n`);
  process.exitCode = 1;
}

async function runReport(file: string, flags: CliOptions): Promise<void> {
  log = createLogger(flags.logLevel, writeLog);
  log('debug', `Report options: format=${flags.json ? 'json' : 'text'}, ` +
    `date filter=${Boolean(flags.from || flags.until)}, course filter=${Boolean(flags.course)}, ` +
    `weekly goal=${flags.weeklyGoal} minutes`);

  let report: StudyReport;
  try {
    const csv = await readFile(file, 'utf8');
    log('trace', `Read ${Buffer.byteLength(csv)} bytes from the CSV input`);
    const sessions = readSessions(csv);
    log('debug', `Validated ${sessions.length} CSV records`);
    const weeklyGoal = /^\d+$/.test(flags.weeklyGoal) ? Number(flags.weeklyGoal) : NaN;
    report = makeReport(sessions, { ...flags, weeklyGoal });
  } catch (error) {
    fail('error', error);
    return;
  }

  if (report.sessions === 0) log('warn', 'No sessions match the selected filters');
  const output = flags.json ? JSON.stringify(report, null, 2) : formatReport(report);
  writeFileSync(process.stdout.fd, output + '\n');
  log('info', `Wrote a report for ${report.sessions} sessions and ${report.minutes} study minutes`);
}

try {
  const metadata = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8')) as { version: string };
  const program = new Command()
    .name('study-report')
    .description('Summarise study sessions from a CSV file')
    .version(metadata.version)
    .argument('<file>', 'CSV file to analyse')
    .option('--from <date>', 'First date to include, YYYY-MM-DD')
    .option('--until <date>', 'Last date to include, YYYY-MM-DD')
    .option('--course <name>', 'Only include this course (case sensitive)')
    .option('--weekly-goal <minutes>', 'Weekly target for the selected sessions', '600')
    .option('--json', 'Print the report as JSON')
    .addOption(new Option('--log-level <level>', 'Minimum level for logs on stderr').choices(logLevels).default('off'))
    .action(runReport);
  await program.parseAsync();
} catch (error) {
  fail('fatal', error);
}
