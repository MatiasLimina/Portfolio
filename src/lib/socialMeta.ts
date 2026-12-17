export interface SocialOriginEnv {
  readonly VERCEL_ENV?: string;
  readonly VERCEL_PROJECT_PRODUCTION_URL?: string;
  readonly VERCEL_URL?: string;
}

function normalizeOrigin(rawHost: string | undefined): string | null {
  if (!rawHost) return null;
  const cleaned = rawHost.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  if (!cleaned) return null;
  return `https://${cleaned}`;
}

export function resolveSocialOrigin(env: SocialOriginEnv): string | null {
  const host =
    env.VERCEL_ENV === 'preview'
      ? env.VERCEL_URL || env.VERCEL_PROJECT_PRODUCTION_URL
      : env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  return normalizeOrigin(host);
}

export function applyAbsoluteSocialUrls(
  html: string,
  filename: string,
  origin: string | null,
): string {
  const normalizedOrigin = normalizeOrigin(origin ?? undefined);
  if (!normalizedOrigin) return html;

  let transformed = html.replace(
    /(content=["'])(\/og-(?:es|en)\.png)(["'])/g,
    `$1${normalizedOrigin}$2$3`,
  );

  const isEnPage = /(?:^|[/\\])en\.html$/i.test(filename);
  const pageUrl = isEnPage ? `${normalizedOrigin}/?lang=en` : `${normalizedOrigin}/`;
  const ogUrlTag = `<meta property="og:url" content="${pageUrl}" />`;

  if (/<meta\s+property=["']og:url["'][^>]*>/i.test(transformed)) {
    transformed = transformed.replace(/<meta\s+property=["']og:url["'][^>]*>/i, ogUrlTag);
  } else if (/<meta\s+property=["']og:type["'][^>]*>/i.test(transformed)) {
    transformed = transformed.replace(
      /(<meta\s+property=["']og:type["'][^>]*>)/i,
      `$1\n    ${ogUrlTag}`,
    );
  } else {
    transformed = transformed.replace(/<\/head>/i, `    ${ogUrlTag}\n  </head>`);
  }

  return transformed;
}
