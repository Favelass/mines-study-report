export const logLevels = ['trace', 'debug', 'info', 'warn', 'error', 'fatal', 'off'] as const;
export type LogLevel = typeof logLevels[number];

export function createLogger(minimum: LogLevel, write: (line: string) => void) {
  return (level: Exclude<LogLevel, 'off'>, message: string): boolean => {
    if (logLevels.indexOf(level) < logLevels.indexOf(minimum)) return false;
    write(`[${level.toUpperCase()}] ${message}\n`);
    return true;
  };
}
