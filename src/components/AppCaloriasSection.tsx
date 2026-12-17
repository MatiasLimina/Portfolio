import { useRef, useState } from 'react';
import type { PhoneAddFlow, PhoneTab } from '../data/appCaloriasCapture';
import { URLS } from '../data/urls';
import { useLanguage } from '../i18n/LanguageContext';
import type { Messages } from '../i18n/types';
import { AppCaloriasPhone } from './AppCaloriasPhone';
import { HowItsMadeBand } from './HowItsMadeBand';

interface CapabilityDefinition {
  readonly id: string;
  readonly tab: PhoneTab;
  readonly flow: PhoneAddFlow;
  readonly titleKey: keyof Messages;
  readonly bodyKey?: keyof Messages;
  readonly beforeCodeKey?: keyof Messages;
  readonly code1?: string;
  readonly middleCodeKey?: keyof Messages;
  readonly code2?: string;
  readonly afterCodeKey?: keyof Messages;
}

const CAPABILITIES: readonly CapabilityDefinition[] = [
  {
    id: 'cap-voz',
    tab: 'agregar',
    flow: 'voz',
    titleKey: 'cal.cap.voz.title',
    bodyKey: 'cal.cap.voz.body',
  },
  {
    id: 'cap-codigo',
    tab: 'agregar',
    flow: 'codigo',
    titleKey: 'cal.cap.codigo.title',
    beforeCodeKey: 'cal.cap.codigo.before',
    code1: 'BarcodeDetector',
    middleCodeKey: 'cal.cap.codigo.middle',
    code2: 'zxing-wasm',
    afterCodeKey: 'cal.cap.codigo.after',
  },
  {
    id: 'cap-foto',
    tab: 'agregar',
    flow: 'foto',
    titleKey: 'cal.cap.foto.title',
    bodyKey: 'cal.cap.foto.body',
  },
  {
    id: 'cap-veloz',
    tab: 'agregar',
    flow: '',
    titleKey: 'cal.cap.veloz.title',
    bodyKey: 'cal.cap.veloz.body',
  },
  {
    id: 'cap-progreso',
    tab: 'progreso',
    flow: '',
    titleKey: 'cal.cap.progreso.title',
    bodyKey: 'cal.cap.progreso.body',
  },
];

export function AppCaloriasSection() {
  const { messages } = useLanguage();
  const [activeTab, setActiveTab] = useState<PhoneTab>('hoy');
  const [activeFlow, setActiveFlow] = useState<PhoneAddFlow>('');
  const deviceRef = useRef<HTMLElement>(null);

  const handleSelect = (tab: PhoneTab, flow: PhoneAddFlow = '') => {
    setActiveTab(tab);
    setActiveFlow(tab === 'agregar' ? flow : '');
  };

  const handleCapabilityClick = (tab: PhoneTab, flow: PhoneAddFlow) => {
    const isSame = activeTab === tab && activeFlow === flow;
    handleSelect(isSame ? 'hoy' : tab, isSame ? '' : flow);

    const deviceEl = deviceRef.current;
    if (deviceEl && typeof deviceEl.scrollIntoView === 'function') {
      const rect = deviceEl.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight) {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        deviceEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section className="chapter lamina" id="calorias" aria-labelledby="calorias-title">
      <div className="folio">
        <div className="chapter-head">
          <svg className="phase" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
            <circle className="rim" cx="13" cy="13" r="9" />
            <circle className="lit" cx="13" cy="13" r="9" mask="url(#m-ph1)" />
          </svg>
          <h2 id="calorias-title">App Calorías</h2>
          <p className="status">
            <span className="dot" aria-hidden="true" />
            <span>{messages['cal.status']}</span>
          </p>
        </div>

        <div className="lamina-spread">
          <div className="spread-intro">
            <p className="lamina-summary">{messages['cal.summary']}</p>
            <div className="lamina-actions">
              <a
                className="act-primary"
                href={URLS.appCaloriasLive}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="live" aria-hidden="true" />
                <span>{messages['cal.open']}</span>{' '}
                <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
              <p className="private-note">{messages['cal.privateNote']}</p>
            </div>
          </div>

          <AppCaloriasPhone
            activeTab={activeTab}
            activeFlow={activeFlow}
            onSelect={handleSelect}
            figureRef={deviceRef}
          />

          <div className="spread-caps">
            <h3 className="sub-title">{messages['cal.doesTitle']}</h3>
            <ul className="cap-list">
              {CAPABILITIES.map((cap) => {
                const pressed = activeTab === cap.tab && activeFlow === cap.flow;
                return (
                  <li key={cap.id}>
                    <button
                      type="button"
                      className="cap-btn"
                      aria-controls="device"
                      aria-pressed={pressed}
                      onClick={() => handleCapabilityClick(cap.tab, cap.flow)}
                    >
                      {messages[cap.titleKey]}
                    </button>
                    <span className="cap-text">
                      {cap.bodyKey ? messages[cap.bodyKey] : null}
                      {cap.beforeCodeKey ? messages[cap.beforeCodeKey] : null}
                      {cap.code1 ? <code>{cap.code1}</code> : null}
                      {cap.middleCodeKey ? messages[cap.middleCodeKey] : null}
                      {cap.code2 ? <code>{cap.code2}</code> : null}
                      {cap.afterCodeKey ? messages[cap.afterCodeKey] : null}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <HowItsMadeBand />

        <p className="lamina-closing">
          <a className="act-link" href="#mstack">
            {messages['cal.builtWithMstack']}
          </a>
        </p>
      </div>
    </section>
  );
}
