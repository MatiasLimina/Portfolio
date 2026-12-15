import { createRng } from './rng';

export interface MeadowOptions {
  readonly seed: number;
  readonly spacing: number;
  readonly reach: number;
  readonly scale: number;
  readonly mist: number;
  readonly speed: number;
  readonly sporeGap: number;
  readonly bright: number;
  readonly lift: number;
  readonly ground: number;
}

export interface MeadowController {
  sync: () => void;
  destroy: () => void;
}

interface Flower {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly depth: number;
  readonly phase: number;
  readonly petals: 0 | 1;
  readonly tilt: number;
  readonly lean: number;
  readonly squash: number;
}

interface Blade {
  readonly x: number;
  readonly hgt: number;
  readonly depth: number;
  readonly phase: number;
  readonly lean: number;
}

interface Spore {
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly v: number;
  readonly ph: number;
}

export const HERO_HORIZON_OPTIONS: MeadowOptions = {
  seed: 3,
  spacing: 10,
  reach: 0.62,
  scale: 0.72,
  mist: 0.1,
  speed: 0.6,
  sporeGap: 30,
  bright: 0.85,
  lift: 0.18,
  ground: 0.34,
};

export const CONTACT_MEADOW_OPTIONS: MeadowOptions = {
  seed: 11,
  spacing: 8,
  reach: 0.52,
  scale: 1.05,
  mist: 0.16,
  speed: 0.38,
  sporeGap: 34,
  bright: 0.95,
  lift: 0.2,
  ground: 0.36,
};

let cachedSprites: readonly [HTMLCanvasElement, HTMLCanvasElement] | null = null;

function makeSprite(petals: number, size: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;

  const m = size / 2;
  const glow = g.createRadialGradient(m, m, 0, m, m, m);
  glow.addColorStop(0, 'rgba(204,242,255,0.55)');
  glow.addColorStop(0.3, 'rgba(122,216,247,0.2)');
  glow.addColorStop(1, 'rgba(122,216,247,0)');
  g.fillStyle = glow;
  g.fillRect(0, 0, size, size);

  const radius = size * 0.3;
  g.translate(m, m);
  for (let i = 0; i < petals; i++) {
    g.save();
    g.rotate((i * Math.PI * 2) / petals);
    const pg = g.createLinearGradient(0, 0, 0, -radius);
    pg.addColorStop(0, 'rgba(240,252,255,0.96)');
    pg.addColorStop(0.55, 'rgba(184,234,252,0.7)');
    pg.addColorStop(1, 'rgba(122,216,247,0.28)');
    g.fillStyle = pg;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(radius * 0.46, -radius * 0.28, radius * 0.34, -radius * 0.82, 0, -radius);
    g.bezierCurveTo(-radius * 0.34, -radius * 0.82, -radius * 0.46, -radius * 0.28, 0, 0);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.4)';
    g.lineWidth = Math.max(0.6, size * 0.007);
    g.beginPath();
    g.moveTo(0, -radius * 0.12);
    g.lineTo(0, -radius * 0.78);
    g.stroke();
    g.restore();
  }

  const core = g.createRadialGradient(0, 0, 0, 0, 0, radius * 0.22);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(1, 'rgba(204,242,255,0)');
  g.fillStyle = core;
  g.beginPath();
  g.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
  g.fill();
  return c;
}

function getSprites(): readonly [HTMLCanvasElement, HTMLCanvasElement] {
  if (!cachedSprites) {
    cachedSprites = [makeSprite(5, 96), makeSprite(6, 96)];
  }
  return cachedSprites;
}

/** Pause-aware HTML5 Canvas Night Vanilla field with deterministic layout and strict cleanup. */
export function createMeadow(canvas: HTMLCanvasElement, options: MeadowOptions): MeadowController {
  let ctx: CanvasRenderingContext2D | null = null;
  try {
    ctx = canvas.getContext('2d');
  } catch {
    ctx = null;
  }

  if (!ctx) {
    return {
      sync: () => {},
      destroy: () => {},
    };
  }

  const g = ctx;
  const sprites = getSprites();
  const t0 = performance.now();
  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  let w = 0;
  let h = 0;
  let base = 0;
  let flowers: Flower[] = [];
  let blades: Blade[] = [];
  let spores: Spore[] = [];
  let running = false;
  let visible = typeof IntersectionObserver === 'undefined';
  let rafId = 0;
  let destroyed = false;

  const draw = (now: number, still: boolean): void => {
    if (!w || destroyed) return;
    const t = (now - t0) / 1000;
    g.clearRect(0, 0, w, h);

    for (let m = 0; m < 3; m++) {
      const mx = ((m * 0.37 + 0.15) * w + (still ? 0 : Math.sin(t * 0.05 + m * 2) * 60)) % (w + 200);
      const my = base * (0.62 + m * 0.12);
      const rad = w * (0.35 + m * 0.08);
      const mist = g.createRadialGradient(mx, my, 0, mx, my, rad);
      mist.addColorStop(0, `rgba(122,216,247,${(options.mist * (0.7 - m * 0.15)).toFixed(3)})`);
      mist.addColorStop(1, 'rgba(122,216,247,0)');
      g.fillStyle = mist;
      g.fillRect(0, 0, w, h);
    }

    g.lineCap = 'round';
    for (const bl of blades) {
      const sw = still ? 0 : Math.sin(t * options.speed + bl.phase) * 5 * bl.depth;
      g.strokeStyle = `rgba(122,216,247,${(0.05 + bl.depth * 0.14).toFixed(3)})`;
      g.lineWidth = 0.6 + bl.depth * 0.8;
      g.beginPath();
      g.moveTo(bl.x, h);
      g.quadraticCurveTo(bl.x + bl.lean * 0.3, h - bl.hgt * 0.6, bl.x + bl.lean + sw, h - bl.hgt);
      g.stroke();
    }

    for (const f of flowers) {
      const sway = still ? 0 : Math.sin(t * options.speed + f.phase) * (2 + f.depth * 5);
      const hx = f.x + f.lean + sway;
      const hy = f.y;
      g.strokeStyle = `rgba(150,220,245,${(0.08 + f.depth * 0.2).toFixed(3)})`;
      g.lineWidth = 0.5 + f.depth * 0.9;
      g.beginPath();
      g.moveTo(f.x, h + 2);
      g.quadraticCurveTo(f.x + f.lean * 0.2, (h + hy) / 2, hx, hy);
      g.stroke();

      g.save();
      g.translate(hx, hy);
      g.rotate(f.tilt + sway * 0.02);
      g.scale(1, f.squash);
      const breathe = still ? 1 : 0.9 + Math.sin(t * 0.7 + f.phase) * 0.1;
      g.globalAlpha = Math.min(1, (0.25 + f.depth * 0.7) * options.bright * breathe);
      const s = f.size;
      g.drawImage(sprites[f.petals], -s * 1.6, -s * 1.6, s * 3.2, s * 3.2);
      g.restore();
    }
    g.globalAlpha = 1;

    for (const sp of spores) {
      let y = still ? sp.y : (sp.y - t * sp.v) % base;
      if (y < 0) y += base;
      const x = sp.x + (still ? 0 : Math.sin(t * 0.4 + sp.ph) * 8);
      const a = (1 - y / base) * 0.2 + 0.15 + (still ? 0 : Math.sin(t * 1.3 + sp.ph) * 0.12);
      g.fillStyle = `rgba(204,242,255,${Math.max(0, a * options.bright).toFixed(3)})`;
      g.beginPath();
      g.arc(x, base - (base - y) * 0.9, sp.r, 0, 6.283);
      g.fill();
    }

    if (options.ground) {
      const top = h * (1 - options.ground);
      const fog = g.createLinearGradient(0, top, 0, h);
      fog.addColorStop(0, 'rgba(7,8,15,0)');
      fog.addColorStop(0.55, 'rgba(7,8,15,0.72)');
      fog.addColorStop(1, 'rgba(7,8,15,1)');
      g.fillStyle = fog;
      g.fillRect(0, top, w, h - top);
    }
  };

  const drawStill = (): void => {
    draw(t0 + 4000, true);
  };

  const resize = (): void => {
    if (destroyed) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextW = canvas.clientWidth;
    const nextH = canvas.clientHeight;
    if (!nextW || !nextH) return;

    w = nextW;
    h = nextH;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rand = createRng(options.seed);
    base = h * (1 - (options.lift || 0));
    const count = Math.round(w / options.spacing);

    flowers = [];
    for (let i = 0; i < count; i++) {
      const depth = Math.pow(rand(), 0.8);
      flowers.push({
        x: rand() * w,
        y: base - (1 - depth) * base * options.reach - rand() * 10 - 4,
        size: (5 + depth * 15) * options.scale * (0.75 + rand() * 0.5),
        depth,
        phase: rand() * Math.PI * 2,
        petals: rand() > 0.55 ? 1 : 0,
        tilt: (rand() - 0.5) * 0.7,
        lean: (rand() - 0.5) * 14,
        squash: 0.55 + depth * 0.35,
      });
    }
    flowers.sort((a, b) => a.depth - b.depth);

    blades = [];
    for (let b = 0; b < count * 1.6; b++) {
      const bd = rand();
      blades.push({
        x: rand() * w,
        hgt: 14 + bd * 46 * options.scale + (h - base),
        depth: bd,
        phase: rand() * 6.28,
        lean: (rand() - 0.5) * 24,
      });
    }

    spores = [];
    for (let s = 0; s < Math.round(w / options.sporeGap); s++) {
      spores.push({
        x: rand() * w,
        y: rand() * base,
        r: 0.5 + rand() * 1.5,
        v: 4 + rand() * 10,
        ph: rand() * 6.28,
      });
    }
  };

  const frame = (now: number): void => {
    if (destroyed) return;
    draw(now, false);
    if (running) {
      rafId = requestAnimationFrame(frame);
    }
  };

  const sync = (): void => {
    if (destroyed) return;
    const shouldRun = visible && !reduceMQ.matches && !document.hidden;
    if (shouldRun && !running) {
      running = true;
      rafId = requestAnimationFrame(frame);
    } else if (!shouldRun && running) {
      running = false;
      cancelAnimationFrame(rafId);
      rafId = 0;
      drawStill();
    }
  };

  let resizeObserver: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      resize();
      drawStill();
    });
    resizeObserver.observe(canvas);
  }

  let intersectionObserver: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        sync();
      },
      { rootMargin: '80px' },
    );
    intersectionObserver.observe(canvas);
  }

  document.addEventListener('visibilitychange', sync);
  reduceMQ.addEventListener?.('change', sync);

  resize();
  drawStill();
  sync();

  return {
    sync,
    destroy: () => {
      destroyed = true;
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduceMQ.removeEventListener?.('change', sync);
    },
  };
}
