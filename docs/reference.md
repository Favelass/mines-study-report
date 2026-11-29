# Study report API

Generated from the TypeScript declarations and documentation comments in [`src/report.ts`](../src/report.ts).
Regenerate with `npm run docs`.

`Session` is the validated record type from [`src/sessions.ts`](../src/sessions.ts).

```typescript
/** Inclusive filters and the weekly target, measured in minutes. */
export interface ReportOptions {
    /** First date to include, written as YYYY-MM-DD. */
    from?: string;
    /** Last date to include, written as YYYY-MM-DD. */
    until?: string;
    /** Exact course name. Omit it to include all courses. */
    course?: string;
    /** Positive integer representing the target for each week. */
    weeklyGoal: number;
}
/** Totals for one course or one Monday-to-Sunday week. */
export interface Group {
    name: string;
    sessions: number;
    minutes: number;
    /** Focus score on a scale of 1 to 5, weighted by session duration. */
    averageFocus: number;
}
/** Totals, per-course groups and weekly progress for the selected sessions. */
export interface StudyReport {
    sessions: number;
    minutes: number;
    averageFocus: number;
    courses: Group[];
    /** Each name is a Monday date in UTC. Remaining minutes cannot be negative. */
    weeks: (Group & {
        remainingMinutes: number;
    })[];
}
/**
 * Return the Monday date for the containing week in UTC.
 * @param date - A valid ISO calendar date in YYYY-MM-DD form.
 */
export declare function weekStart(date: string): string;
/**
 * Filter sessions and calculate course and week totals without modifying the input.
 * @param sessions - Validated study sessions.
 * @param options - Inclusive filters and the weekly target.
 * @throws If a filter date is invalid, the range is reversed or the goal is invalid.
 */
export declare function makeReport(sessions: Session[], options: ReportOptions): StudyReport;
/**
 * Format an aggregated report for terminal output.
 * @param report - A study report returned by {@link makeReport}.
 * @returns Plain text, ready for the caller to append a trailing newline.
 */
export declare function formatReport(report: StudyReport): string;
```
