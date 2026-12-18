#!/usr/bin/env node
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import {
  EVIDENCE_ROOT,
  REPO_ROOT,
  RUNS_DIR,
  buildBrowserArgs,
  buildPortfolioBundle,
  captureSnapshotWithCdp,
  checkAssetOverHttp,
  clickTargetWithCdp,
  configureCdpViewportAndPermissions,
  filterUnexpectedFailedResponses,
  findBrowserExecutable,
  getFreePort,
  getGitSha,
  inspectDomState,
  openCdpSession,
  openUrlWithCdp,
  pressKeyWithCdp,
  removeDirWithRetry,
  terminatePidTree,
  waitForHttpReady,
} from './control-portfolio.mjs';

const __filename = fileURLToPath(import.meta.url);

export function parseSmokeArgs(argv, env = process.env, options = {}) {
  const tmpdir = options.tmpdir ?? os.tmpdir();
  const defaultRunId =
    options.defaultRunId ?? `smoke-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  let skipBuild = false;
  let outFlag = null;
  let runId = defaultRunId;
  let help = false;

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--help' || token === '-h') {
      help = true;
    } else if (token === '--skip-build') {
      skipBuild = true;
    } else if (token === '--build') {
      skipBuild = false;
    } else if (token === '--out') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        throw new Error('Option --out requires a directory path.');
      }
      outFlag = next;
      i += 1;
    } else if (token.startsWith('--out=')) {
      const value = token.slice('--out='.length).trim();
      if (!value) {
        throw new Error('Option --out requires a non-empty directory path.');
      }
      outFlag = value;
    } else if (token === '--run') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        throw new Error('Option --run requires a run identifier.');
      }
      runId = next.trim();
      i += 1;
    } else if (token.startsWith('--run=')) {
      const value = token.slice('--run='.length).trim();
      if (!value) {
        throw new Error('Option --run requires a non-empty run identifier.');
      }
      runId = value;
    } else {
      throw new Error(`Unknown option "${token}". Use --help to see supported options.`);
    }
  }

  const envEvidenceDir =
    typeof env.VERIFY_EVIDENCE_DIR === 'string' && env.VERIFY_EVIDENCE_DIR.trim()
      ? env.VERIFY_EVIDENCE_DIR.trim()
      : null;

  const evidenceDir = outFlag
    ? path.resolve(outFlag)
    : envEvidenceDir
      ? path.resolve(envEvidenceDir)
      : path.join(tmpdir, 'verify-portfolio-evidence', runId);

  return {
    skipBuild,
    runId,
    evidenceDir,
    help,
  };
}

function defaultListEvidenceFiles(dir) {
  if (!dir || !fs.existsSync(dir)) {
    return { exists: false, files: [] };
  }
  return {
    exists: true,
    files: fs.readdirSync(dir).sort(),
  };
}

export async function executeWithLifecycle({
  runId,
  runDir,
  evidenceDir,
  start,
  run,
  captureFailure,
  teardownPid = terminatePidTree,
  removeRunDir = removeDirWithRetry,
  listEvidenceFiles = defaultListEvidenceFiles,
}) {
  const resources = {
    serverPid: null,
    browserPid: null,
    cdp: null,
    diagnostics: {
      consoleErrors: [],
      pageExceptions: [],
      failedResponses: [],
    },
  };

  let ok = false;
  let steps;
  let errorMessage;
  let cleanup = {
    killedBrowser: false,
    killedServer: false,
    removedRunDir: false,
  };
  let evidencePreserved = false;
  let evidenceFiles = [];

  try {
    await start(resources);
    steps = await run(resources);
    ok = true;
  } catch (err) {
    errorMessage = err instanceof Error ? err.message : String(err);
    if (typeof captureFailure === 'function') {
      try {
        await captureFailure(resources, err);
      } catch {
        // Best-effort failure capture must never mask cleanup or original error.
      }
    }
  } finally {
    if (resources.cdp) {
      try {
        resources.cdp.close();
      } catch {
        // ignore close error
      }
    }

    const killedBrowser = resources.browserPid ? await teardownPid(resources.browserPid) : false;
    const killedServer = resources.serverPid ? await teardownPid(resources.serverPid) : false;
    const removedRunDir = await removeRunDir(runDir);
    const evidenceState = listEvidenceFiles(evidenceDir);

    cleanup = {
      killedBrowser,
      killedServer,
      removedRunDir,
    };
    evidencePreserved = evidenceState.exists;
    evidenceFiles = evidenceState.files;
  }

  if (ok) {
    return {
      ok: true,
      runId,
      evidenceDir,
      evidencePreserved,
      evidenceFiles,
      cleanup,
      steps,
    };
  }

  return {
    ok: false,
    runId,
    error: errorMessage,
    evidenceDir,
    evidencePreserved,
    evidenceFiles,
    cleanup,
  };
}

function printUsage() {
  console.log(`Usage: npm run test:e2e -- [options]

Options:
  --skip-build       Reuse existing dist/ without running npm run build
  --build            Run npm run build before starting vite preview (default)
  --out <dir>        Directory for evidence artifacts (.aria.txt, .png, .meta.json)
  --run <id>         Custom run identifier
  -h, --help         Show this help message

Environment variables:
  VERIFY_BROWSER_PATH   Explicit path to Edge, Chrome, or Chromium executable
  VERIFY_EVIDENCE_DIR   Evidence directory fallback when --out is not passed
`);
}

function ensureDistReady(skipBuild) {
  const distIndex = path.join(REPO_ROOT, 'dist', 'index.html');
  const distEn = path.join(REPO_ROOT, 'dist', 'en.html');

  if (!skipBuild) {
    buildPortfolioBundle(REPO_ROOT);
  }

  if (!fs.existsSync(distIndex) || !fs.existsSync(distEn)) {
    throw new Error(
      'Compiled bundle missing (expected dist/index.html and dist/en.html). Run `npm run build` first or omit `--skip-build`.',
    );
  }
}

async function runPortfolioSmokeFlows({ cdp, diagnostics, baseUrl, runId, evidenceDir, gitSha }) {
  const snapshots = [];

  const takeSnapshot = async (label, extra = {}) => {
    const snap = await captureSnapshotWithCdp(cdp, {
      outDir: evidenceDir,
      label,
      runId,
      mode: 'preview',
      gitSha,
      diagnostics,
      ...extra,
    });
    snapshots.push(label);
    return snap;
  };

  // Flow 1: Concealment on Primera visita -> Escape -> ml-revealed=1 & no replay button (ADR-0001)
  const firstVisit = await openUrlWithCdp(cdp, baseUrl, '/', {
    clearStorage: true,
    waitForFonts: false,
  });
  assert.equal(firstVisit.concealmentHidden, false, 'Concealment veil must be visible on Primera visita');
  assert.equal(firstVisit.pageInert, true, 'Page must be inert while Concealment is active');
  assert.equal(firstVisit.activeElement?.id, 'skip', 'Skip button must receive focus on Primera visita');
  assert.equal(firstVisit.hasReplayButton, false, 'Production build must not render Repetir revelación (ADR-0001)');

  const afterEscape = await pressKeyWithCdp(cdp, 'Escape');
  assert.equal(afterEscape.concealmentHidden, true, 'Escape must dismiss Concealment immediately');
  assert.equal(afterEscape.pageInert, false, 'Page must leave inert state after Concealment closes');
  assert.equal(afterEscape.activeElement?.id, 'main', 'Focus must move to #main after dismissing Concealment');

  const afterDismissInspect = await inspectDomState(cdp, baseUrl);
  assert.equal(
    afterDismissInspect.localStorage['ml-revealed'],
    '1',
    'Dismissing Concealment must persist ml-revealed=1',
  );
  assert.equal(
    afterDismissInspect.concealment.hasReplayButton,
    false,
    'Replay button must remain absent in production',
  );
  assert.equal(
    afterDismissInspect.concealment.hasReplayCopy,
    false,
    'Production DOM must not contain Repetir revelación / Replay reveal copy (ADR-0001)',
  );

  const returnVisit = await openUrlWithCdp(cdp, baseUrl, '/', {
    clearStorage: false,
    waitForFonts: true,
  });
  assert.equal(returnVisit.concealmentHidden, true, 'Return visit must skip Concealment when ml-revealed=1');
  assert.equal(returnVisit.pageInert, false, 'Return visit must not lock page inert');
  assert.equal(returnVisit.localStorage['ml-revealed'], '1', 'ml-revealed=1 must persist across reload');
  assert.equal(returnVisit.hasReplayButton, false, 'Replay button must be absent after reload');

  await takeSnapshot('01-concealment-revealed');

  // Flow 2: Language switch ES -> EN, persistence across reload, and static /en.html HTTP 200
  const baselineEs = await inspectDomState(cdp, baseUrl);
  assert.equal(baselineEs.htmlLang, 'es', 'Default language on clean Spanish session must be es');
  assert.equal(baselineEs.meta.ogLocale, 'es_AR', 'Default og:locale must be es_AR');
  assert.ok(
    typeof baselineEs.meta.ogImage === 'string' && baselineEs.meta.ogImage.endsWith('/og-es.png'),
    `Expected Spanish og:image to end with /og-es.png, received ${baselineEs.meta.ogImage}`,
  );

  await clickTargetWithCdp(cdp, { role: 'button', name: 'EN' });
  const afterEn = await inspectDomState(cdp, baseUrl);
  assert.equal(afterEn.htmlLang, 'en', 'Clicking EN must update <html lang="en">');
  assert.equal(afterEn.localStorage['ml-lang'], 'en', 'Clicking EN must persist ml-lang=en');
  assert.equal(afterEn.meta.ogLocale, 'en_US', 'Clicking EN must sync og:locale to en_US');
  assert.ok(
    typeof afterEn.meta.ogImage === 'string' && afterEn.meta.ogImage.endsWith('/og-en.png'),
    `Expected English og:image to end with /og-en.png, received ${afterEn.meta.ogImage}`,
  );
  assert.equal(afterEn.phone.phoneLangAttr, 'es', 'Teléfono inner UI must remain lang="es" in EN mode');

  const reloadedEn = await openUrlWithCdp(cdp, baseUrl, '/', {
    clearStorage: false,
    waitForFonts: true,
  });
  assert.equal(reloadedEn.htmlLang, 'en', 'English language choice must persist after reload');
  assert.equal(reloadedEn.localStorage['ml-lang'], 'en', 'ml-lang=en must survive reload');
  assert.equal(reloadedEn.concealmentHidden, true, 'Reload after language change must keep Concealment hidden');

  await takeSnapshot('02-language-en-persisted');

  const enHtmlAsset = await checkAssetOverHttp(baseUrl, '/en.html');
  assert.equal(enHtmlAsset.status, 200, '/en.html must return HTTP 200');
  assert.equal(enHtmlAsset.html?.lang, 'en', '/en.html must declare <html lang="en">');
  assert.equal(enHtmlAsset.html?.ogLocale, 'en_US', '/en.html must declare og:locale="en_US"');
  assert.ok(
    typeof enHtmlAsset.html?.ogImage === 'string' && enHtmlAsset.html.ogImage.endsWith('/og-en.png'),
    `/en.html og:image must end with /og-en.png, received ${enHtmlAsset.html?.ogImage}`,
  );
  assert.equal(
    enHtmlAsset.html?.hasNoscriptFallback,
    true,
    '/en.html must include the noscript fallback',
  );

  // Switch back to ES for Teléfono and Spanish contact copy assertions
  await clickTargetWithCdp(cdp, { role: 'button', name: 'ES' });
  const restoredEs = await inspectDomState(cdp, baseUrl);
  assert.equal(restoredEs.htmlLang, 'es', 'Switching back to ES must restore <html lang="es">');
  assert.equal(restoredEs.localStorage['ml-lang'], 'es', 'Switching back to ES must persist ml-lang=es');

  // Flow 3: Interactive App Calorías Teléfono
  assert.equal(restoredEs.phone.activeTabId, 'tab-hoy', 'Teléfono must start on Hoy tab');
  await clickTargetWithCdp(cdp, { role: 'tab', name: 'Hoy' });
  await pressKeyWithCdp(cdp, 'ArrowRight');

  const afterArrowRight = await inspectDomState(cdp, baseUrl);
  assert.equal(
    afterArrowRight.phone.activeTabId,
    'tab-agregar',
    'ArrowRight from Hoy tab must activate Agregar tab',
  );

  await clickTargetWithCdp(cdp, { role: 'button', name: 'Más' });
  const afterMoreMenu = await inspectDomState(cdp, baseUrl);
  assert.equal(afterMoreMenu.phone.moreMenuOpen, true, 'Clicking Más must open the in-phone menu');

  await clickTargetWithCdp(cdp, { role: 'button', name: 'Dictar por voz' });
  const afterVoice = await inspectDomState(cdp, baseUrl);
  assert.equal(
    afterVoice.phone.visibleAgregarView,
    'voz',
    'Choosing Dictar por voz must show the voz sub-view',
  );
  assert.ok(
    afterVoice.phone.pressedFlows.includes('Voz ES'),
    'Choosing Dictar por voz must mark the Voz ES flow pill as pressed',
  );

  await clickTargetWithCdp(cdp, { role: 'tab', name: 'Tendencia 7d' });
  await clickTargetWithCdp(cdp, { role: 'button', name: 'Miércoles, 78,6 kg' });
  const afterWed = await inspectDomState(cdp, baseUrl);
  assert.equal(afterWed.phone.trendReadout.day, 'Miércoles', 'Trend readout day must update to Miércoles');
  assert.equal(afterWed.phone.trendReadout.value, '78,6 kg', 'Trend readout value must update to 78,6 kg');
  assert.equal(
    afterWed.phone.trendLiveRegion,
    'Miércoles: 78,6 kg',
    'Trend live region must announce Miércoles: 78,6 kg',
  );

  await pressKeyWithCdp(cdp, 'End');
  const afterEnd = await inspectDomState(cdp, baseUrl);
  assert.equal(afterEnd.phone.trendReadout.day, 'Martes', 'Pressing End must jump to Martes');
  assert.equal(afterEnd.phone.trendReadout.value, '77,7 kg', 'Pressing End must show 77,7 kg');
  assert.equal(
    afterEnd.phone.trendLiveRegion,
    'Martes: 77,7 kg',
    'Trend live region must announce Martes: 77,7 kg',
  );

  await takeSnapshot('03-phone-trend-7d');

  // Flow 4: Copy email with real clipboard readback + CV público HTTP 200 %PDF-
  await clickTargetWithCdp(cdp, { role: 'button', name: 'Copiar email', nth: 0 });
  const afterCopy = await inspectDomState(cdp, baseUrl);
  assert.equal(
    afterCopy.contact.clipboard,
    'matiaslimina@gmail.com',
    `Real clipboard must contain matiaslimina@gmail.com, got ${JSON.stringify(afterCopy.contact.clipboard)}`,
  );
  assert.equal(
    afterCopy.contact.copyStatusLive,
    'Email copiado al portapapeles',
    'Live region must announce Email copiado al portapapeles',
  );
  assert.ok(
    afterCopy.contact.visibleCopyNotes.includes('Email copiado al portapapeles'),
    'Visible copy note must display Email copiado al portapapeles',
  );
  assert.equal(afterCopy.contact.cvHref, '/Matias-Limina-CV.pdf', 'CV link href must point to /Matias-Limina-CV.pdf');
  assert.equal(
    afterCopy.contact.cvDownload,
    'Matias-Limina-CV.pdf',
    'CV link download attribute must be Matias-Limina-CV.pdf',
  );

  await takeSnapshot('04-contact-copy-email');

  const cvAsset = await checkAssetOverHttp(baseUrl, '/Matias-Limina-CV.pdf');
  assert.equal(cvAsset.status, 200, '/Matias-Limina-CV.pdf must return HTTP 200');
  assert.ok(
    cvAsset.contentType.includes('pdf'),
    `Expected PDF content-type for CV, got "${cvAsset.contentType}"`,
  );
  assert.equal(cvAsset.isPdf, true, '/Matias-Limina-CV.pdf must start with %PDF- signature');
  assert.ok(cvAsset.bytes > 0, '/Matias-Limina-CV.pdf must be non-empty');

  // Flow 5: ADR-0002 DOM guardrail, OG PNGs HTTP 200, and zero runtime errors
  const finalInspect = await inspectDomState(cdp, baseUrl);
  assert.deepEqual(
    finalInspect.adr0002Check.linksToPrivateAppCaloriasRepo,
    [],
    'ADR-0002: rendered DOM must not link to private App Calorías or forbidden repos',
  );
  assert.deepEqual(
    finalInspect.adr0002Check.telLinks,
    [],
    'ADR-0002: rendered DOM must not contain tel: links',
  );
  assert.equal(
    finalInspect.adr0002Check.hasPhoneNumberPattern,
    false,
    'ADR-0002: rendered DOM must not expose phone numbers',
  );
  assert.equal(finalInspect.concealment.hasReplayButton, false, 'ADR-0001: no replay button in production');
  assert.equal(finalInspect.concealment.hasReplayCopy, false, 'ADR-0001: no replay copy in production');

  const ogEsAsset = await checkAssetOverHttp(baseUrl, '/og-es.png');
  assert.equal(ogEsAsset.status, 200, '/og-es.png must return HTTP 200');
  assert.equal(ogEsAsset.isPng, true, '/og-es.png must have valid PNG signature');
  assert.ok(ogEsAsset.bytes > 0, '/og-es.png must be non-empty');

  const ogEnAsset = await checkAssetOverHttp(baseUrl, '/og-en.png');
  assert.equal(ogEnAsset.status, 200, '/og-en.png must return HTTP 200');
  assert.equal(ogEnAsset.isPng, true, '/og-en.png must have valid PNG signature');
  assert.ok(ogEnAsset.bytes > 0, '/og-en.png must be non-empty');

  await takeSnapshot('05-adr0002-and-diagnostics');

  assert.deepEqual(
    diagnostics.consoleErrors,
    [],
    `Expected zero console errors, got: ${JSON.stringify(diagnostics.consoleErrors)}`,
  );
  assert.deepEqual(
    diagnostics.pageExceptions,
    [],
    `Expected zero uncaught page exceptions, got: ${JSON.stringify(diagnostics.pageExceptions)}`,
  );

  const unexpectedResponses = filterUnexpectedFailedResponses(diagnostics.failedResponses);
  assert.deepEqual(
    unexpectedResponses,
    [],
    `Expected zero unexpected HTTP >= 400 responses, got: ${JSON.stringify(unexpectedResponses)}`,
  );

  return {
    concealment: 'passed',
    i18nAndEnHtml: 'passed',
    phoneInteractive: 'passed',
    contactClipboardAndCv: {
      status: 'passed',
      cvBytes: cvAsset.bytes,
    },
    adr0002AndRuntime: {
      status: 'passed',
      ogEsBytes: ogEsAsset.bytes,
      ogEnBytes: ogEnAsset.bytes,
      ignoredLocalVercelAnalyticsCount: diagnostics.failedResponses.length,
    },
    snapshots,
  };
}

export async function runSmokeE2e(argv = process.argv.slice(2), env = process.env) {
  const config = parseSmokeArgs(argv, env);
  if (config.help) {
    printUsage();
    return { ok: true, help: true };
  }

  ensureDistReady(config.skipBuild);

  const viteBin = path.join(REPO_ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!fs.existsSync(viteBin)) {
    throw new Error(`Vite binary missing in node_modules (${viteBin}). Run \`npm ci\` first.`);
  }

  const runDir = path.join(RUNS_DIR, config.runId);
  const profileDir = path.join(runDir, 'profile');
  const evidenceDir = config.evidenceDir;
  const gitSha = getGitSha();

  fs.mkdirSync(profileDir, { recursive: true });
  fs.mkdirSync(evidenceDir, { recursive: true });

  const serverLogPath = path.join(runDir, 'server.log');
  const browserLogPath = path.join(runDir, 'browser.log');

  let baseUrl = '';
  let browserPath = '';

  const result = await executeWithLifecycle({
    runId: config.runId,
    runDir,
    evidenceDir,
    async start(resources) {
      const appPort = await getFreePort();
      const cdpPort = await getFreePort();
      browserPath = findBrowserExecutable({ env });
      baseUrl = `http://127.0.0.1:${appPort}`;

      const serverOut = fs.openSync(serverLogPath, 'a');
      const browserOut = fs.openSync(browserLogPath, 'a');

      const spawnOpts = (fd) => ({
        cwd: REPO_ROOT,
        detached: process.platform !== 'win32',
        stdio: ['ignore', fd, fd],
        windowsHide: true,
      });

      const serverChild = spawn(
        process.execPath,
        [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(appPort), '--strictPort'],
        spawnOpts(serverOut),
      );
      resources.serverPid = serverChild.pid;
      fs.closeSync(serverOut);

      const browserArgs = buildBrowserArgs({
        cdpPort,
        profileDir,
        lang: 'es',
        width: 1440,
        height: 900,
        env,
      });

      const browserChild = spawn(browserPath, browserArgs, spawnOpts(browserOut));
      resources.browserPid = browserChild.pid;
      fs.closeSync(browserOut);

      await waitForHttpReady(`${baseUrl}/`, 'Matías Limina', 20000);
      await waitForHttpReady(`http://127.0.0.1:${cdpPort}/json/version`, 'Browser', 20000);

      const { cdp, diagnostics } = await openCdpSession(cdpPort);
      resources.cdp = cdp;
      resources.diagnostics = diagnostics;

      await configureCdpViewportAndPermissions(cdp, {
        origin: baseUrl,
        width: 1440,
        height: 900,
      });
    },
    async run(resources) {
      return runPortfolioSmokeFlows({
        cdp: resources.cdp,
        diagnostics: resources.diagnostics,
        baseUrl,
        runId: config.runId,
        evidenceDir,
        gitSha,
      });
    },
    async captureFailure(resources, err) {
      const errorText = err instanceof Error ? err.stack || err.message : String(err);
      if (resources.cdp) {
        try {
          await captureSnapshotWithCdp(resources.cdp, {
            outDir: evidenceDir,
            label: '99-failure',
            runId: config.runId,
            mode: 'preview',
            gitSha,
            diagnostics: resources.diagnostics,
            extraMeta: { failure: errorText },
          });
          return;
        } catch {
          // Fall through to metadata-only failure artifact if browser became unreachable.
        }
      }
      fs.mkdirSync(evidenceDir, { recursive: true });
      const readTail = (file) =>
        fs.existsSync(file) ? fs.readFileSync(file, 'utf8').slice(-4000) : '';
      fs.writeFileSync(
        path.join(evidenceDir, '99-failure.meta.json'),
        JSON.stringify(
          {
            capturedAt: new Date().toISOString(),
            runId: config.runId,
            mode: 'preview',
            gitSha,
            browserPath,
            failure: errorText,
            diagnostics: resources.diagnostics,
            serverLogTail: readTail(serverLogPath),
            browserLogTail: readTail(browserLogPath),
          },
          null,
          2,
        ),
        'utf8',
      );
    },
  });

  return {
    ...result,
    browserPath,
    skipBuild: config.skipBuild,
    gitSha,
  };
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
  runSmokeE2e(process.argv.slice(2), process.env)
    .then((report) => {
      if (report.help) {
        process.exit(0);
      }
      if (report.ok) {
        console.log(JSON.stringify(report, null, 2));
        process.exit(0);
      }
      console.error(JSON.stringify(report, null, 2));
      process.exit(1);
    })
    .catch((err) => {
      console.error(
        JSON.stringify(
          {
            ok: false,
            error: err instanceof Error ? err.message : String(err),
            evidenceRoot: EVIDENCE_ROOT,
          },
          null,
          2,
        ),
      );
      process.exit(1);
    });
}
