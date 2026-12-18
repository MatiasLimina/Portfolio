import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '../../../..');
export const RUNS_DIR = path.join(os.tmpdir(), 'verify-portfolio-runs');
export const EVIDENCE_ROOT = path.join(os.tmpdir(), 'verify-portfolio-evidence');
const LATEST_FILE = path.join(RUNS_DIR, 'latest.txt');

export const KEY_MAP = {
  Escape: { key: 'Escape', code: 'Escape', keyCode: 27 },
  Tab: { key: 'Tab', code: 'Tab', keyCode: 9 },
  Enter: { key: 'Enter', code: 'Enter', keyCode: 13 },
  Space: { key: ' ', code: 'Space', keyCode: 32, text: ' ' },
  ArrowLeft: { key: 'ArrowLeft', code: 'ArrowLeft', keyCode: 37 },
  ArrowUp: { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 },
  ArrowRight: { key: 'ArrowRight', code: 'ArrowRight', keyCode: 39 },
  ArrowDown: { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 },
  Home: { key: 'Home', code: 'Home', keyCode: 36 },
  End: { key: 'End', code: 'End', keyCode: 35 },
};

function fail(message, details) {
  const payload = details ? { ok: false, error: message, details } : { ok: false, error: message };
  console.error(JSON.stringify(payload, null, 2));
  process.exit(1);
}

function out(payload) {
  console.log(JSON.stringify(payload, null, 2));
}

function isTruthyCi(value) {
  if (typeof value !== 'string') return false;
  const normalized = value.trim().toLowerCase();
  return normalized !== '' && normalized !== '0' && normalized !== 'false';
}

export function isExpectedLocalVercelAnalytics(url) {
  if (typeof url !== 'string' || !url) return false;
  try {
    const parsed = new URL(url);
    return parsed.pathname === '/_vercel/insights/script.js';
  } catch {
    return url.split('?')[0].endsWith('/_vercel/insights/script.js');
  }
}

export function filterUnexpectedFailedResponses(responses) {
  return (responses || []).filter(
    (entry) => Number(entry?.status ?? 0) >= 400 && !isExpectedLocalVercelAnalytics(entry?.url ?? ''),
  );
}

export function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const eqIdx = token.indexOf('=');
      if (eqIdx !== -1) {
        flags[token.slice(2, eqIdx)] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (next === undefined || next.startsWith('--')) {
          flags[key] = true;
        } else {
          flags[key] = next;
          i += 1;
        }
      }
    } else {
      positionals.push(token);
    }
  }
  return { command: positionals[0] || '', args: positionals.slice(1), flags };
}

export function getGitSha() {
  const res = spawnSync('git', ['rev-parse', '--short', 'HEAD'], {
    cwd: REPO_ROOT,
    encoding: 'utf8',
  });
  return res.status === 0 ? res.stdout.trim() : 'unknown';
}

function isFileSafe(candidatePath, existsSync) {
  if (!existsSync(candidatePath)) return false;
  if (existsSync !== fs.existsSync) return true;
  try {
    return fs.statSync(candidatePath).isFile();
  } catch {
    return false;
  }
}

export function defaultLookupOnPath(commandName, options = {}) {
  const {
    env = process.env,
    platform = process.platform,
    existsSync = fs.existsSync,
  } = options;
  const rawPath = env.PATH ?? env.Path ?? '';
  const delimiter = platform === 'win32' ? ';' : ':';
  const joinPath = platform === 'win32' ? path.win32.join : path.posix.join;
  const dirs = rawPath
    .split(delimiter)
    .map((dir) => dir.trim().replace(/^"(.*)"$/, '$1'))
    .filter(Boolean);

  const names =
    platform === 'win32' && !commandName.toLowerCase().endsWith('.exe')
      ? [commandName, `${commandName}.exe`]
      : [commandName];

  for (const dir of dirs) {
    for (const name of names) {
      const candidate = joinPath(dir, name);
      if (isFileSafe(candidate, existsSync)) {
        return candidate;
      }
    }
  }

  if (existsSync === fs.existsSync && platform === process.platform) {
    const lookupTool = platform === 'win32' ? 'where' : 'which';
    const res = spawnSync(lookupTool, [commandName], { encoding: 'utf8' });
    if (res.status === 0 && res.stdout) {
      const firstLine = res.stdout
        .split(/\r?\n/)
        .map((line) => line.trim())
        .find(Boolean);
      if (firstLine && isFileSafe(firstLine, existsSync)) {
        return firstLine;
      }
    }
  }

  return null;
}

export function findBrowserExecutable(options = {}) {
  const {
    env = process.env,
    platform = process.platform,
    existsSync = fs.existsSync,
    lookupOnPath = defaultLookupOnPath,
  } = options;

  const override = typeof env.VERIFY_BROWSER_PATH === 'string' ? env.VERIFY_BROWSER_PATH.trim() : '';
  if (override) {
    if (isFileSafe(override, existsSync)) {
      return override;
    }
    if (!override.includes('/') && !override.includes('\\')) {
      const resolved = lookupOnPath(override, { env, platform, existsSync });
      if (resolved) {
        return resolved;
      }
    }
    const err = new Error(
      `VERIFY_BROWSER_PATH points to a non-existent browser executable: "${override}".`,
    );
    err.details = { envOverride: override };
    throw err;
  }

  let standardPaths = [];
  let pathCommands = [];

  if (platform === 'win32') {
    standardPaths = [
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    ];
    if (typeof env.LOCALAPPDATA === 'string' && env.LOCALAPPDATA.trim()) {
      const localAppData = env.LOCALAPPDATA.trim();
      standardPaths.push(
        path.win32.join(localAppData, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
        path.win32.join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      );
    }
    pathCommands = ['msedge.exe', 'chrome.exe', 'msedge', 'chrome'];
  } else if (platform === 'darwin') {
    standardPaths = [
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
    ];
    pathCommands = ['google-chrome', 'chromium', 'microsoft-edge'];
  } else {
    standardPaths = [
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/snap/bin/chromium',
      '/usr/bin/microsoft-edge',
      '/usr/bin/microsoft-edge-stable',
    ];
    pathCommands = [
      'google-chrome',
      'google-chrome-stable',
      'chromium',
      'chromium-browser',
      'microsoft-edge',
      'microsoft-edge-stable',
    ];
  }

  for (const candidate of standardPaths) {
    if (isFileSafe(candidate, existsSync)) {
      return candidate;
    }
  }

  for (const commandName of pathCommands) {
    const resolved = lookupOnPath(commandName, { env, platform, existsSync });
    if (resolved) {
      return resolved;
    }
  }

  const err = new Error(
    'No headless Chromium/Edge executable found. Set VERIFY_BROWSER_PATH to Edge, Chrome, or Chromium.',
  );
  err.details = { platform, checkedPaths: standardPaths, checkedPathCommands: pathCommands };
  throw err;
}

export function buildBrowserArgs({
  cdpPort,
  profileDir,
  lang = 'es',
  width = 1440,
  height = 900,
  platform = process.platform,
  env = process.env,
}) {
  const browserLang = lang === 'en' ? 'en-US' : 'es-AR';
  const args = [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    '--remote-debugging-address=127.0.0.1',
    `--user-data-dir=${profileDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-sync',
    '--disable-extensions',
    '--disable-gpu',
  ];

  if (platform === 'linux' || isTruthyCi(env.CI)) {
    args.push('--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage');
  }

  args.push(`--lang=${browserLang}`, `--accept-lang=${browserLang}`, `--window-size=${width},${height}`, 'about:blank');
  return args;
}

export function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      server.close(() => resolve(port));
    });
  });
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function isPidAlive(pid) {
  if (!pid || typeof pid !== 'number' || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return Boolean(err && err.code === 'EPERM');
  }
}

function sendPosixSignal(pid, signal) {
  try {
    process.kill(-pid, signal);
    return true;
  } catch {
    try {
      process.kill(pid, signal);
      return true;
    } catch {
      return false;
    }
  }
}

export function killPidTree(pid, signal = 'SIGTERM') {
  if (!pid || typeof pid !== 'number' || pid <= 0 || pid === process.pid) return false;
  if (!isPidAlive(pid)) return false;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' });
    return true;
  }
  return sendPosixSignal(pid, signal);
}

export async function terminatePidTree(pid, { graceMs = 1000 } = {}) {
  if (!pid || typeof pid !== 'number' || pid <= 0 || pid === process.pid) return false;
  if (!isPidAlive(pid)) return false;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' });
    return true;
  }

  sendPosixSignal(pid, 'SIGTERM');
  const deadline = Date.now() + graceMs;
  while (Date.now() < deadline && isPidAlive(pid)) {
    await sleep(50);
  }
  if (isPidAlive(pid)) {
    sendPosixSignal(pid, 'SIGKILL');
    await sleep(100);
  }
  return true;
}

export async function removeDirWithRetry(dirPath, { retries = 4, delayMs = 250 } = {}) {
  if (!dirPath || !fs.existsSync(dirPath)) return true;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      fs.rmSync(dirPath, { recursive: true, force: true });
      return true;
    } catch {
      if (attempt < retries) {
        await sleep(delayMs);
      }
    }
  }
  return !fs.existsSync(dirPath);
}

export function buildPortfolioBundle(cwd = REPO_ROOT) {
  const buildRes =
    process.platform === 'win32'
      ? spawnSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', 'npm run build'], {
          cwd,
          encoding: 'utf8',
        })
      : spawnSync('npm', ['run', 'build'], {
          cwd,
          encoding: 'utf8',
        });
  if (buildRes.status !== 0) {
    const err = new Error('`npm run build` failed before launching preview server.');
    err.details = {
      status: buildRes.status,
      stdout: buildRes.stdout,
      stderr: buildRes.stderr,
    };
    throw err;
  }
  return buildRes;
}

function resolveRunId(flags) {
  if (typeof flags.run === 'string' && flags.run.trim()) {
    return flags.run.trim();
  }
  if (fs.existsSync(LATEST_FILE)) {
    const latest = fs.readFileSync(LATEST_FILE, 'utf8').trim();
    if (latest) return latest;
  }
  fail('No active run specified and no latest run found. Pass --run <id> or run launch first.');
}

function statePathFor(runId) {
  return path.join(RUNS_DIR, runId, 'state.json');
}

function loadState(flags) {
  const runId = resolveRunId(flags);
  const file = statePathFor(runId);
  if (!fs.existsSync(file)) {
    fail(`Run state not found for run "${runId}".`, { stateFile: file });
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export async function waitForHttpReady(url, expectedSubstring, timeoutMs = 20000) {
  const deadline = Date.now() + timeoutMs;
  let lastError = 'timeout';
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, { redirect: 'follow' });
      const text = await res.text();
      if (res.ok && (!expectedSubstring || text.includes(expectedSubstring))) {
        return { status: res.status, length: text.length };
      }
      lastError = `HTTP ${res.status}`;
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
    await sleep(200);
  }
  throw new Error(`Timed out waiting for ${url} (${lastError})`);
}

export async function getPageTarget(cdpPort) {
  const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
  if (!res.ok) {
    throw new Error(`CDP /json/list returned HTTP ${res.status}`);
  }
  const targets = await res.json();
  const page = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
  if (page) return page;
  const created = await fetch(`http://127.0.0.1:${cdpPort}/json/new?about:blank`, { method: 'PUT' });
  if (!created.ok) {
    throw new Error(`CDP /json/new returned HTTP ${created.status}`);
  }
  return created.json();
}

export class CdpSession {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      const timer = setTimeout(() => {
        ws.close();
        reject(new Error(`Timed out connecting to CDP ${this.wsUrl}`));
      }, 10000);

      ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      });
      ws.addEventListener('error', (ev) => {
        clearTimeout(timer);
        reject(new Error(`CDP WebSocket error: ${ev.message || 'connection failed'}`));
      });
      ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(String(ev.data));
        if (msg.id && this.pending.has(msg.id)) {
          const entry = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          clearTimeout(entry.timer);
          if (msg.error) {
            entry.reject(new Error(`CDP ${entry.method}: ${msg.error.message}`));
          } else {
            entry.resolve(msg.result);
          }
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const fn of this.listeners.get(msg.method)) {
            fn(msg.params || {});
          }
        }
      });
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) {
      this.listeners.set(method, []);
    }
    this.listeners.get(method).push(fn);
  }

  off(method, fn) {
    const list = this.listeners.get(method);
    if (!list) return;
    const idx = list.indexOf(fn);
    if (idx !== -1) {
      list.splice(idx, 1);
    }
  }

  send(method, params = {}, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP ${method} timed out after ${timeoutMs}ms`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer, method });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evalJson(expression, awaitPromise = false) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise,
    });
    if (res.exceptionDetails) {
      throw new Error(
        res.exceptionDetails.exception?.description || res.exceptionDetails.text || 'Runtime error',
      );
    }
    return res.result?.value;
  }

  close() {
    if (this.ws && this.ws.readyState <= WebSocket.OPEN) {
      this.ws.close();
    }
  }
}

export async function openCdpSession(cdpPort) {
  const target = await getPageTarget(cdpPort);
  const cdp = new CdpSession(target.webSocketDebuggerUrl);
  await cdp.connect();
  const diagnostics = {
    consoleErrors: [],
    pageExceptions: [],
    failedResponses: [],
  };

  cdp.on('Runtime.consoleAPICalled', (p) => {
    if (p.type === 'error') {
      const text = (p.args || []).map((a) => a.value ?? a.description ?? '').join(' ').trim();
      diagnostics.consoleErrors.push(text);
    }
  });
  cdp.on('Runtime.exceptionThrown', (p) => {
    const d = p.exceptionDetails;
    diagnostics.pageExceptions.push(d?.exception?.description || d?.text || 'Uncaught exception');
  });
  cdp.on('Network.responseReceived', (p) => {
    const status = p.response?.status ?? 0;
    const url = p.response?.url ?? '';
    if (status >= 400) {
      diagnostics.failedResponses.push({
        status,
        url,
        expectedLocalVercelAnalytics: isExpectedLocalVercelAnalytics(url),
      });
    }
  });

  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('DOM.enable');
  await cdp.send('Accessibility.enable');
  await cdp.send('Network.enable');

  return { cdp, diagnostics };
}

export async function applyCdpLanguageOverride(cdp, lang = 'es') {
  const isEn = lang === 'en';
  const locale = isEn ? 'en-US' : 'es-AR';
  const acceptLanguage = isEn ? 'en-US,en;q=0.9' : 'es-AR,es;q=0.9';
  let userAgent = '';
  try {
    const version = await cdp.send('Browser.getVersion');
    userAgent = version?.userAgent || '';
  } catch {
    // Fallback to empty string if Browser.getVersion is unavailable
  }
  await cdp.send('Emulation.setUserAgentOverride', {
    userAgent,
    acceptLanguage,
  });
  try {
    await cdp.send('Emulation.setLocaleOverride', { locale });
  } catch {
    // Ignore if locale override is already set or unsupported
  }
}

export async function configureCdpViewportAndPermissions(
  cdp,
  { origin, width = 1440, height = 900, reducedMotion = false, lang },
) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width <= 640,
  });
  if (lang) {
    await applyCdpLanguageOverride(cdp, lang);
  }
  try {
    await cdp.send('Browser.grantPermissions', {
      origin,
      permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'],
    });
  } catch {
    // ignore if unsupported
  }
  for (const permName of ['clipboard-read', 'clipboard-write']) {
    try {
      await cdp.send('Browser.setPermission', {
        origin,
        permission: { name: permName, allowWithoutSanitization: true },
        setting: 'granted',
      });
    } catch {
      // ignore if unsupported
    }
  }
  if (reducedMotion) {
    await cdp.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
  }
}

export async function withCdp(state, fn) {
  const { cdp, diagnostics } = await openCdpSession(state.cdpPort);
  try {
    if (state.lang) {
      await applyCdpLanguageOverride(cdp, state.lang);
    }
    return await fn(cdp, diagnostics);
  } finally {
    cdp.close();
  }
}

export function normalizeText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

export function formatAxTree(nodes) {
  const byId = new Map(nodes.map((n) => [n.nodeId, n]));
  const lines = [];

  function readProp(node, propName) {
    const found = (node.properties || []).find((p) => p.name === propName);
    return found ? found.value?.value : undefined;
  }

  function visit(nodeId, depth) {
    const node = byId.get(nodeId);
    if (!node) return;
    const role = node.role?.value || '';
    const name = normalizeText(node.name?.value || '');
    const skipRoles = new Set(['none', 'InlineTextBox', 'generic', 'StaticText']);
    const isRelevant = !node.ignored && role && !skipRoles.has(role);

    let nextDepth = depth;
    if (isRelevant) {
      const attrs = [];
      for (const prop of ['pressed', 'selected', 'expanded', 'disabled', 'focused', 'level', 'live']) {
        const v = readProp(node, prop);
        if (v !== undefined && v !== false && v !== '') {
          attrs.push(`${prop}=${v}`);
        }
      }
      const indent = '  '.repeat(depth);
      const namePart = name ? ` "${name}"` : '';
      const attrPart = attrs.length ? ` [${attrs.join(', ')}]` : '';
      lines.push(`${indent}- ${role}${namePart}${attrPart}`);
      nextDepth = depth + 1;
    }

    for (const childId of node.childIds || []) {
      visit(childId, nextDepth);
    }
  }

  if (nodes.length > 0) {
    visit(nodes[0].nodeId, 0);
  }
  return lines.join('\n') + '\n';
}

export async function openUrlWithCdp(
  cdp,
  baseUrl,
  targetPath = '/',
  {
    clearStorage = false,
    reducedMotion = false,
    noReducedMotion = false,
    waitForFonts = true,
  } = {},
) {
  const targetUrl = /^https?:\/\//i.test(targetPath)
    ? targetPath
    : `${baseUrl}${targetPath.startsWith('/') ? targetPath : `/${targetPath}`}`;

  if (reducedMotion) {
    await cdp.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
  } else if (noReducedMotion) {
    await cdp.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
    });
  }

  if (clearStorage) {
    await cdp.send('Storage.clearDataForOrigin', {
      origin: baseUrl,
      storageTypes: 'local_storage,session_storage',
    });
  }

  let onLoad;
  const loadDone = new Promise((resolve) => {
    onLoad = () => resolve();
    cdp.on('Page.loadEventFired', onLoad);
  });

  await cdp.send('Page.navigate', { url: targetUrl });
  await Promise.race([loadDone, sleep(8000)]);
  cdp.off('Page.loadEventFired', onLoad);

  await cdp.evalJson(
    `(async () => {
      const start = Date.now();
      while (Date.now() - start < 4000) {
        const root = document.getElementById('root');
        if (root && root.children.length > 0) break;
        await new Promise((r) => setTimeout(r, 20));
      }
      if (${JSON.stringify(Boolean(waitForFonts))} && document.fonts && document.fonts.ready) {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
      }
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return true;
    })()`,
    true,
  );

  return cdp.evalJson(`({
    href: location.href,
    title: document.title,
    htmlLang: document.documentElement.lang,
    htmlClasses: Array.from(document.documentElement.classList),
    concealmentHidden: Boolean(document.getElementById('concealment')?.hidden),
    pageInert: Boolean(document.querySelector('.page-inert-root')?.inert),
    hasReplayButton: Boolean(document.querySelector('.js-replay')),
    localStorage: {
      'ml-lang': localStorage.getItem('ml-lang'),
      'ml-revealed': localStorage.getItem('ml-revealed'),
    },
    activeElement: document.activeElement
      ? {
          tag: document.activeElement.tagName.toLowerCase(),
          id: document.activeElement.id || null,
          text: ['body', 'html', 'main'].includes(document.activeElement.tagName.toLowerCase())
            ? null
            : (document.activeElement.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 120),
        }
      : null,
  })`);
}

export async function clickTargetWithCdp(
  cdp,
  { role = '', name = '', selector = '', nth = 0, contains = false },
) {
  const normalizedName = normalizeText(name);
  if (!selector && (!role || !normalizedName)) {
    throw new Error('click requires either (--role <role> --name <name>) or (--selector <css>).');
  }

  let targetObjectId = null;
  let matchedRole = role;
  let matchedName = normalizedName;

  if (selector) {
    const res = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const els = Array.from(document.querySelectorAll(${JSON.stringify(selector)}));
        return els[${nth}] || null;
      })()`,
      returnByValue: false,
    });
    if (!res.result?.objectId) {
      throw new Error(`No element matched selector "${selector}" at index ${nth}.`);
    }
    targetObjectId = res.result.objectId;
  } else {
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    const candidates = nodes.filter((n) => {
      if (n.ignored || !n.backendDOMNodeId) return false;
      const r = (n.role?.value || '').toLowerCase();
      const nm = normalizeText(n.name?.value || '');
      if (r !== role.toLowerCase()) return false;
      return contains ? nm.includes(normalizedName) : nm === normalizedName;
    });

    const visibleMatches = [];
    for (const cand of candidates) {
      try {
        const resolved = await cdp.send('DOM.resolveNode', {
          backendNodeId: cand.backendDOMNodeId,
        });
        if (!resolved.object?.objectId) continue;
        const vis = await cdp.send('Runtime.callFunctionOn', {
          objectId: resolved.object.objectId,
          functionDeclaration: `function() {
            const el = this.nodeType === 1 ? this : this.parentElement;
            if (!el) return false;
            if (el.closest('[hidden], [inert]')) return false;
            const style = getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden') return false;
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
          }`,
          returnByValue: true,
        });
        if (vis.result?.value === true) {
          visibleMatches.push({ objectId: resolved.object.objectId, node: cand });
        }
      } catch {
        // stale or detached node
      }
    }

    if (visibleMatches.length === 0) {
      const sample = nodes
        .filter((n) => !n.ignored && (n.role?.value || '').toLowerCase() === role.toLowerCase())
        .map((n) => normalizeText(n.name?.value || ''))
        .filter(Boolean)
        .slice(0, 20);
      const err = new Error(`No visible element found with role="${role}" name="${normalizedName}".`);
      err.details = { availableForRole: sample };
      throw err;
    }

    const picked = visibleMatches[nth];
    if (!picked) {
      throw new Error(
        `Found ${visibleMatches.length} visible matches for role="${role}" name="${normalizedName}", but --nth ${nth} is out of range.`,
      );
    }
    targetObjectId = picked.objectId;
    matchedRole = picked.node.role?.value || role;
    matchedName = normalizeText(picked.node.name?.value || normalizedName);
  }

  const box = await cdp.send('Runtime.callFunctionOn', {
    objectId: targetObjectId,
    functionDeclaration: `function() {
      const el = this.nodeType === 1 ? this : this.parentElement;
      el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      const rect = el.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        width: rect.width,
        height: rect.height,
      };
    }`,
    returnByValue: true,
  });

  const coords = box.result?.value;
  if (!coords || !Number.isFinite(coords.x) || !Number.isFinite(coords.y)) {
    throw new Error('Failed to compute bounding box for target element.');
  }

  await cdp.send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: coords.x,
    y: coords.y,
  });
  await cdp.send('Input.dispatchMouseEvent', {
    type: 'mousePressed',
    x: coords.x,
    y: coords.y,
    button: 'left',
    clickCount: 1,
  });
  await cdp.send('Input.dispatchMouseEvent', {
    type: 'mouseReleased',
    x: coords.x,
    y: coords.y,
    button: 'left',
    clickCount: 1,
  });

  await cdp.evalJson(
    `new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))`,
    true,
  );

  const postState = await cdp.send('Runtime.callFunctionOn', {
    objectId: targetObjectId,
    functionDeclaration: `function() {
      const el = this.nodeType === 1 ? this : this.parentElement;
      return {
        connected: el.isConnected,
        ariaPressed: el.getAttribute('aria-pressed'),
        ariaSelected: el.getAttribute('aria-selected'),
        ariaExpanded: el.getAttribute('aria-expanded'),
        href: el.getAttribute('href'),
        activeElement: document.activeElement
          ? {
              tag: document.activeElement.tagName.toLowerCase(),
              id: document.activeElement.id || null,
              role: document.activeElement.getAttribute('role'),
              text: ['body', 'html', 'main'].includes(document.activeElement.tagName.toLowerCase())
                ? null
                : (document.activeElement.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 120),
            }
          : null,
      };
    }`,
    returnByValue: true,
  });

  return {
    clicked: { role: matchedRole, name: matchedName, selector: selector || null, nth },
    state: postState.result?.value,
  };
}

export async function pressKeyWithCdp(cdp, keyName) {
  const def = KEY_MAP[keyName];
  if (!def) {
    throw new Error(`Unsupported --key "${keyName}". Supported: ${Object.keys(KEY_MAP).join(', ')}.`);
  }

  await cdp.send('Input.dispatchKeyEvent', {
    type: 'rawKeyDown',
    key: def.key,
    code: def.code,
    windowsVirtualKeyCode: def.keyCode,
    nativeVirtualKeyCode: def.keyCode,
    text: def.text || '',
  });
  await cdp.send('Input.dispatchKeyEvent', {
    type: 'keyUp',
    key: def.key,
    code: def.code,
    windowsVirtualKeyCode: def.keyCode,
    nativeVirtualKeyCode: def.keyCode,
  });

  await cdp.evalJson(
    `new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))`,
    true,
  );

  return cdp.evalJson(`({
    concealmentHidden: Boolean(document.getElementById('concealment')?.hidden),
    pageInert: Boolean(document.querySelector('.page-inert-root')?.inert),
    activeElement: document.activeElement
      ? {
          tag: document.activeElement.tagName.toLowerCase(),
          id: document.activeElement.id || null,
          role: document.activeElement.getAttribute('role'),
          ariaLabel: document.activeElement.getAttribute('aria-label'),
          ariaPressed: document.activeElement.getAttribute('aria-pressed'),
          ariaSelected: document.activeElement.getAttribute('aria-selected'),
          text: ['body', 'html', 'main'].includes(document.activeElement.tagName.toLowerCase())
            ? null
            : (document.activeElement.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 120),
        }
      : null,
  })`);
}

export async function inspectDomState(cdp, origin) {
  try {
    await cdp.send('Page.bringToFront');
    await cdp.send('Browser.setPermission', {
      origin,
      permission: { name: 'clipboard-read', allowWithoutSanitization: true },
      setting: 'granted',
    });
  } catch {
    // ignore if unsupported
  }

  return cdp.evalJson(
    `(async () => {
      const meta = (sel) => document.querySelector(sel)?.getAttribute('content') ?? null;
      let clipboard = null;
      try {
        clipboard = await navigator.clipboard.readText();
      } catch (err) {
        clipboard = { error: err instanceof Error ? err.message : String(err) };
      }
      const activeTabEl = document.querySelector('[role="tab"][aria-selected="true"]');
      const pressedFlows = Array.from(document.querySelectorAll('.phone-flows button[aria-pressed="true"]'))
        .map((b) => (b.textContent || '').trim());
      const visibleAgregarView = Array.from(document.querySelectorAll('#scr-agregar .cal-view'))
        .find((el) => !el.hidden)?.getAttribute('data-view') ?? null;
      const pressedCaps = Array.from(document.querySelectorAll('.cap-btn[aria-pressed="true"]'))
        .map((b) => (b.textContent || '').trim());
      const trendDay = document.querySelector('.cal-trend-day')?.textContent?.trim() ?? null;
      const trendVal = document.querySelector('.cal-trend-val')?.textContent?.trim() ?? null;
      const copyNotes = Array.from(document.querySelectorAll('.copy-note'))
        .map((el) => (el.textContent || '').trim())
        .filter(Boolean);
      const bodyText = document.body.innerText || '';
      const allHrefs = Array.from(document.querySelectorAll('a[href]')).map((a) => a.getAttribute('href'));
      return {
        ok: true,
        href: location.href,
        title: document.title,
        htmlLang: document.documentElement.lang,
        htmlClasses: Array.from(document.documentElement.classList),
        concealment: {
          hidden: Boolean(document.getElementById('concealment')?.hidden),
          pageInert: Boolean(document.querySelector('.page-inert-root')?.inert),
          hasReplayButton: Boolean(document.querySelector('.js-replay')),
          hasReplayCopy: /repetir revelaci[oó]n|replay reveal/i.test(bodyText),
          replayNote: document.getElementById('replay-note')?.textContent?.trim() || '',
        },
        localStorage: {
          'ml-lang': localStorage.getItem('ml-lang'),
          'ml-revealed': localStorage.getItem('ml-revealed'),
        },
        meta: {
          description: meta('meta[name="description"]'),
          ogLocale: meta('meta[property="og:locale"]'),
          ogImage: meta('meta[property="og:image"]'),
          twitterImage: meta('meta[name="twitter:image"]'),
        },
        phone: {
          activeTabId: activeTabEl?.id ?? null,
          activeTabLabel: activeTabEl?.textContent?.trim() ?? null,
          pressedFlows,
          visibleAgregarView,
          moreMenuOpen: document.getElementById('cal-more-menu') ? !document.getElementById('cal-more-menu').hidden : false,
          pressedCapabilities: pressedCaps,
          trendReadout: { day: trendDay, value: trendVal },
          trendLiveRegion: document.getElementById('trend-readout')?.textContent?.trim() || '',
          phoneLangAttr: document.querySelector('.cal-phone')?.getAttribute('lang') ?? null,
        },
        contact: {
          copyStatusLive: document.getElementById('copy-status')?.textContent?.trim() || '',
          visibleCopyNotes: copyNotes,
          clipboard,
          cvHref: document.querySelector('a.cv-btn')?.getAttribute('href') ?? null,
          cvDownload: document.querySelector('a.cv-btn')?.getAttribute('download') ?? null,
        },
        adr0002Check: {
          linksToPrivateAppCaloriasRepo: allHrefs.filter((h) =>
            /github\\.com\\/.*(?:calor|AppCaloriasPersonal|BaseDeDatos2|Integrador_Prog2)/i.test(h || ''),
          ),
          telLinks: allHrefs.filter((h) => /^tel:/i.test(h || '')),
          hasPhoneNumberPattern: /(?:\\+54\\b|\\b261[-\\s]?\\d{3})/.test(bodyText),
        },
      };
    })()`,
    true,
  );
}

export async function checkAssetOverHttp(baseUrl, assetPath) {
  const targetUrl = `${baseUrl}${assetPath.startsWith('/') ? assetPath : `/${assetPath}`}`;
  const res = await fetch(targetUrl);
  const buf = Buffer.from(await res.arrayBuffer());
  const contentType = res.headers.get('content-type') || '';
  const magic = buf.subarray(0, 8).toString('latin1');
  const summary = {
    ok: res.ok,
    url: targetUrl,
    status: res.status,
    contentType,
    bytes: buf.length,
    isPdf: buf.subarray(0, 5).toString('ascii') === '%PDF-',
    isPng:
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47,
    magicPreview: magic.replace(/[^\x20-\x7e]/g, '.'),
  };

  if (contentType.includes('text/html')) {
    const html = buf.toString('utf8');
    const matchAttr = (re) => (html.match(re) || [])[1] ?? null;
    summary.html = {
      lang: matchAttr(/<html[^>]*\blang=["']([^"']+)["']/i),
      ogLocale: matchAttr(/<meta[^>]*property=["']og:locale["'][^>]*content=["']([^"']+)["']/i),
      ogImage: matchAttr(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i),
      hasNoscriptFallback: /<noscript>[\s\S]*Matías Limina[\s\S]*<\/noscript>/i.test(html),
    };
  }

  return summary;
}

export async function captureSnapshotWithCdp(
  cdp,
  {
    outDir,
    label,
    runId,
    mode = 'preview',
    gitSha = getGitSha(),
    fullPage = false,
    diagnostics = { consoleErrors: [], pageExceptions: [], failedResponses: [] },
    extraMeta = {},
  },
) {
  fs.mkdirSync(outDir, { recursive: true });
  const safeLabel = label.replace(/[^a-zA-Z0-9._-]+/g, '-');
  const ariaPath = path.join(outDir, `${safeLabel}.aria.txt`);
  const pngPath = path.join(outDir, `${safeLabel}.png`);
  const metaPath = path.join(outDir, `${safeLabel}.meta.json`);

  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  fs.writeFileSync(ariaPath, formatAxTree(nodes), 'utf8');

  const shot = await cdp.send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: Boolean(fullPage),
  });
  fs.writeFileSync(pngPath, Buffer.from(shot.data, 'base64'));

  const pageInfo = await cdp.evalJson(`({
    href: location.href,
    title: document.title,
    htmlLang: document.documentElement.lang,
    localStorage: {
      'ml-lang': localStorage.getItem('ml-lang'),
      'ml-revealed': localStorage.getItem('ml-revealed'),
    },
    concealmentHidden: Boolean(document.getElementById('concealment')?.hidden),
  })`);

  const meta = {
    capturedAt: new Date().toISOString(),
    runId,
    mode,
    gitSha,
    label: safeLabel,
    fullPage: Boolean(fullPage),
    page: pageInfo,
    diagnostics: {
      consoleErrors: [...diagnostics.consoleErrors],
      pageExceptions: [...diagnostics.pageExceptions],
      failedResponses: [...diagnostics.failedResponses],
    },
    ...extraMeta,
  };

  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2), 'utf8');

  return {
    ok: true,
    evidenceDir: outDir,
    ariaPath,
    pngPath,
    metaPath,
    page: pageInfo,
  };
}

async function startInstance(flags, { foreground }) {
  const mode = flags.mode === 'dev' ? 'dev' : 'preview';
  const lang = flags.lang === 'en' ? 'en' : 'es';
  const runId =
    typeof flags.run === 'string' && flags.run.trim()
      ? flags.run.trim()
      : `run-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  const viewportRaw = typeof flags.viewport === 'string' ? flags.viewport : '1440x900';
  const [vpW, vpH] = viewportRaw.split('x').map((n) => Number.parseInt(n, 10));
  if (!Number.isFinite(vpW) || !Number.isFinite(vpH)) {
    fail(`Invalid --viewport "${viewportRaw}". Expected WxH such as 1440x900.`);
  }

  const runDir = path.join(RUNS_DIR, runId);
  const profileDir = path.join(runDir, 'profile');
  const evidenceDir =
    typeof flags.out === 'string' && flags.out.trim()
      ? path.resolve(flags.out.trim())
      : path.join(EVIDENCE_ROOT, runId);

  fs.mkdirSync(profileDir, { recursive: true });
  fs.mkdirSync(evidenceDir, { recursive: true });

  const viteBin = path.join(REPO_ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!fs.existsSync(viteBin)) {
    fail('Vite binary missing in node_modules. Run `npm install` first.', { viteBin });
  }

  if (mode === 'preview' && flags.build) {
    try {
      buildPortfolioBundle(REPO_ROOT);
    } catch (err) {
      fail(err instanceof Error ? err.message : String(err), err?.details);
    }
  } else if (mode === 'preview' && !fs.existsSync(path.join(REPO_ROOT, 'dist', 'index.html'))) {
    fail('dist/index.html missing. Run `npm run build` first (or pass `--build`).');
  }

  const appPort = flags.port ? Number.parseInt(String(flags.port), 10) : await getFreePort();
  const cdpPort = flags['cdp-port'] ? Number.parseInt(String(flags['cdp-port']), 10) : await getFreePort();
  let browserPath;
  try {
    browserPath = findBrowserExecutable();
  } catch (err) {
    fail(err instanceof Error ? err.message : String(err), err?.details);
  }

  const serverLogPath = path.join(runDir, 'server.log');
  const browserLogPath = path.join(runDir, 'browser.log');
  const serverOut = fs.openSync(serverLogPath, 'a');
  const browserOut = fs.openSync(browserLogPath, 'a');

  const viteArgs =
    mode === 'preview'
      ? [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(appPort), '--strictPort']
      : [viteBin, '--host', '127.0.0.1', '--port', String(appPort), '--strictPort'];

  // On POSIX, always detach children into their own process groups so -pid tree kills never touch parent.
  const spawnOpts = (fd) => ({
    cwd: REPO_ROOT,
    detached: process.platform !== 'win32' || !foreground,
    stdio: ['ignore', fd, fd],
    windowsHide: true,
  });

  const serverChild = spawn(process.execPath, viteArgs, spawnOpts(serverOut));
  if (!foreground) serverChild.unref();
  fs.closeSync(serverOut);

  const browserArgs = buildBrowserArgs({
    cdpPort,
    profileDir,
    lang,
    width: vpW,
    height: vpH,
  });

  const browserChild = spawn(browserPath, browserArgs, spawnOpts(browserOut));
  if (!foreground) browserChild.unref();
  fs.closeSync(browserOut);

  const baseUrl = `http://127.0.0.1:${appPort}`;
  const state = {
    runId,
    mode,
    url: baseUrl,
    appPort,
    cdpPort,
    lang,
    viewport: { width: vpW, height: vpH },
    supervisorPid: foreground ? process.pid : null,
    serverPid: serverChild.pid,
    browserPid: browserChild.pid,
    browserPath,
    runDir,
    profileDir,
    evidenceDir,
    gitSha: getGitSha(),
    startedAt: new Date().toISOString(),
  };

  try {
    await waitForHttpReady(`${baseUrl}/`, 'Matías Limina', 20000);
    await waitForHttpReady(`http://127.0.0.1:${cdpPort}/json/version`, 'Browser', 20000);
    await withCdp(state, async (cdp) => {
      await configureCdpViewportAndPermissions(cdp, {
        origin: baseUrl,
        width: vpW,
        height: vpH,
        reducedMotion: Boolean(flags['reduced-motion']),
      });
    });
  } catch (err) {
    await terminatePidTree(browserChild.pid);
    await terminatePidTree(serverChild.pid);
    fail(`Startup health check failed: ${err instanceof Error ? err.message : String(err)}`, {
      serverLogPath,
      browserLogPath,
    });
  }

  fs.writeFileSync(statePathFor(runId), JSON.stringify(state, null, 2), 'utf8');
  fs.writeFileSync(LATEST_FILE, runId, 'utf8');

  const readyPayload = {
    ok: true,
    ready: true,
    runId,
    mode,
    url: baseUrl,
    cdpPort,
    supervisorPid: state.supervisorPid,
    serverPid: state.serverPid,
    browserPid: state.browserPid,
    evidenceDir,
    gitSha: state.gitSha,
  };

  if (!foreground) {
    out(readyPayload);
    return;
  }

  console.log(`VERIFY_PORTFOLIO_READY ${JSON.stringify(readyPayload)}`);

  const stopFile = path.join(runDir, 'stop.flag');
  let shuttingDown = false;
  const shutdown = async (exitCode = 0) => {
    if (shuttingDown) return;
    shuttingDown = true;
    await terminatePidTree(state.browserPid);
    await terminatePidTree(state.serverPid);
    process.exit(exitCode);
  };

  process.on('SIGINT', () => {
    void shutdown(0);
  });
  process.on('SIGTERM', () => {
    void shutdown(0);
  });

  const timer = setInterval(() => {
    if (fs.existsSync(stopFile)) {
      clearInterval(timer);
      void shutdown(0);
    }
    if (!isPidAlive(state.serverPid) || !isPidAlive(state.browserPid)) {
      clearInterval(timer);
      void shutdown(1);
    }
  }, 250);
}

async function cmdLaunch(flags) {
  await startInstance(flags, { foreground: false });
}

async function cmdServe(flags) {
  await startInstance(flags, { foreground: true });
}

async function cmdDoctor(flags) {
  const state = loadState(flags);
  const checks = {
    serverAlive: isPidAlive(state.serverPid),
    browserAlive: isPidAlive(state.browserPid),
    httpRootOk: false,
    cvPdfOk: false,
    cdpOk: false,
    gitShaMatches: getGitSha() === state.gitSha,
  };

  let httpStatus = null;
  let cvContentType = null;
  let cdpBrowser = null;
  let pageSummary = null;

  try {
    const rootRes = await fetch(`${state.url}/`);
    httpStatus = rootRes.status;
    const html = await rootRes.text();
    checks.httpRootOk = rootRes.ok && html.includes('Matías Limina');
  } catch {
    checks.httpRootOk = false;
  }

  try {
    const cvRes = await fetch(`${state.url}/Matias-Limina-CV.pdf`, { method: 'HEAD' });
    cvContentType = cvRes.headers.get('content-type');
    checks.cvPdfOk = cvRes.ok && Boolean(cvContentType && cvContentType.includes('pdf'));
  } catch {
    checks.cvPdfOk = false;
  }

  try {
    const verRes = await fetch(`http://127.0.0.1:${state.cdpPort}/json/version`);
    if (verRes.ok) {
      const ver = await verRes.json();
      cdpBrowser = ver.Browser;
      checks.cdpOk = true;
    }
    if (checks.cdpOk) {
      pageSummary = await withCdp(state, async (cdp) =>
        cdp.evalJson(`({
          href: location.href,
          title: document.title,
          lang: document.documentElement.lang,
          hasReplayButton: Boolean(document.querySelector('.js-replay')),
        })`),
      );
    }
  } catch {
    checks.cdpOk = false;
  }

  const healthy = Object.values(checks).every(Boolean);
  const report = {
    ok: healthy,
    runId: state.runId,
    mode: state.mode,
    url: state.url,
    gitSha: state.gitSha,
    currentGitSha: getGitSha(),
    evidenceDir: state.evidenceDir,
    httpStatus,
    cvContentType,
    cdpBrowser,
    page: pageSummary,
    checks,
  };
  if (!healthy) {
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
  out(report);
}

async function cmdOpen(args, flags) {
  const state = loadState(flags);
  const targetPath = args[0] || '/';
  const result = await withCdp(state, async (cdp, diagnostics) => {
    const summary = await openUrlWithCdp(cdp, state.url, targetPath, {
      clearStorage: Boolean(flags['clear-storage']),
      reducedMotion: Boolean(flags['reduced-motion']),
      noReducedMotion: Boolean(flags['no-reduced-motion']),
    });
    return { ok: true, ...summary, diagnostics };
  });

  out(result);
}

async function cmdClick(flags) {
  const state = loadState(flags);
  const role = typeof flags.role === 'string' ? flags.role.trim() : '';
  const name = typeof flags.name === 'string' ? flags.name : '';
  const selector = typeof flags.selector === 'string' ? flags.selector.trim() : '';
  const nth = flags.nth !== undefined ? Number.parseInt(String(flags.nth), 10) : 0;
  const contains = Boolean(flags.contains);

  try {
    const result = await withCdp(state, async (cdp, diagnostics) => {
      const clicked = await clickTargetWithCdp(cdp, { role, name, selector, nth, contains });
      return { ok: true, ...clicked, diagnostics };
    });
    out(result);
  } catch (err) {
    fail(err instanceof Error ? err.message : String(err), err?.details);
  }
}

async function cmdPress(flags) {
  const state = loadState(flags);
  const keyName = typeof flags.key === 'string' ? flags.key : '';
  try {
    const result = await withCdp(state, async (cdp, diagnostics) => {
      const focusState = await pressKeyWithCdp(cdp, keyName);
      return { ok: true, key: keyName, ...focusState, diagnostics };
    });
    out(result);
  } catch (err) {
    fail(err instanceof Error ? err.message : String(err), err?.details);
  }
}

async function cmdWaitConcealment(flags) {
  const state = loadState(flags);
  const timeoutMs = flags.timeout ? Number.parseInt(String(flags.timeout), 10) : 4000;

  const result = await withCdp(state, async (cdp) =>
    cdp.evalJson(
      `(async () => {
        const start = Date.now();
        while (Date.now() - start < ${timeoutMs}) {
          const veil = document.getElementById('concealment');
          const concealing = document.documentElement.classList.contains('is-concealing');
          if ((!veil || veil.hidden) && !concealing) {
            return {
              ok: true,
              elapsedMs: Date.now() - start,
              concealmentHidden: Boolean(veil?.hidden),
              mlRevealed: localStorage.getItem('ml-revealed'),
            };
          }
          await new Promise((r) => setTimeout(r, 40));
        }
        return {
          ok: false,
          elapsedMs: Date.now() - start,
          concealmentHidden: Boolean(document.getElementById('concealment')?.hidden),
          isConcealing: document.documentElement.classList.contains('is-concealing'),
          mlRevealed: localStorage.getItem('ml-revealed'),
        };
      })()`,
      true,
    ),
  );

  if (!result.ok) {
    fail('Timed out waiting for Concealment to finish.', result);
  }
  out(result);
}

async function cmdInspect(flags) {
  const state = loadState(flags);
  const result = await withCdp(state, async (cdp) => inspectDomState(cdp, state.url));
  out(result);
}

async function cmdCheckAsset(args, flags) {
  const state = loadState(flags);
  const assetPath = args[0];
  if (!assetPath) {
    fail('check-asset requires a path, e.g. /Matias-Limina-CV.pdf or /en.html');
  }
  const summary = await checkAssetOverHttp(state.url, assetPath);
  if (!summary.ok) {
    console.error(JSON.stringify(summary, null, 2));
    process.exit(1);
  }
  out(summary);
}

async function cmdSnapshot(flags) {
  const state = loadState(flags);
  const label =
    typeof flags.name === 'string' && flags.name.trim()
      ? flags.name.trim()
      : `snap-${Date.now()}`;
  const outDir =
    typeof flags.out === 'string' && flags.out.trim()
      ? path.resolve(flags.out.trim())
      : state.evidenceDir;

  const result = await withCdp(state, async (cdp, diagnostics) =>
    captureSnapshotWithCdp(cdp, {
      outDir,
      label,
      runId: state.runId,
      mode: state.mode,
      gitSha: state.gitSha,
      fullPage: Boolean(flags['full-page']),
      diagnostics,
    }),
  );

  out(result);
}

async function cmdCleanup(flags) {
  const state = loadState(flags);
  const stopFile = path.join(state.runDir, 'stop.flag');
  if (state.supervisorPid && isPidAlive(state.supervisorPid)) {
    try {
      fs.writeFileSync(stopFile, 'stop\n', 'utf8');
    } catch {
      // ignore
    }
    await sleep(450);
  }
  const killedBrowser = await terminatePidTree(state.browserPid);
  const killedServer = await terminatePidTree(state.serverPid);
  const killedSupervisor = state.supervisorPid ? await terminatePidTree(state.supervisorPid) : false;

  await sleep(250);
  const removedRunDir = await removeDirWithRetry(state.runDir);

  if (fs.existsSync(LATEST_FILE)) {
    const latest = fs.readFileSync(LATEST_FILE, 'utf8').trim();
    if (latest === state.runId) {
      fs.rmSync(LATEST_FILE, { force: true });
    }
  }

  const evidenceExists = fs.existsSync(state.evidenceDir);
  const evidenceFiles = evidenceExists ? fs.readdirSync(state.evidenceDir) : [];

  out({
    ok: true,
    runId: state.runId,
    killedServer,
    killedBrowser,
    killedSupervisor,
    removedRunDir,
    evidencePreserved: evidenceExists,
    evidenceDir: state.evidenceDir,
    evidenceFiles,
  });
}

async function main() {
  const { command, args, flags } = parseArgs(process.argv.slice(2));
  switch (command) {
    case 'serve':
      await cmdServe(flags);
      break;
    case 'launch':
      await cmdLaunch(flags);
      break;
    case 'doctor':
      await cmdDoctor(flags);
      break;
    case 'open':
      await cmdOpen(args, flags);
      break;
    case 'click':
      await cmdClick(flags);
      break;
    case 'press':
      await cmdPress(flags);
      break;
    case 'wait-concealment':
      await cmdWaitConcealment(flags);
      break;
    case 'inspect':
      await cmdInspect(flags);
      break;
    case 'check-asset':
      await cmdCheckAsset(args, flags);
      break;
    case 'snapshot':
      await cmdSnapshot(flags);
      break;
    case 'cleanup':
      await cmdCleanup(flags);
      break;
    default:
      fail(
        'Usage: node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs <serve|launch|doctor|open|click|press|wait-concealment|inspect|check-asset|snapshot|cleanup> [options]',
      );
  }
}

function isDirectExecution() {
  if (!process.argv[1]) return false;
  const entry = path.resolve(process.argv[1]);
  const self = path.resolve(__filename);
  if (process.platform === 'win32') {
    return entry.toLowerCase() === self.toLowerCase();
  }
  return entry === self;
}

if (isDirectExecution()) {
  main().catch((err) => {
    fail(err instanceof Error ? err.message : String(err), err?.details);
  });
}
