import '@testing-library/jest-dom/vitest';

let reducedMotion = false;

export function setReducedMotionMock(value: boolean) {
  reducedMotion = value;
}

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: (query: string) => ({
    matches: query === '(prefers-reduced-motion: reduce)' ? reducedMotion : false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {};
}

beforeEach(() => {
  reducedMotion = false;
  document.documentElement.className = '';
  document.documentElement.lang = 'es';
  window.history.replaceState({}, '', '/');

  if (!document.querySelector('meta[name="description"]')) {
    const meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    meta.setAttribute('content', '');
    document.head.appendChild(meta);
  }
});
