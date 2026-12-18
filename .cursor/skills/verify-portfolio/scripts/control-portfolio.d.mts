export interface FindBrowserOptions {
  readonly env?: Readonly<Record<string, string | undefined>>;
  readonly platform?: NodeJS.Platform;
  readonly existsSync?: (candidatePath: string) => boolean;
  readonly lookupOnPath?: (
    commandName: string,
    opts?: {
      readonly env?: Readonly<Record<string, string | undefined>>;
      readonly platform?: NodeJS.Platform;
      readonly existsSync?: (candidatePath: string) => boolean;
    },
  ) => string | null;
}

export interface BuildBrowserArgsOptions {
  readonly cdpPort: number;
  readonly profileDir: string;
  readonly lang?: 'es' | 'en';
  readonly width?: number;
  readonly height?: number;
  readonly platform?: NodeJS.Platform;
  readonly env?: Readonly<Record<string, string | undefined>>;
}

export interface FailedResponseEntry {
  readonly status: number;
  readonly url: string;
  readonly expectedLocalVercelAnalytics: boolean;
}

export interface CdpCommandClient {
  send(method: string, params?: Record<string, unknown>): Promise<Record<string, unknown>>;
}

export function findBrowserExecutable(options?: FindBrowserOptions): string;
export function buildBrowserArgs(options: BuildBrowserArgsOptions): string[];
export function applyCdpLanguageOverride(cdp: CdpCommandClient, lang?: 'es' | 'en'): Promise<void>;
export function isExpectedLocalVercelAnalytics(url: string): boolean;
export function filterUnexpectedFailedResponses(
  responses: readonly FailedResponseEntry[],
): FailedResponseEntry[];
