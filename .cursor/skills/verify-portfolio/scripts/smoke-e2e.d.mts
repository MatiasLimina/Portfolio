export interface ParseSmokeArgsOptions {
  readonly tmpdir?: string;
  readonly defaultRunId?: string;
}

export interface SmokeCliConfig {
  readonly skipBuild: boolean;
  readonly runId: string;
  readonly evidenceDir: string;
  readonly help: boolean;
}

export interface LifecycleResources {
  serverPid?: number | null;
  browserPid?: number | null;
  cdp?: { close: () => void } | null;
  diagnostics?: {
    consoleErrors: string[];
    pageExceptions: string[];
    failedResponses: Array<{
      status: number;
      url: string;
      expectedLocalVercelAnalytics: boolean;
    }>;
  };
}

export interface ExecuteWithLifecycleOptions {
  readonly runId: string;
  readonly runDir: string;
  readonly evidenceDir: string;
  readonly start: (resources: LifecycleResources) => Promise<void>;
  readonly run: (resources: LifecycleResources) => Promise<Record<string, unknown>>;
  readonly captureFailure?: (resources: LifecycleResources, error: unknown) => Promise<void>;
  readonly teardownPid?: (pid: number) => Promise<boolean>;
  readonly removeRunDir?: (dir: string) => Promise<boolean>;
  readonly listEvidenceFiles?: (dir: string) => { exists: boolean; files: string[] };
}

export interface LifecycleResult {
  readonly ok: boolean;
  readonly runId: string;
  readonly evidenceDir: string;
  readonly evidencePreserved: boolean;
  readonly evidenceFiles: string[];
  readonly cleanup: {
    readonly killedBrowser: boolean;
    readonly killedServer: boolean;
    readonly removedRunDir: boolean;
  };
  readonly steps?: Record<string, unknown>;
  readonly error?: string;
}

export function parseSmokeArgs(
  argv: readonly string[],
  env?: Readonly<Record<string, string | undefined>>,
  options?: ParseSmokeArgsOptions,
): SmokeCliConfig;

export function executeWithLifecycle(
  options: ExecuteWithLifecycleOptions,
): Promise<LifecycleResult>;
