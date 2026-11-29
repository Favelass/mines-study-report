import { readFile, writeFile } from 'node:fs/promises';

const declarations = await readFile(new URL('../dist/reference-types/report.d.ts', import.meta.url), 'utf8');
const api = declarations.replace(/^import type [^\n]+\n|^import [^\n]+\n/, '').trimEnd();
const reference = [
  '# Study report API',
  '',
  'Generated from the TypeScript declarations and documentation comments in [`src/report.ts`](../src/report.ts).',
  'Regenerate with `npm run docs`.',
  '',
  '`Session` is the validated record type from [`src/sessions.ts`](../src/sessions.ts).',
  '',
  '```typescript',
  api,
  '```',
  ''
].join('\n');
await writeFile(new URL('../docs/reference.md', import.meta.url), reference);
