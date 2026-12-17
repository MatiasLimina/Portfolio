export interface LinearTrend {
  readonly slope: number;
  readonly intercept: number;
}

export function computeLinearTrend(values: readonly number[]): LinearTrend {
  const n = values.length;
  if (n < 2) {
    return { slope: 0, intercept: values[0] ?? 0 };
  }
  let sx = 0;
  let sy = 0;
  let sxy = 0;
  let sxx = 0;
  values.forEach((v, i) => {
    sx += i;
    sy += v;
    sxy += i * v;
    sxx += i * i;
  });
  const denom = n * sxx - sx * sx;
  const slope = denom === 0 ? 0 : (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  return { slope, intercept };
}

export function resolveWrapKeyIndex(key: string, current: number, length: number): number | null {
  if (length <= 0) return null;
  if (key === 'ArrowRight' || key === 'ArrowDown') return (current + 1) % length;
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (current - 1 + length) % length;
  if (key === 'Home') return 0;
  if (key === 'End') return length - 1;
  return null;
}

export function formatWeightKg(value: number): string {
  return value.toFixed(1).replace('.', ',');
}
