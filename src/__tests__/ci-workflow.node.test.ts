import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();

type YamlValue = string | number | boolean | null | YamlValue[] | YamlObject;
interface YamlObject {
  [key: string]: YamlValue;
}

interface YamlLine {
  lineNumber: number;
  indent: number;
  content: string;
}

function stripInlineComment(raw: string): string {
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    if (quote) {
      if (ch === quote && raw[i - 1] !== '\\') {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === '#' && (i === 0 || /\s/.test(raw[i - 1]))) {
      return raw.slice(0, i).trimEnd();
    }
  }
  return raw.trimEnd();
}

function parseScalar(raw: string): YamlValue {
  const value = raw.trim();
  if (value === '' || value === 'null' || value === '~') return null;
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (/^-?\d+$/.test(value)) return Number(value);

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }

  if (value.startsWith('[') && value.endsWith(']')) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => parseScalar(item));
  }

  return value;
}

function splitKeyValue(text: string, lineNumber: number): { key: string; rest: string } {
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      if (ch === quote && text[i - 1] !== '\\') {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ':' && (i === text.length - 1 || /\s/.test(text[i + 1]))) {
      const key = text.slice(0, i).trim().replace(/^['"]|['"]$/g, '');
      const rest = text.slice(i + 1).trim();
      return { key, rest };
    }
  }
  throw new Error(`Invalid YAML mapping entry at line ${lineNumber}: "${text}"`);
}

function parseWorkflowYaml(source: string): YamlObject {
  const lines: YamlLine[] = [];
  const rawLines = source.split(/\r?\n/);

  for (let i = 0; i < rawLines.length; i += 1) {
    const rawLine = rawLines[i];
    if (/^\t/.test(rawLine) || /^ *\t/.test(rawLine)) {
      throw new Error(`Tab indentation is not allowed in YAML (line ${i + 1})`);
    }
    const stripped = stripInlineComment(rawLine);
    if (!stripped.trim()) continue;
    const indent = stripped.length - stripped.trimStart().length;
    lines.push({ lineNumber: i + 1, indent, content: stripped.trimStart() });
  }

  let cursor = 0;

  function parseBlock(minIndent: number): YamlValue {
    if (cursor >= lines.length || lines[cursor].indent < minIndent) {
      return null;
    }
    if (lines[cursor].content.startsWith('- ') || lines[cursor].content === '-') {
      return parseSequence(lines[cursor].indent);
    }
    return parseMapping(lines[cursor].indent);
  }

  function parseSequence(seqIndent: number): YamlValue[] {
    const items: YamlValue[] = [];
    while (cursor < lines.length && lines[cursor].indent === seqIndent) {
      const line = lines[cursor];
      if (!(line.content.startsWith('- ') || line.content === '-')) {
        break;
      }
      const afterDash = line.content.slice(1).trim();
      cursor += 1;

      if (!afterDash) {
        items.push(parseBlock(seqIndent + 1));
        continue;
      }

      if (/^[^\s"'][^:]*:(?:\s|$)/.test(afterDash)) {
        const { key, rest } = splitKeyValue(afterDash, line.lineNumber);
        const itemObj: YamlObject = {};
        if (rest) {
          itemObj[key] = parseScalar(rest);
        } else if (cursor < lines.length && lines[cursor].indent > seqIndent + 2) {
          itemObj[key] = parseBlock(lines[cursor].indent);
        } else {
          itemObj[key] = null;
        }

        if (cursor < lines.length && lines[cursor].indent > seqIndent) {
          const nested = parseMapping(lines[cursor].indent);
          Object.assign(itemObj, nested);
        }
        items.push(itemObj);
      } else {
        items.push(parseScalar(afterDash));
      }
    }
    return items;
  }

  function parseMapping(mapIndent: number): YamlObject {
    const obj: YamlObject = {};
    while (cursor < lines.length && lines[cursor].indent === mapIndent) {
      const line = lines[cursor];
      if (line.content.startsWith('- ')) {
        break;
      }
      const { key, rest } = splitKeyValue(line.content, line.lineNumber);
      cursor += 1;

      if (rest) {
        obj[key] = parseScalar(rest);
      } else if (cursor < lines.length && lines[cursor].indent > mapIndent) {
        obj[key] = parseBlock(lines[cursor].indent);
      } else {
        obj[key] = null;
      }
    }
    return obj;
  }

  const root = parseBlock(0);
  if (!root || typeof root !== 'object' || Array.isArray(root)) {
    throw new Error('Workflow root must be a YAML mapping');
  }
  if (cursor !== lines.length) {
    throw new Error(`Unexpected trailing YAML at line ${lines[cursor].lineNumber}`);
  }
  return root;
}

interface WorkflowStep {
  name?: string;
  if?: string;
  uses?: string;
  run?: string;
  with?: Record<string, YamlValue>;
}

interface WorkflowJob {
  name?: string;
  needs?: string | string[];
  'runs-on'?: string;
  steps?: WorkflowStep[];
}

function readRepoFile(relativePath: string): string {
  const filePath = resolve(ROOT, relativePath);
  expect(existsSync(filePath), `${relativePath} must exist`).toBe(true);
  return readFileSync(filePath, 'utf-8');
}

describe('ADR-0003: Estrategia de testing y CI', () => {
  it('versions docs/adr/0003-estrategia-testing-y-ci.md following repo ADR conventions', () => {
    const adr = readRepoFile('docs/adr/0003-estrategia-testing-y-ci.md');

    expect(adr).toMatch(/^# Estrategia de testing en tres velocidades y CI con smoke E2E propio\r?\n/);
    expect(adr).toContain('## Considered Options');
    expect(adr).toContain('`happy-dom`');
    expect(adr).toContain('`node`');
    expect(adr).toContain('`verify-portfolio`');
    expect(adr).toContain('`paths-ignore`');
    expect(adr).toContain('`concurrency`');
    expect(adr).toContain('`i18n.test.ts`');
  });
});

describe('GitHub Actions CI workflow contract (.github/workflows/ci.yml)', () => {
  it('configures triggers without paths-ignore, read-only permissions, and PR-only concurrency cancellation', () => {
    const raw = readRepoFile('.github/workflows/ci.yml');
    expect(raw).not.toContain('paths-ignore');

    const workflow = parseWorkflowYaml(raw);
    expect(workflow.name).toBe('CI');

    const triggers = workflow.on as YamlObject;
    expect(triggers).toBeTruthy();

    const pushTrigger = triggers.push as YamlObject;
    expect(pushTrigger.branches).toEqual(['main']);
    expect(pushTrigger['paths-ignore']).toBeUndefined();
    expect(pushTrigger.paths).toBeUndefined();

    const prTrigger = triggers.pull_request as YamlObject;
    expect(prTrigger.branches).toEqual(['main']);
    expect(prTrigger['paths-ignore']).toBeUndefined();
    expect(prTrigger.paths).toBeUndefined();

    expect(Object.prototype.hasOwnProperty.call(triggers, 'workflow_dispatch')).toBe(true);

    const permissions = workflow.permissions as YamlObject;
    expect(permissions).toEqual({ contents: 'read' });

    const concurrency = workflow.concurrency as YamlObject;
    expect(String(concurrency.group)).toContain('pull_request');
    expect(String(concurrency.group)).toContain('github.event.pull_request.number');
    expect(String(concurrency.group)).toContain('github.ref');
    expect(concurrency['cancel-in-progress']).toBe("${{ github.event_name == 'pull_request' }}");
  });

  it('runs verify (typecheck, test & build) on Node 24 with npm cache and hands off dist/ to smoke-e2e', () => {
    const workflow = parseWorkflowYaml(readRepoFile('.github/workflows/ci.yml'));
    const jobs = workflow.jobs as Record<string, WorkflowJob>;

    expect(Object.keys(jobs)).toEqual(['verify', 'smoke-e2e']);

    const verifyJob = jobs.verify;
    expect(verifyJob.name).toBe('Verify (typecheck, test & build)');
    expect(verifyJob['runs-on']).toBe('ubuntu-latest');

    const verifySteps = verifyJob.steps ?? [];
    expect(verifySteps.some((step) => step.uses === 'actions/checkout@v4')).toBe(true);

    const verifyNodeStep = verifySteps.find((step) => step.uses === 'actions/setup-node@v4');
    expect(verifyNodeStep?.with).toEqual({ 'node-version': 24, cache: 'npm' });

    const verifyRunCommands = verifySteps.map((step) => step.run).filter(Boolean);
    expect(verifyRunCommands).toEqual([
      'npm ci',
      'npm run typecheck',
      'npm test',
      'npm run build',
    ]);

    const uploadDistStep = verifySteps.find((step) => step.uses === 'actions/upload-artifact@v4');
    expect(uploadDistStep?.with).toEqual({
      name: 'portfolio-dist',
      path: 'dist',
      'retention-days': 1,
      'if-no-files-found': 'error',
    });

    const e2eJob = jobs['smoke-e2e'];
    expect(e2eJob.name).toBe('Smoke E2E (Chromium)');
    expect(e2eJob.needs).toBe('verify');
    expect(e2eJob['runs-on']).toBe('ubuntu-latest');

    const e2eSteps = e2eJob.steps ?? [];
    expect(e2eSteps.some((step) => step.uses === 'actions/checkout@v4')).toBe(true);

    const e2eNodeStep = e2eSteps.find((step) => step.uses === 'actions/setup-node@v4');
    expect(e2eNodeStep?.with).toEqual({ 'node-version': 24, cache: 'npm' });

    const downloadDistStep = e2eSteps.find((step) => step.uses === 'actions/download-artifact@v4');
    expect(downloadDistStep?.with).toEqual({
      name: 'portfolio-dist',
      path: 'dist',
    });

    const e2eRunCommands = e2eSteps.map((step) => step.run).filter(Boolean);
    expect(e2eRunCommands).toContain('npm ci');
    const smokeCommand = e2eRunCommands.find((cmd) => String(cmd).includes('npm run test:e2e'));
    expect(smokeCommand).toBe(
      'npm run test:e2e -- --skip-build --out "${{ runner.temp }}/verify-portfolio-evidence"',
    );

    const uploadEvidenceStep = e2eSteps.find((step) => step.uses === 'actions/upload-artifact@v4');
    expect(uploadEvidenceStep?.if).toBe('failure()');
    expect(uploadEvidenceStep?.with).toEqual({
      name: 'smoke-e2e-evidence',
      path: '${{ runner.temp }}/verify-portfolio-evidence',
      'retention-days': 7,
      'if-no-files-found': 'warn',
    });
  });
});

describe('AGENTS.md verification cadence documentation', () => {
  it('preserves Agent skills verbatim and documents the three-speed verification matrix and CI jobs', () => {
    const agents = readRepoFile('AGENTS.md');

    // Existing ## Agent skills block must remain intact
    expect(agents).toContain('## Agent skills');
    expect(agents).toContain('See `docs/agents/issue-tracker.md`.');
    expect(agents).toContain('See `docs/agents/triage-labels.md`.');
    expect(agents).toContain('See `docs/agents/domain.md`.');

    // Verification commands and pointers
    expect(agents).toContain('npm run test:changed');
    expect(agents).toContain('npm run test:watch');
    expect(agents).toContain('npx vitest run --project node');
    expect(agents).toContain('npm run check');
    expect(agents).toContain('npm run test:e2e');
    expect(agents).toContain('.cursor/skills/verify-portfolio/SKILL.md');
    expect(agents).toContain('docs/adr/0003-estrategia-testing-y-ci.md');
    expect(agents).toContain('.github/workflows/ci.yml');

    // Stable CI job names and glossary terms
    expect(agents).toContain('Verify (typecheck, test & build)');
    expect(agents).toContain('Smoke E2E (Chromium)');
    expect(agents).toContain('Concealment');
    expect(agents).toContain('Teléfono');
    expect(agents).toContain('CV público');
  });
});
