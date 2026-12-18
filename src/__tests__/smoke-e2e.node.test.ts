import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  applyCdpLanguageOverride,
  buildBrowserArgs,
  filterUnexpectedFailedResponses,
  findBrowserExecutable,
  isExpectedLocalVercelAnalytics,
} from '../../.cursor/skills/verify-portfolio/scripts/control-portfolio.mjs';
import {
  executeWithLifecycle,
  parseSmokeArgs,
} from '../../.cursor/skills/verify-portfolio/scripts/smoke-e2e.mjs';

describe('verify-portfolio browser discovery and flags', () => {
  it('prefers VERIFY_BROWSER_PATH over platform defaults', () => {
    const existing = new Set([
      '/custom/bin/chromium-nightly',
      '/usr/bin/google-chrome',
    ]);

    const found = findBrowserExecutable({
      env: { VERIFY_BROWSER_PATH: '/custom/bin/chromium-nightly' },
      platform: 'linux',
      existsSync: (p) => existing.has(p),
      lookupOnPath: () => null,
    });

    expect(found).toBe('/custom/bin/chromium-nightly');
  });

  it('fails clearly when VERIFY_BROWSER_PATH does not exist instead of silently falling back', () => {
    const existing = new Set(['/usr/bin/google-chrome']);

    expect(() =>
      findBrowserExecutable({
        env: { VERIFY_BROWSER_PATH: '/missing/browser' },
        platform: 'linux',
        existsSync: (p) => existing.has(p),
        lookupOnPath: () => null,
      }),
    ).toThrow(/VERIFY_BROWSER_PATH/);
  });

  it('discovers Linux Chrome and Chromium via standard paths and PATH lookup', () => {
    const foundStandard = findBrowserExecutable({
      env: {},
      platform: 'linux',
      existsSync: (p) => p === '/usr/bin/google-chrome-stable',
      lookupOnPath: () => null,
    });
    expect(foundStandard).toBe('/usr/bin/google-chrome-stable');

    const foundOnPath = findBrowserExecutable({
      env: { PATH: '/opt/browsers/bin:/usr/local/bin' },
      platform: 'linux',
      existsSync: () => false,
      lookupOnPath: (cmd) => (cmd === 'chromium-browser' ? '/opt/browsers/bin/chromium-browser' : null),
    });
    expect(foundOnPath).toBe('/opt/browsers/bin/chromium-browser');
  });

  it('discovers Windows Edge and Chrome executables', () => {
    const foundEdge = findBrowserExecutable({
      env: {},
      platform: 'win32',
      existsSync: (p) => p === 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      lookupOnPath: () => null,
    });
    expect(foundEdge).toBe('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe');

    const foundChrome = findBrowserExecutable({
      env: {},
      platform: 'win32',
      existsSync: (p) => p === 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      lookupOnPath: () => null,
    });
    expect(foundChrome).toBe('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe');
  });

  it('throws a descriptive error when no Chromium/Edge binary is available', () => {
    expect(() =>
      findBrowserExecutable({
        env: {},
        platform: 'linux',
        existsSync: () => false,
        lookupOnPath: () => null,
      }),
    ).toThrow(/VERIFY_BROWSER_PATH/);
  });

  it('adds Linux/CI sandbox and shm flags on Linux or CI while keeping isolated profile and port', () => {
    const linuxArgs = buildBrowserArgs({
      cdpPort: 41234,
      profileDir: '/tmp/verify-profile',
      lang: 'es',
      width: 1440,
      height: 900,
      platform: 'linux',
      env: {},
    });

    expect(linuxArgs).toContain('--headless=new');
    expect(linuxArgs).toContain('--remote-debugging-port=41234');
    expect(linuxArgs).toContain('--remote-debugging-address=127.0.0.1');
    expect(linuxArgs).toContain('--user-data-dir=/tmp/verify-profile');
    expect(linuxArgs).toContain('--lang=es-AR');
    expect(linuxArgs).toContain('--accept-lang=es-AR');
    expect(linuxArgs).toContain('--no-sandbox');
    expect(linuxArgs).toContain('--disable-setuid-sandbox');
    expect(linuxArgs).toContain('--disable-dev-shm-usage');
    expect(linuxArgs.at(-1)).toBe('about:blank');

    const localWinArgs = buildBrowserArgs({
      cdpPort: 41234,
      profileDir: 'C:\\Temp\\verify-profile',
      lang: 'en',
      width: 1280,
      height: 720,
      platform: 'win32',
      env: {},
    });

    expect(localWinArgs).toContain('--lang=en-US');
    expect(localWinArgs).toContain('--accept-lang=en-US');
    expect(localWinArgs).toContain('--window-size=1280,720');
    expect(localWinArgs).not.toContain('--no-sandbox');
    expect(localWinArgs).not.toContain('--disable-dev-shm-usage');
  });

  it('overrides navigator acceptLanguage and locale via CDP for both ES and EN regardless of host OS locale', async () => {
    const calls: Array<{ method: string; params?: Record<string, unknown> }> = [];
    const fakeCdp = {
      async send(method: string, params?: Record<string, unknown>) {
        calls.push({ method, params });
        if (method === 'Browser.getVersion') {
          return { userAgent: 'HeadlessChrome/134.0.0.0' };
        }
        return {};
      },
    };

    await applyCdpLanguageOverride(fakeCdp, 'es');
    expect(calls).toEqual([
      { method: 'Browser.getVersion', params: undefined },
      {
        method: 'Emulation.setUserAgentOverride',
        params: { userAgent: 'HeadlessChrome/134.0.0.0', acceptLanguage: 'es-AR,es;q=0.9' },
      },
      { method: 'Emulation.setLocaleOverride', params: { locale: 'es-AR' } },
    ]);

    calls.length = 0;
    await applyCdpLanguageOverride(fakeCdp, 'en');
    expect(calls).toEqual([
      { method: 'Browser.getVersion', params: undefined },
      {
        method: 'Emulation.setUserAgentOverride',
        params: { userAgent: 'HeadlessChrome/134.0.0.0', acceptLanguage: 'en-US,en;q=0.9' },
      },
      { method: 'Emulation.setLocaleOverride', params: { locale: 'en-US' } },
    ]);
  });

  it('ignores only /_vercel/insights/script.js among HTTP >= 400 responses', () => {
    expect(isExpectedLocalVercelAnalytics('http://127.0.0.1:4173/_vercel/insights/script.js')).toBe(
      true,
    );
    expect(
      isExpectedLocalVercelAnalytics('http://127.0.0.1:4173/_vercel/insights/script.js?v=1'),
    ).toBe(true);
    expect(isExpectedLocalVercelAnalytics('http://127.0.0.1:4173/_vercel/insights/other.js')).toBe(
      false,
    );
    expect(isExpectedLocalVercelAnalytics('http://127.0.0.1:4173/Matias-Limina-CV.pdf')).toBe(
      false,
    );

    const unexpected = filterUnexpectedFailedResponses([
      {
        status: 404,
        url: 'http://127.0.0.1:4173/_vercel/insights/script.js',
        expectedLocalVercelAnalytics: true,
      },
      {
        status: 404,
        url: 'http://127.0.0.1:4173/og-en.png',
        expectedLocalVercelAnalytics: false,
      },
    ]);

    expect(unexpected).toHaveLength(1);
    expect(unexpected[0].url).toBe('http://127.0.0.1:4173/og-en.png');
  });
});

describe('smoke-e2e CLI parsing and lifecycle teardown', () => {
  it('defaults to building on demand and storing evidence outside the git tree', () => {
    const fakeTmp = path.resolve(os.tmpdir(), 'custom-tmp-root');
    const cfg = parseSmokeArgs([], {}, { tmpdir: fakeTmp, defaultRunId: 'smoke-test-1' });

    expect(cfg.skipBuild).toBe(false);
    expect(cfg.help).toBe(false);
    expect(cfg.runId).toBe('smoke-test-1');
    expect(cfg.evidenceDir).toBe(path.join(fakeTmp, 'verify-portfolio-evidence', 'smoke-test-1'));
    expect(cfg.evidenceDir.startsWith(process.cwd())).toBe(false);
  });

  it('supports --skip-build, --out, and VERIFY_EVIDENCE_DIR with CLI taking precedence over env', () => {
    const envDir = path.resolve(os.tmpdir(), 'from-env-evidence');
    const cliDir = path.resolve(os.tmpdir(), 'from-cli-evidence');

    const fromEnv = parseSmokeArgs(
      ['--skip-build'],
      { VERIFY_EVIDENCE_DIR: envDir },
      { defaultRunId: 'smoke-env' },
    );
    expect(fromEnv.skipBuild).toBe(true);
    expect(fromEnv.evidenceDir).toBe(envDir);

    const fromCli = parseSmokeArgs(
      ['--skip-build', '--out', cliDir, '--run', 'ci-job-42'],
      { VERIFY_EVIDENCE_DIR: envDir },
    );
    expect(fromCli.skipBuild).toBe(true);
    expect(fromCli.runId).toBe('ci-job-42');
    expect(fromCli.evidenceDir).toBe(cliDir);
  });

  it('rejects unknown flags and missing flag values cleanly', () => {
    expect(() => parseSmokeArgs(['--bogus-flag'], {})).toThrow(/Unknown option/);
    expect(() => parseSmokeArgs(['--out'], {})).toThrow(/--out/);
  });

  it('captures failure evidence, tears down only run PIDs, removes runDir, and preserves evidence on failure', async () => {
    const baseTemp = fs.mkdtempSync(path.join(os.tmpdir(), 'smoke-lifecycle-test-'));
    const runDir = path.join(baseTemp, 'run-profile');
    const evidenceDir = path.join(baseTemp, 'evidence');
    fs.mkdirSync(runDir, { recursive: true });
    fs.mkdirSync(evidenceDir, { recursive: true });

    const events: string[] = [];
    const killedPids: number[] = [];

    try {
      const result = await executeWithLifecycle({
        runId: 'fail-case',
        runDir,
        evidenceDir,
        async start(resources) {
          resources.serverPid = 41001;
          resources.browserPid = 41002;
          resources.cdp = {
            close() {
              events.push('cdp.close');
            },
          };
          events.push('start');
        },
        async run() {
          fs.writeFileSync(path.join(evidenceDir, '01-before-fail.png'), 'png-bytes');
          events.push('run');
          throw new Error('Synthetic assertion failure in step 3');
        },
        async captureFailure(_resources, err) {
          events.push('captureFailure');
          fs.writeFileSync(
            path.join(evidenceDir, '99-failure.meta.json'),
            JSON.stringify({ error: err instanceof Error ? err.message : String(err) }),
          );
        },
        async teardownPid(pid) {
          events.push(`kill:${pid}`);
          killedPids.push(pid);
          return true;
        },
        async removeRunDir(dir) {
          events.push('removeRunDir');
          fs.rmSync(dir, { recursive: true, force: true });
          return !fs.existsSync(dir);
        },
      });

      expect(result.ok).toBe(false);
      expect(result.error).toContain('Synthetic assertion failure in step 3');
      expect(result.cleanup).toEqual({
        killedBrowser: true,
        killedServer: true,
        removedRunDir: true,
      });
      expect(killedPids).toEqual([41002, 41001]);
      expect(events).toEqual([
        'start',
        'run',
        'captureFailure',
        'cdp.close',
        'kill:41002',
        'kill:41001',
        'removeRunDir',
      ]);
      expect(fs.existsSync(runDir)).toBe(false);
      expect(result.evidencePreserved).toBe(true);
      expect(result.evidenceFiles.sort()).toEqual(['01-before-fail.png', '99-failure.meta.json']);
    } finally {
      fs.rmSync(baseTemp, { recursive: true, force: true });
    }
  });

  it('tears down partially started resources when startup fails before browser finishes launching', async () => {
    const killedPids: number[] = [];
    const result = await executeWithLifecycle({
      runId: 'partial-start',
      runDir: '/tmp/never-created-run',
      evidenceDir: '/tmp/never-created-evidence',
      async start(resources) {
        resources.serverPid = 51001;
        // browserPid was never started
        throw new Error('Browser executable failed to start');
      },
      async run() {
        throw new Error('Should not reach run');
      },
      async teardownPid(pid) {
        killedPids.push(pid);
        return true;
      },
      async removeRunDir() {
        return true;
      },
      listEvidenceFiles() {
        return { exists: true, files: ['99-failure.meta.json'] };
      },
    });

    expect(result.ok).toBe(false);
    expect(result.error).toContain('Browser executable failed to start');
    expect(killedPids).toEqual([51001]);
    expect(result.cleanup).toEqual({
      killedBrowser: false,
      killedServer: true,
      removedRunDir: true,
    });
  });
});
