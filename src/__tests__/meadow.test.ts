import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createMeadow, HERO_HORIZON_OPTIONS } from '../lib/meadow';

function createFakeContext2D(): CanvasRenderingContext2D {
  const noop = vi.fn();
  const gradient = { addColorStop: vi.fn() };
  return {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'butt',
    globalAlpha: 1,
    createRadialGradient: vi.fn(() => gradient),
    createLinearGradient: vi.fn(() => gradient),
    fillRect: noop,
    clearRect: noop,
    beginPath: noop,
    moveTo: noop,
    lineTo: noop,
    bezierCurveTo: noop,
    quadraticCurveTo: noop,
    arc: noop,
    fill: noop,
    stroke: noop,
    save: noop,
    restore: noop,
    translate: noop,
    rotate: noop,
    scale: noop,
    setTransform: noop,
    drawImage: noop,
  } as unknown as CanvasRenderingContext2D;
}

describe('Night Vanilla meadow canvas lifecycle', () => {
  const originalGetContext = HTMLCanvasElement.prototype.getContext;
  const originalResizeObserver = globalThis.ResizeObserver;
  const originalIntersectionObserver = globalThis.IntersectionObserver;
  const originalRaf = globalThis.requestAnimationFrame;
  const originalCancelRaf = globalThis.cancelAnimationFrame;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = originalGetContext;
    globalThis.ResizeObserver = originalResizeObserver;
    globalThis.IntersectionObserver = originalIntersectionObserver;
    globalThis.requestAnimationFrame = originalRaf;
    globalThis.cancelAnimationFrame = originalCancelRaf;
  });

  it('cancels animation frames, disconnects observers, and removes listeners on destroy()', () => {
    const fakeCtx = createFakeContext2D();
    HTMLCanvasElement.prototype.getContext = vi.fn(() => fakeCtx) as unknown as typeof originalGetContext;

    const resizeDisconnect = vi.fn();
    const intersectionDisconnect = vi.fn();
    let triggerIntersect: IntersectionObserverCallback | null = null;

    globalThis.ResizeObserver = class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = resizeDisconnect;
    };

    const mockObserverInstance = {} as IntersectionObserver;
    globalThis.IntersectionObserver = class {
      readonly root = null;
      readonly rootMargin = '';
      readonly thresholds: readonly number[] = [];
      constructor(cb: IntersectionObserverCallback) {
        triggerIntersect = cb;
      }
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = intersectionDisconnect;
      takeRecords = () => [];
    };

    const rafMock = vi.fn(() => 77);
    const cancelRafMock = vi.fn();
    globalThis.requestAnimationFrame = rafMock;
    globalThis.cancelAnimationFrame = cancelRafMock;

    const docRemoveSpy = vi.spyOn(document, 'removeEventListener');

    const canvas = document.createElement('canvas');
    Object.defineProperty(canvas, 'clientWidth', { value: 640 });
    Object.defineProperty(canvas, 'clientHeight', { value: 120 });

    const controller = createMeadow(canvas, HERO_HORIZON_OPTIONS);
    expect(rafMock).not.toHaveBeenCalled();

    triggerIntersect!([{ isIntersecting: true } as IntersectionObserverEntry], mockObserverInstance);
    expect(rafMock).toHaveBeenCalledTimes(1);

    controller.destroy();

    expect(cancelRafMock).toHaveBeenCalledWith(77);
    expect(resizeDisconnect).toHaveBeenCalledTimes(1);
    expect(intersectionDisconnect).toHaveBeenCalledTimes(1);
    expect(docRemoveSpy).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
  });
});
