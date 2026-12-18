import '../styles/fonts.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/portfolio.css';
import '../styles/concealment.css';
import '../styles/app-calorias.css';
import '../styles/app-calorias-interactive.css';
import '../styles/how-its-made.css';
import '../styles/mstack.css';
import '../styles/projects.css';
import '../styles/capabilities.css';
import '../styles/contact.css';
import '../styles/night-vanilla.css';

import {
  i18nPatch,
  metaByLang,
  runtimeCopy,
} from 'virtual:portfolio-ssg-data';
import {
  WEIGHT_TREND_7D,
  type PhoneAddFlow,
  type PhoneTab,
} from '../data/appCaloriasCapture';
import { VEIL_CONSTELLATIONS } from '../data/constellations';
import { PORTFOLIO_EMAIL } from '../data/urls';
import type { Lang } from '../i18n/types';
import { copyText } from '../lib/clipboard';
import {
  markConcealmentRevealed,
  resolveConcealmentPolicy,
} from '../lib/concealmentPolicy';
import { formatWeightKg, resolveWrapKeyIndex } from '../lib/phoneTrend';
import { generateSky } from '../lib/rng';

const LANG_STORAGE_KEY = 'ml-lang';
const TAB_IDS: readonly PhoneTab[] = ['hoy', 'agregar', 'alimentos', 'progreso'];
const FLOW_IDS: readonly Exclude<PhoneAddFlow, ''>[] = ['voz', 'codigo', 'foto', 'completar'];
const CAP_TARGETS: readonly { readonly tab: PhoneTab; readonly flow: PhoneAddFlow }[] = [
  { tab: 'agregar', flow: 'voz' },
  { tab: 'agregar', flow: 'codigo' },
  { tab: 'agregar', flow: 'foto' },
  { tab: 'agregar', flow: '' },
  { tab: 'progreso', flow: '' },
];

function resolveInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch {
    // ignore storage errors
  }
  const queryLang = new URLSearchParams(window.location.search).get('lang');
  if (queryLang === 'es' || queryLang === 'en') return queryLang;
  const browserLang = window.navigator.language || window.navigator.languages?.[0] || '';
  return browserLang.toLowerCase().startsWith('en') ? 'en' : 'es';
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

function setSocialImageContent(selector: string, imagePath: string): void {
  const el = document.querySelector(selector);
  if (!el) return;
  const existing = el.getAttribute('content') ?? '';
  if (/^https?:\/\//i.test(existing)) {
    try {
      el.setAttribute('content', new URL(imagePath, existing).toString());
      return;
    } catch {
      // fall back to relative path
    }
  }
  el.setAttribute('content', imagePath);
}

function syncMeta(lang: Lang): void {
  const meta = metaByLang[lang];
  document.documentElement.lang = lang;
  document.title = meta.title;
  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:locale"]', meta.ogLocale);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[property="og:image:alt"]', meta.ogImageAlt);
  setSocialImageContent('meta[property="og:image"]', meta.ogImage);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);
  setSocialImageContent('meta[name="twitter:image"]', meta.ogImage);
}

function resolvePath(root: Element, pathStr: string): Element | null {
  if (!pathStr) return root;
  let cur: Element | null = root;
  const parts = pathStr.split('.');
  for (let i = 0; i < parts.length && cur; i += 1) {
    cur = cur.children[Number(parts[i])] ?? null;
  }
  return cur;
}

function applyLanguageDom(root: Element, lang: Lang): void {
  for (const entry of i18nPatch.texts) {
    const el = resolvePath(root, entry[0]);
    if (!el) continue;
    const node = el.childNodes[entry[1]];
    if (node) {
      node.nodeValue = lang === 'en' ? entry[3] : entry[2];
    }
  }
  for (const entry of i18nPatch.attrs) {
    const el = resolvePath(root, entry[0]);
    if (!el) continue;
    const val = lang === 'en' ? entry[3] : entry[2];
    if (val === null) el.removeAttribute(entry[1]);
    else el.setAttribute(entry[1], val);
  }
  syncMeta(lang);
}

function buildVeilStarfieldSvg(): string {
  const sky = generateSky(19, 220, VEIL_CONSTELLATIONS);
  const buckets = new Map<string, { fill: string; opacity: string; parts: string[] }>();
  for (const dot of sky.dots) {
    const qOp = (Math.round(Number(dot.opacity) / 0.15) * 0.15).toFixed(2);
    const key = `${dot.fill}|${qOp}`;
    let b = buckets.get(key);
    if (!b) {
      b = { fill: dot.fill, opacity: qOp, parts: [] };
      buckets.set(key, b);
    }
    const r = Number(dot.r);
    const d2 = (r * 2).toFixed(2);
    const rStr = r.toFixed(2);
    b.parts.push(
      `M${(Number(dot.cx) - r).toFixed(1)} ${dot.cy}a${rStr} ${rStr} 0 1 0 ${d2} 0a${rStr} ${rStr} 0 1 0 -${d2} 0`,
    );
  }

  let body = '';
  for (const b of buckets.values()) {
    body += `<path d="${b.parts.join('')}" fill="${b.fill}" opacity="${b.opacity}"/>`;
  }
  for (const s of sky.stars) {
    body += `<use href="#star4" transform="${s.transform}" fill="#ECECF4" opacity="${s.opacity}"/>`;
  }
  const ptParts: string[] = [];
  for (const c of sky.constellations) {
    body += `<path d="${c.d}" fill="none" stroke="#9AA3BC" stroke-opacity="0.32" stroke-width="0.8" pathLength="1" class="constellation"/>`;
    for (const pt of c.points) {
      ptParts.push(`M${(pt[0] - 1.6).toFixed(1)} ${pt[1]}a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0`);
    }
  }
  if (ptParts.length) {
    body += `<path d="${ptParts.join('')}" fill="#ECECF4" opacity="0.8"/>`;
  }
  return `<svg class="veil-stars" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g>${body}</g></svg>`;
}

function initAnalytics(): void {
  if (__BUILD_MODE__ !== 'production') return;
  if (document.head.querySelector('script[data-sdkn^="@vercel/analytics"]')) return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  s.dataset.sdkn = '@vercel/analytics/react';
  s.dataset.sdkv = '2.0.1';
  document.head.appendChild(s);
}

function bootstrap(): void {
  const root = document.getElementById('root');
  if (!root) return;

  const ssrLang = (root.getAttribute('data-ssr-lang') === 'en' ? 'en' : 'es') as Lang;
  let currentLang = resolveInitialLang();
  if (currentLang !== ssrLang) {
    applyLanguageDom(root, currentLang);
  } else {
    syncMeta(currentLang);
  }

  // ---------- Copy email ----------
  const copyStatusEl = document.getElementById('copy-status');
  const heroCopyNote = document.querySelector<HTMLElement>('#top .copy-note');
  const contactCopyNote = document.querySelector<HTMLElement>('#contacto .copy-note');
  let copyTimer: number | null = null;

  const clearCopyFeedback = () => {
    if (copyTimer !== null) {
      window.clearTimeout(copyTimer);
      copyTimer = null;
    }
    if (copyStatusEl) copyStatusEl.textContent = '';
    if (heroCopyNote) heroCopyNote.textContent = '';
    if (contactCopyNote) contactCopyNote.textContent = '';
  };

  for (const btn of document.querySelectorAll<HTMLButtonElement>('.copy')) {
    btn.addEventListener('click', () => {
      const source = btn.closest('#contacto') ? 'contact' : 'hero';
      void copyText(PORTFOLIO_EMAIL).then((ok: boolean) => {
        const msg = ok ? runtimeCopy[currentLang].copied : runtimeCopy[currentLang].copyFailed;
        if (copyStatusEl) copyStatusEl.textContent = msg;
        if (heroCopyNote) heroCopyNote.textContent = source === 'hero' ? msg : '';
        if (contactCopyNote) contactCopyNote.textContent = source === 'contact' ? msg : '';
        if (copyTimer !== null) window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(clearCopyFeedback, ok ? 3200 : 6000);
      });
    });
  }

  // ---------- Language toggle ----------
  const replayNoteEl = document.getElementById('replay-note');
  let replayNoteTimer: number | null = null;

  for (const btn of document.querySelectorAll<HTMLButtonElement>('.lang button')) {
    btn.addEventListener('click', () => {
      const next: Lang = btn.textContent?.trim() === 'EN' ? 'en' : 'es';
      currentLang = next;
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // ignore storage failure
      }
      applyLanguageDom(root, next);
      clearCopyFeedback();
      if (replayNoteEl) replayNoteEl.textContent = '';
    });
  }

  // ---------- Concealment ----------
  const veilEl = document.getElementById('concealment');
  const inertRoot = document.querySelector<HTMLElement>('.page-inert-root');
  const mainEl = document.getElementById('main');
  const heroSealEl = document.getElementById('seal');

  let concealing = false;
  let safetyTimer: number | null = null;
  let returnFocusEl: HTMLElement | null = null;
  let onKeyDown: ((e: KeyboardEvent) => void) | null = null;

  const aimVeil = () => {
    if (!veilEl || !heroSealEl) return;
    const veilSeal = veilEl.querySelector<HTMLElement>('.veil-seal');
    if (!veilSeal) return;
    const target = heroSealEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const size = veilSeal.offsetWidth;
    const visible = target.width > 0 && size > 0 && target.top < vh * 0.9 && target.bottom > vh * 0.1;
    if (!visible) {
      veilEl.classList.remove('lands');
      return;
    }
    const dx = target.left + target.width / 2 - vw / 2;
    const dy = target.top + target.height / 2 - vh / 2;
    veilEl.style.setProperty('--tx', `${dx.toFixed(1)}px`);
    veilEl.style.setProperty('--ty', `${dy.toFixed(1)}px`);
    veilEl.style.setProperty('--k', (target.width / size).toFixed(4));
    veilEl.classList.add('lands');
  };

  const finishConcealment = () => {
    if (safetyTimer !== null) {
      window.clearTimeout(safetyTimer);
      safetyTimer = null;
    }
    if (onKeyDown) {
      document.removeEventListener('keydown', onKeyDown);
      onKeyDown = null;
    }
    const wasConcealing = concealing;
    concealing = false;
    if (wasConcealing) {
      markConcealmentRevealed();
    }
    document.documentElement.classList.remove('is-concealing', 'is-first', 'is-gentle');
    if (inertRoot) inertRoot.inert = false;
    if (veilEl) {
      veilEl.hidden = true;
      veilEl.className = 'concealment';
      veilEl.textContent = '';
    }
    if (wasConcealing) {
      const target = returnFocusEl;
      if (target && target.isConnected) {
        target.focus({ preventScroll: true });
      } else {
        mainEl?.focus({ preventScroll: true });
      }
      returnFocusEl = null;
    }
  };

  const startConcealment = (isGentle: boolean, triggerEl: HTMLElement | null = null) => {
    if (!veilEl) return;
    if (window.matchMedia?.('(forced-colors: active)').matches) {
      finishConcealment();
      return;
    }
    concealing = true;
    returnFocusEl = triggerEl;
    document.documentElement.classList.add('is-concealing');
    document.documentElement.classList.toggle('is-gentle', isGentle);
    if (inertRoot) inertRoot.inert = true;

    const veilLayer = document.createElement('div');
    veilLayer.className = 'veil-layer';
    veilLayer.setAttribute('aria-hidden', 'true');
    veilLayer.innerHTML = buildVeilStarfieldSvg();
    veilLayer.addEventListener('animationend', (e) => {
      if (e.target === veilLayer) finishConcealment();
    });

    const veilSeal = document.createElement('div');
    veilSeal.className = 'veil-seal';
    veilSeal.setAttribute('aria-hidden', 'true');
    if (heroSealEl) {
      const clonedSeal = heroSealEl.cloneNode(true) as SVGSVGElement;
      clonedSeal.removeAttribute('id');
      veilSeal.appendChild(clonedSeal);
    }

    const skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.id = 'skip';
    skipBtn.className = 'skip';
    skipBtn.innerHTML = `<span>${runtimeCopy[currentLang].skip}</span><kbd>Esc</kbd>`;
    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      finishConcealment();
    });

    veilEl.textContent = '';
    veilEl.append(veilLayer, veilSeal, skipBtn);
    veilEl.hidden = false;
    veilEl.onclick = finishConcealment;

    if (isGentle) {
      veilEl.classList.remove('lands');
      if (replayNoteEl) {
        replayNoteEl.textContent = runtimeCopy[currentLang].gentle;
        if (replayNoteTimer !== null) window.clearTimeout(replayNoteTimer);
        replayNoteTimer = window.setTimeout(() => {
          replayNoteEl.textContent = '';
        }, 4000);
      }
    } else {
      aimVeil();
      document.fonts?.ready.then(() => {
        if (concealing) aimVeil();
      });
    }

    veilEl.classList.add('run');
    skipBtn.focus({ preventScroll: true });

    onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finishConcealment();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        skipBtn.focus({ preventScroll: true });
      }
    };
    document.addEventListener('keydown', onKeyDown);
    safetyTimer = window.setTimeout(finishConcealment, 2200);
  };

  const initialPolicy = resolveConcealmentPolicy();
  if (initialPolicy.shouldConceal) {
    startConcealment(initialPolicy.isGentle);
  } else {
    document.documentElement.classList.remove('is-concealing', 'is-first', 'is-gentle');
  }

  const replayBtn = document.querySelector<HTMLButtonElement>('.js-replay');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      const gentle = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
      startConcealment(gentle, replayBtn);
    });
  }

  // ---------- Interactive App Calorías Phone ----------
  const phoneEl = document.getElementById('telefono');
  if (phoneEl) {
    const tabBtns = TAB_IDS.map((id) => document.getElementById(`tab-${id}`) as HTMLButtonElement | null);
    const panels = TAB_IDS.map((id) => document.getElementById(`scr-${id}`) as HTMLElement | null);
    const flowBtns = Array.from(phoneEl.querySelectorAll<HTMLButtonElement>('.phone-flows button'));
    const navSpans = Array.from(phoneEl.querySelectorAll<HTMLElement>('.cal-nav > span'));
    const capBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('#calorias .cap-btn'));

    let activeTab: PhoneTab = 'hoy';
    let activeFlow: PhoneAddFlow = '';
    let moreOpen = false;
    let agregarHydrated = false;
    let alimentosHydrated = false;
    let progresoHydrated = false;

    type PhonePanelsData = {
      readonly agregar: string;
      readonly alimentos: string;
      readonly progreso: string;
    };
    let loadedPanels: PhonePanelsData | null = null;
    let panelsLoadPromise: Promise<PhonePanelsData> | null = null;

    const loadPhonePanels = (): Promise<PhonePanelsData> => {
      if (loadedPanels) return Promise.resolve(loadedPanels);
      if (!panelsLoadPromise) {
        panelsLoadPromise = import('virtual:portfolio-phone-panels').then((m) => {
          loadedPanels = m.phonePanels;
          return loadedPanels;
        });
      }
      return panelsLoadPromise;
    };

    // Prefetch inactive phone screens only when user interacts or scrolls near #telefono
    const schedulePrefetch = () => {
      void loadPhonePanels();
    };
    phoneEl.addEventListener('pointerenter', schedulePrefetch, { once: true, passive: true });
    phoneEl.addEventListener('touchstart', schedulePrefetch, { once: true, passive: true });
    phoneEl.addEventListener('focusin', schedulePrefetch, { once: true });
    if (typeof window.IntersectionObserver === 'function') {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            obs.disconnect();
            schedulePrefetch();
          }
        },
        { rootMargin: '200px 0px' },
      );
      obs.observe(phoneEl);
    }

    const setMoreMenu = (open: boolean, focusFirst = false) => {
      moreOpen = open;
      const moreBtn = phoneEl.querySelector<HTMLButtonElement>('.cal-more');
      const menu = phoneEl.querySelector<HTMLElement>('#cal-more-menu');
      if (moreBtn) moreBtn.setAttribute('aria-expanded', String(open));
      if (menu) menu.hidden = !open;
      if (open && focusFirst) {
        window.requestAnimationFrame(() => {
          menu?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
        });
      }
    };

    const openSubFlowFromInside = (flow: PhoneAddFlow) => {
      const returningFrom = activeFlow;
      selectPhoneView('agregar', flow);
      window.requestAnimationFrame(() => {
        if (flow === '') {
          if (returningFrom === 'completar') {
            phoneEl.querySelector<HTMLButtonElement>('.cal-complete-entry')?.focus({ preventScroll: true });
          } else {
            phoneEl.querySelector<HTMLButtonElement>('.cal-more')?.focus({ preventScroll: true });
          }
        } else {
          phoneEl
            .querySelector<HTMLButtonElement>(`.cal-view[data-view="${flow}"] .cal-back`)
            ?.focus({ preventScroll: true });
        }
      });
    };

    const hydrateAgregar = (panel: HTMLElement, html: string) => {
      if (agregarHydrated) return;
      agregarHydrated = true;
      panel.innerHTML = html;

      panel.querySelector<HTMLButtonElement>('.cal-photo')?.addEventListener('click', () => {
        openSubFlowFromInside('foto');
      });

      const moreBtn = panel.querySelector<HTMLButtonElement>('.cal-more');
      const photoRow = panel.querySelector<HTMLElement>('.cal-photo-row');
      moreBtn?.addEventListener('click', () => {
        setMoreMenu(!moreOpen, !moreOpen);
      });
      photoRow?.addEventListener('keydown', (e) => {
        if (moreOpen && e.key === 'Escape') {
          e.stopPropagation();
          setMoreMenu(false);
          moreBtn?.focus();
        }
      });
      document.addEventListener('click', (e) => {
        if (moreOpen && photoRow && !photoRow.contains(e.target as Node)) {
          setMoreMenu(false);
        }
      });

      const menuBtns = panel.querySelectorAll<HTMLButtonElement>('#cal-more-menu button');
      menuBtns[0]?.addEventListener('click', () => openSubFlowFromInside('voz'));
      menuBtns[1]?.addEventListener('click', () => openSubFlowFromInside('codigo'));

      panel.querySelector<HTMLButtonElement>('.cal-complete-entry')?.addEventListener('click', () => {
        openSubFlowFromInside('completar');
      });

      for (const backBtn of panel.querySelectorAll<HTMLButtonElement>('.cal-back')) {
        backBtn.addEventListener('click', () => openSubFlowFromInside(''));
      }
    };

    const hydrateAlimentos = (panel: HTMLElement, html: string) => {
      if (alimentosHydrated) return;
      alimentosHydrated = true;
      panel.innerHTML = html;
    };

    const hydrateProgreso = (panel: HTMLElement, html: string) => {
      if (progresoHydrated) return;
      progresoHydrated = true;
      panel.innerHTML = html;

      const dayBtns = Array.from(panel.querySelectorAll<HTMLButtonElement>('.cal-day-picks button'));
      const hitCircles = Array.from(panel.querySelectorAll<SVGCircleElement>('circle.cal-hit'));
      const ptCircles = Array.from(panel.querySelectorAll<SVGCircleElement>('circle.cal-pt'));
      const guideLine = panel.querySelector<SVGLineElement>('line.cal-trend-guide');
      const readoutDay = panel.querySelector<HTMLElement>('.cal-trend-day');
      const readoutVal = panel.querySelector<HTMLElement>('.cal-trend-val');
      const liveRegion = panel.querySelector<HTMLElement>('#trend-readout');

      const selectDay = (idx: number, focusBtn = false) => {
        const pt = WEIGHT_TREND_7D[idx];
        if (!pt) return;
        dayBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
        ptCircles.forEach((c, i) => {
          c.classList.toggle('is-on', i === idx);
          c.setAttribute('r', i === idx ? '4.2' : '3');
        });
        if (guideLine) {
          const x = hitCircles[idx]?.getAttribute('cx');
          if (x) {
            guideLine.setAttribute('x1', x);
            guideLine.setAttribute('x2', x);
          }
        }
        const formatted = `${formatWeightKg(pt.kg)} kg`;
        if (readoutDay) readoutDay.textContent = pt.fullDay;
        if (readoutVal) readoutVal.textContent = formatted;
        if (liveRegion) liveRegion.textContent = `${pt.fullDay}: ${formatted}`;
        if (focusBtn) dayBtns[idx]?.focus();
      };

      hitCircles.forEach((c, idx) => {
        c.addEventListener('click', () => selectDay(idx, false));
      });
      dayBtns.forEach((b, idx) => {
        b.addEventListener('click', () => selectDay(idx, false));
        b.addEventListener('keydown', (e) => {
          const next = resolveWrapKeyIndex(e.key, idx, WEIGHT_TREND_7D.length);
          if (next === null) return;
          e.preventDefault();
          selectDay(next, true);
        });
      });
    };

    const selectPhoneView = (tab: PhoneTab, flow: PhoneAddFlow = '') => {
      activeTab = tab;
      activeFlow = tab === 'agregar' ? flow : '';
      setMoreMenu(false);

      TAB_IDS.forEach((id, i) => {
        const isSel = id === activeTab;
        const btn = tabBtns[i];
        if (btn) {
          btn.setAttribute('aria-selected', String(isSel));
          btn.tabIndex = isSel ? 0 : -1;
        }
        const panel = panels[i];
        if (panel) {
          panel.hidden = !isSel;
          if (isSel && id !== 'hoy') {
            const mountPanel = (data: PhonePanelsData) => {
              if (id === 'agregar') {
                hydrateAgregar(panel, data.agregar);
                const viewKey = activeFlow || 'main';
                for (const v of phoneEl.querySelectorAll<HTMLElement>('#scr-agregar .cal-view')) {
                  v.hidden = v.dataset.view !== viewKey;
                }
              } else if (id === 'alimentos') {
                hydrateAlimentos(panel, data.alimentos);
              } else if (id === 'progreso') {
                hydrateProgreso(panel, data.progreso);
              }
            };
            if (loadedPanels) {
              mountPanel(loadedPanels);
            } else {
              void loadPhonePanels().then(mountPanel);
            }
          }
        }
        navSpans[i]?.classList.toggle('is-on', isSel);
      });

      if (activeTab === 'agregar' && loadedPanels) {
        const viewKey = activeFlow || 'main';
        for (const v of phoneEl.querySelectorAll<HTMLElement>('#scr-agregar .cal-view')) {
          v.hidden = v.dataset.view !== viewKey;
        }
      }

      FLOW_IDS.forEach((fid, i) => {
        flowBtns[i]?.setAttribute('aria-pressed', String(activeTab === 'agregar' && activeFlow === fid));
      });

      CAP_TARGETS.forEach((cap, i) => {
        capBtns[i]?.setAttribute(
          'aria-pressed',
          String(activeTab === cap.tab && activeFlow === cap.flow),
        );
      });
    };

    tabBtns.forEach((btn, idx) => {
      btn?.addEventListener('click', () => selectPhoneView(TAB_IDS[idx], ''));
      btn?.addEventListener('keydown', (e) => {
        const next = resolveWrapKeyIndex(e.key, idx, TAB_IDS.length);
        if (next === null) return;
        e.preventDefault();
        selectPhoneView(TAB_IDS[next], '');
        tabBtns[next]?.focus();
      });
    });

    flowBtns.forEach((btn, idx) => {
      const fid = FLOW_IDS[idx];
      btn.addEventListener('click', () => {
        const pressed = activeTab === 'agregar' && activeFlow === fid;
        selectPhoneView('agregar', pressed ? '' : fid);
      });
    });

    navSpans.forEach((span, idx) => {
      span.addEventListener('click', () => selectPhoneView(TAB_IDS[idx], ''));
    });

    capBtns.forEach((btn, idx) => {
      const cap = CAP_TARGETS[idx];
      if (!cap) return;
      btn.addEventListener('click', () => {
        const isSame = activeTab === cap.tab && activeFlow === cap.flow;
        selectPhoneView(isSame ? 'hoy' : cap.tab, isSame ? '' : cap.flow);
        const rect = phoneEl.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight) {
          const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
          phoneEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
  }

  initAnalytics();

  // Gently pre-warm mid-page sections after load so scrolling stays locked at 60fps with zero jank
  const warmScrollSections = () => {
    const run = () => document.documentElement.classList.add('cv-ready');
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 1200 });
    } else {
      window.setTimeout(run, 300);
    }
  };
  if (document.readyState === 'complete') {
    warmScrollSections();
  } else {
    window.addEventListener('load', warmScrollSections, { once: true });
  }
}

bootstrap();
