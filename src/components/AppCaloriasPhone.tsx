import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from 'react';
import {
  COMBOS,
  COMPLETE_DAY_SAMPLE,
  FOOD_CATALOG,
  FREQUENTS,
  MACROS,
  TODAY_BREAKFAST,
  VOICE_PARSED,
  WEEK_DAYS,
  type PhoneAddFlow,
  type PhoneTab,
} from '../data/appCaloriasCapture';
import { useLanguage } from '../i18n/LanguageContext';
import type { Messages } from '../i18n/types';
import { resolveWrapKeyIndex } from '../lib/phoneTrend';
import { PhoneWeightTrend } from './PhoneWeightTrend';

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

interface TabConfig {
  readonly id: PhoneTab;
  readonly labelKey: keyof Messages;
}

interface FlowConfig {
  readonly id: Exclude<PhoneAddFlow, ''>;
  readonly labelKey: keyof Messages;
}

const TAB_ORDER: readonly TabConfig[] = [
  { id: 'hoy', labelKey: 'cal.controls.hoy' },
  { id: 'agregar', labelKey: 'cal.controls.agregar' },
  { id: 'alimentos', labelKey: 'cal.controls.alimentos' },
  { id: 'progreso', labelKey: 'cal.controls.progreso' },
];

const FLOW_ORDER: readonly FlowConfig[] = [
  { id: 'voz', labelKey: 'cal.controls.voz' },
  { id: 'codigo', labelKey: 'cal.controls.codigo' },
  { id: 'foto', labelKey: 'cal.controls.foto' },
  { id: 'completar', labelKey: 'cal.controls.completar' },
];

export interface AppCaloriasPhoneProps {
  readonly activeTab: PhoneTab;
  readonly activeFlow: PhoneAddFlow;
  readonly onSelect: (tab: PhoneTab, flow?: PhoneAddFlow) => void;
  readonly figureRef?: RefObject<HTMLElement | null>;
}

export function AppCaloriasPhone({ activeTab, activeFlow, onSelect, figureRef }: AppCaloriasPhoneProps) {
  const { messages } = useLanguage();
  const [moreOpen, setMoreOpen] = useState(false);

  const photoRowRef = useRef<HTMLDivElement>(null);
  const moreBtnRef = useRef<HTMLButtonElement>(null);
  const completeBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuBtnRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<Partial<Record<PhoneTab, HTMLButtonElement | null>>>({});
  const backRefs = useRef<Partial<Record<Exclude<PhoneAddFlow, ''>, HTMLButtonElement | null>>>({});

  const selectView = (tab: PhoneTab, flow: PhoneAddFlow = '') => {
    setMoreOpen(false);
    onSelect(tab, flow);
  };

  useEffect(() => {
    setMoreOpen(false);
  }, [activeTab, activeFlow]);

  useEffect(() => {
    if (!moreOpen) return;
    const onDocClick = (event: MouseEvent) => {
      if (photoRowRef.current && !photoRowRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [moreOpen]);

  const handleTabKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    const nextIndex = resolveWrapKeyIndex(event.key, index, TAB_ORDER.length);
    if (nextIndex === null) return;

    event.preventDefault();
    const targetTab = TAB_ORDER[nextIndex].id;
    selectView(targetTab, '');
    tabRefs.current[targetTab]?.focus();
  };

  const openSubFlowFromInside = (flow: PhoneAddFlow) => {
    const returningFrom = activeFlow;
    selectView('agregar', flow);
    window.requestAnimationFrame(() => {
      if (flow === '') {
        if (returningFrom === 'completar') {
          completeBtnRef.current?.focus({ preventScroll: true });
        } else {
          moreBtnRef.current?.focus({ preventScroll: true });
        }
      } else {
        backRefs.current[flow]?.focus({ preventScroll: true });
      }
    });
  };

  const toggleMoreMenu = () => {
    setMoreOpen((prev) => {
      const next = !prev;
      if (next) {
        window.requestAnimationFrame(() => {
          firstMenuBtnRef.current?.focus({ preventScroll: true });
        });
      }
      return next;
    });
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (moreOpen && event.key === 'Escape') {
      event.stopPropagation();
      setMoreOpen(false);
      moreBtnRef.current?.focus();
    }
  };

  const activeAgregarView = activeTab === 'agregar' && activeFlow !== '' ? activeFlow : 'main';

  return (
    <figure ref={figureRef} className="phone-stage" id="telefono" aria-labelledby="telefono-cap">
      <div className="phone-tabs" role="tablist" aria-label={messages['cal.controls.tabsLabel']}>
        {TAB_ORDER.map((tab, index) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-controls={`scr-${tab.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectView(tab.id, '')}
              onKeyDown={(e) => handleTabKeyDown(index, e)}
            >
              {messages[tab.labelKey]}
            </button>
          );
        })}
      </div>

      <div className="phone-flows" role="group" aria-label={messages['cal.controls.flowsLabel']}>
        {FLOW_ORDER.map((flow) => {
          const pressed = activeTab === 'agregar' && activeFlow === flow.id;
          return (
            <button
              key={flow.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => selectView('agregar', pressed ? '' : flow.id)}
            >
              {messages[flow.labelKey]}
            </button>
          );
        })}
      </div>

      <div className="cal-phone" lang="es">
        <div className="cal-status" aria-hidden="true">
          <span>20:57</span>
          <span className="cal-sys">
            <i className="sig" />
            <i className="bat" />
          </span>
        </div>

        <div className="cal-screens">
          {/* Hoy */}
          <section
            className="cal-screen"
            id="scr-hoy"
            role="tabpanel"
            aria-labelledby="tab-hoy"
            tabIndex={0}
            hidden={activeTab !== 'hoy'}
          >
            {activeTab === 'hoy' ? (
              <>
            <div className="cal-top" aria-hidden="true">
              <span className="cal-chev">‹</span>
              <b>Hoy</b>
              <span className="cal-chev">›</span>
            </div>

            <ol
              className="cal-week"
              aria-label="Semana: sábado sin datos, domingo sin datos, lunes 1.973, martes 1.790, miércoles 2.288 por encima del objetivo, jueves 2.012, viernes hoy 1.636"
            >
              {WEEK_DAYS.map((item, idx) => {
                const cls = item.isOver ? 'is-over' : item.isToday ? 'is-today' : undefined;
                const barStyle: CssVars | undefined = item.height !== undefined ? { '--h': item.height } : undefined;
                return (
                  <li key={`${item.day}-${idx}`} className={cls} aria-hidden="true">
                    <span className="d">{item.day}</span>
                    <i className="bar" style={barStyle} />
                    <em>{item.kcal}</em>
                  </li>
                );
              })}
            </ol>

            <div className="cal-card">
              <div className="cal-remain">
                <div>
                  <small>Te quedan</small>
                  <p className="cal-big">
                    564<span>kcal</span>
                  </p>
                </div>
                <p className="cal-consumed">
                  <b>1.636</b> / 2.200 kcal
                  <br />
                  consumidas
                </p>
              </div>
              <div className="cal-progress" aria-hidden="true">
                <i style={{ width: '74%' }} />
              </div>
              <div className="cal-macros">
                {MACROS.map((macro) => {
                  const macroStyle: CssVars = { '--c': macro.colorVar, '--w': macro.width };
                  return (
                    <div key={macro.label} className="cal-macro" style={macroStyle}>
                      <p>
                        <span>{macro.label}</span>
                        <b>{macro.pct}</b>
                      </p>
                      <i aria-hidden="true">
                        <u />
                      </i>
                      <small>{macro.grams}</small>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="cal-head">
              <b>Lo que comiste</b>
              <span className="cal-mute">Tocá una para editarla</span>
            </div>

            <div className="cal-meal">
              <div className="cal-head cal-meal-head">
                <b>Desayuno</b>
                <span className="cal-link">Guardar como combo</span>
              </div>
              {TODAY_BREAKFAST.map((entry) => (
                <div key={entry.name} className="cal-entry">
                  <div className="cal-entry-top">
                    <p>
                      <b>{entry.name}</b> <span className="cal-mute">{entry.amount}</span>
                    </p>
                    <p>
                      <b>{entry.kcal}</b> <span className="cal-mute">kcal</span>
                    </p>
                    <span className="cal-dots" aria-hidden="true">
                      ···
                    </span>
                  </div>
                  <div className="cal-tags">
                    <span className="t-p">{entry.p}</span>
                    <span className="t-g">{entry.g}</span>
                    <span className="t-c">{entry.c}</span>
                  </div>
                </div>
              ))}
            </div>
              </>
            ) : null}
          </section>

          {/* Agregar */}
          <section
            className="cal-screen"
            id="scr-agregar"
            role="tabpanel"
            aria-labelledby="tab-agregar"
            tabIndex={0}
            hidden={activeTab !== 'agregar'}
          >
            {activeTab === 'agregar' ? (
              <>
            <div className="cal-view" data-view="main" hidden={activeAgregarView !== 'main'}>
              {activeAgregarView === 'main' ? (
                <>
              <div className="cal-titlebar">
                <b className="cal-h">Agregar</b>
                <span className="cal-kpill">
                  <i />
                  <b>1.636 kcal</b> · quedan 564
                </span>
              </div>
              <div className="cal-search">
                <svg aria-hidden="true">
                  <use href="#i-search" />
                </svg>
                Buscá un alimento
              </div>

              <div ref={photoRowRef} className="cal-photo-row" onKeyDown={handleMenuKeyDown}>
                <button type="button" className="cal-photo" onClick={() => openSubFlowFromInside('foto')}>
                  <span className="cal-cam" aria-hidden="true">
                    <svg>
                      <use href="#i-cam" />
                    </svg>
                  </span>
                  <span>
                    <b>Foto del plato</b>
                    <small>Estimar macros con tu foto</small>
                  </span>
                </button>
                <button
                  ref={moreBtnRef}
                  type="button"
                  className="cal-more"
                  aria-expanded={moreOpen}
                  aria-controls="cal-more-menu"
                  onClick={toggleMoreMenu}
                >
                  Más <span aria-hidden="true">⌄</span>
                </button>
                <div className="cal-menu" id="cal-more-menu" hidden={!moreOpen}>
                  <button
                    ref={firstMenuBtnRef}
                    type="button"
                    onClick={() => openSubFlowFromInside('voz')}
                  >
                    <svg aria-hidden="true">
                      <use href="#i-mic" />
                    </svg>
                    Dictar por voz
                  </button>
                  <button type="button" onClick={() => openSubFlowFromInside('codigo')}>
                    <svg aria-hidden="true">
                      <use href="#i-barcode" />
                    </svg>
                    Escanear código de barras
                  </button>
                </div>
              </div>

              <button
                ref={completeBtnRef}
                type="button"
                className="cal-complete-entry"
                onClick={() => openSubFlowFromInside('completar')}
              >
                <span className="cal-complete-badge" aria-hidden="true">
                  IA
                </span>
                <span>
                  <b>Completar el día</b>
                  <small>Armar prompt con lo que te queda (564 kcal)</small>
                </span>
                <span className="cal-chev" aria-hidden="true">
                  ›
                </span>
              </button>

              <div className="cal-head">
                <b>Combos</b>
                <span className="cal-mute">2 guardados</span>
              </div>
              <div className="cal-list">
                {COMBOS.map((combo) => (
                  <div key={combo.name} className="cal-li">
                    <div>
                      <b>{combo.name}</b>
                      <small>
                        <span className="cal-mute">{combo.meta}</span>
                        {combo.kcal}
                      </small>
                    </div>
                    <span className="cal-plus lg" aria-hidden="true">
                      +
                    </span>
                    <span className="cal-dots" aria-hidden="true">
                      ···
                    </span>
                  </div>
                ))}
              </div>

              <div className="cal-head">
                <b>Frecuentes</b>
                <span className="cal-mute">1 toque</span>
              </div>
              <div className="cal-list">
                {FREQUENTS.map((item) => (
                  <div key={item.name} className="cal-li">
                    <div>
                      <b>{item.name}</b>
                      <small>
                        <span className="cal-mute">{item.amount}</span>
                        {item.kcal}
                      </small>
                    </div>
                    <span className="cal-plus lg" aria-hidden="true">
                      +
                    </span>
                    <span className="cal-dots" aria-hidden="true">
                      ···
                    </span>
                  </div>
                ))}
              </div>
                </>
              ) : null}
            </div>

            {/* Subflujo Voz */}
            <div className="cal-view" data-view="voz" hidden={activeAgregarView !== 'voz'}>
              {activeAgregarView === 'voz' ? (
                <>
              <div className="cal-sub">
                <button
                  ref={(el) => {
                    backRefs.current.voz = el;
                  }}
                  type="button"
                  className="cal-back"
                  aria-label="Volver a Agregar"
                  onClick={() => openSubFlowFromInside('')}
                >
                  ‹
                </button>
                <b>Agregar por voz</b>
              </div>
              <div className="cal-mic">
                <span className="cal-mic-orb" aria-hidden="true">
                  <svg>
                    <use href="#i-mic" />
                  </svg>
                </span>
                <p>
                  <b>Listo</b>Revisá lo que entendí antes de guardar.
                </p>
              </div>
              <div className="cal-said">
                <small>Dijiste</small>
                <p>“dos huevos con pan, sin manteca”</p>
              </div>
              <div className="cal-head">
                <b>Interpretado</b>
                <span className="cal-mute">con / sin y medidas caseras</span>
              </div>
              <div className="cal-parse">
                {VOICE_PARSED.map((item) => (
                  <div key={item.name} className={`cal-li${item.excluded ? ' is-out' : ''}`}>
                    <div>
                      <b>{item.name}</b>
                      <small>{item.qty}</small>
                    </div>
                    <span className={`cal-rule ${item.excluded ? 'is-sin' : 'is-con'}`}>{item.rule}</span>
                  </div>
                ))}
              </div>
              <span className="cal-cta">Agregar 2 alimentos</span>
                </>
              ) : null}
            </div>

            {/* Subflujo Código de barras */}
            <div className="cal-view" data-view="codigo" hidden={activeAgregarView !== 'codigo'}>
              {activeAgregarView === 'codigo' ? (
                <>
              <div className="cal-sub">
                <button
                  ref={(el) => {
                    backRefs.current.codigo = el;
                  }}
                  type="button"
                  className="cal-back"
                  aria-label="Volver a Agregar"
                  onClick={() => openSubFlowFromInside('')}
                >
                  ‹
                </button>
                <b>Escanear código</b>
              </div>
              <div className="cal-viewfinder" aria-hidden="true">
                <span className="cal-corners" />
              </div>
              <p className="cal-hint">Apuntá la cámara al código de barras</p>
              <div className="cal-found">
                <span className="cal-ok">Encontrado</span>
                <div className="cal-food-top">
                  <p>
                    <b>Chocolinas Original</b>
                    <span className="cal-brand">Bagley</span>
                  </p>
                  <p>
                    <b>453</b> <span className="cal-mute">kcal</span>
                  </p>
                </div>
                <div className="cal-mac">
                  <span style={{ '--dot': 'var(--cal-protein)' } as CssVars}>
                    <span className="m">P</span>8,9
                  </span>
                  <span style={{ '--dot': 'var(--cal-fat)' } as CssVars}>
                    <span className="m">G</span>17
                  </span>
                  <span style={{ '--dot': 'var(--cal-carbs)' } as CssVars}>
                    <span className="m">C</span>66
                  </span>
                </div>
                <div className="cal-split" aria-hidden="true">
                  <i style={{ '--v': 8.9, '--c': 'var(--cal-protein)' } as CssVars} />
                  <i style={{ '--v': 17, '--c': 'var(--cal-fat)' } as CssVars} />
                  <i style={{ '--v': 66, '--c': 'var(--cal-carbs)' } as CssVars} />
                </div>
                <span className="cal-src">Valores cada 100 g · Open Food Facts</span>
              </div>
              <span className="cal-cta">Agregar porción</span>
                </>
              ) : null}
            </div>

            {/* Subflujo Foto del plato */}
            <div className="cal-view" data-view="foto" hidden={activeAgregarView !== 'foto'}>
              {activeAgregarView === 'foto' ? (
                <>
              <div className="cal-sub">
                <button
                  ref={(el) => {
                    backRefs.current.foto = el;
                  }}
                  type="button"
                  className="cal-back"
                  aria-label="Volver a Agregar"
                  onClick={() => openSubFlowFromInside('')}
                >
                  ‹
                </button>
                <b>Foto del plato</b>
              </div>
              <div className="cal-plate">
                <span className="cal-plate-img" aria-hidden="true" />
                <p>
                  <b>Foto lista</b>La estimación la hace tu propio chat de IA, sin API key en la app.
                </p>
              </div>
              <ol className="cal-steps">
                <li className="is-done">
                  <span className="n" aria-hidden="true">
                    1
                  </span>
                  <span>Copiá el pedido y pegalo en tu chat junto con la foto.</span>
                </li>
                <li className="is-done">
                  <span className="n" aria-hidden="true">
                    2
                  </span>
                  <span>Pegá acá la respuesta del chat.</span>
                </li>
              </ol>
              <div className="cal-paste">
                <p>
                  Pollo a la plancha, 180 g
                  <br />
                  Arroz blanco cocido, 150 g
                  <br />
                  Aceite de oliva, 1 cucharada
                </p>
              </div>
              <span className="cal-ok">Formato verificado: 3 alimentos</span>
              <span className="cal-cta">Revisar y agregar</span>
                </>
              ) : null}
            </div>

            {/* Subflujo Completar el día */}
            <div className="cal-view" data-view="completar" hidden={activeAgregarView !== 'completar'}>
              {activeAgregarView === 'completar' ? (
                <>
              <div className="cal-sub">
                <button
                  ref={(el) => {
                    backRefs.current.completar = el;
                  }}
                  type="button"
                  className="cal-back"
                  aria-label="Volver a Agregar"
                  onClick={() => openSubFlowFromInside('')}
                >
                  ‹
                </button>
                <b>Completar el día</b>
              </div>

              <p className="cal-cp-sample">{COMPLETE_DAY_SAMPLE.sampleNotice}</p>

              <div className="cal-cp-block">
                <small className="cal-cp-label">1. Prompt para tu chat (sin API key)</small>
                <p className="cal-cp-prompt">{COMPLETE_DAY_SAMPLE.prompt}</p>
              </div>

              <div className="cal-cp-block">
                <small className="cal-cp-label">2. JSON que pegás desde tu chat</small>
                <pre className="cal-cp-json">
                  <code>{COMPLETE_DAY_SAMPLE.json}</code>
                </pre>
              </div>

              <div className="cal-cp-result">
                <span className="cal-ok">{COMPLETE_DAY_SAMPLE.validatedBadge}</span>
                <p className="cal-cp-summary">
                  {COMPLETE_DAY_SAMPLE.resultSummary} <b>{COMPLETE_DAY_SAMPLE.updatedKcal}</b>
                </p>
                <p className="cal-cp-macros">{COMPLETE_DAY_SAMPLE.updatedMacros}</p>
              </div>
                </>
              ) : null}
            </div>
              </>
            ) : null}
          </section>

          {/* Alimentos */}
          <section
            className="cal-screen"
            id="scr-alimentos"
            role="tabpanel"
            aria-labelledby="tab-alimentos"
            tabIndex={0}
            hidden={activeTab !== 'alimentos'}
          >
            {activeTab === 'alimentos' ? (
              <>
            <div className="cal-titlebar">
              <b className="cal-h">Alimentos</b>
              <span className="cal-new">+ Nuevo</span>
            </div>
            <div className="cal-search">
              <svg aria-hidden="true">
                <use href="#i-search" />
              </svg>
              Buscar en tus alimentos
            </div>
            <div className="cal-meta">
              <span>Valores cada 100 g</span>
              <span>8 alimentos</span>
            </div>
            {FOOD_CATALOG.map((food) => (
              <div key={food.name} className="cal-food">
                <div className="cal-food-top">
                  <p>
                    <b>{food.name}</b>
                    {food.brand ? <span className="cal-brand">{food.brand}</span> : null}
                  </p>
                  <p>
                    <b>{food.kcal}</b> <span className="cal-mute">kcal</span>
                  </p>
                  <span className="cal-dots" aria-hidden="true">
                    ···
                  </span>
                </div>
                <div className="cal-mac">
                  <span style={{ '--dot': 'var(--cal-protein)' } as CssVars}>
                    <span className="m">P</span>
                    {food.p}
                  </span>
                  <span style={{ '--dot': 'var(--cal-fat)' } as CssVars}>
                    <span className="m">G</span>
                    {food.g}
                  </span>
                  <span style={{ '--dot': 'var(--cal-carbs)' } as CssVars}>
                    <span className="m">C</span>
                    {food.c}
                  </span>
                </div>
                <div className="cal-split" aria-hidden="true">
                  {food.split.map((seg, i) => (
                    <i key={i} style={{ '--v': seg.v, '--c': seg.c } as CssVars} />
                  ))}
                </div>
              </div>
            ))}
              </>
            ) : null}
          </section>

          {/* Progreso / Tendencia 7d */}
          <section
            className="cal-screen"
            id="scr-progreso"
            role="tabpanel"
            aria-labelledby="tab-progreso"
            tabIndex={0}
            hidden={activeTab !== 'progreso'}
          >
            {activeTab === 'progreso' ? (
              <>
            <div className="cal-titlebar">
              <b className="cal-h">Progreso</b>
            </div>
            <PhoneWeightTrend />
            <div className="cal-row">
              <b>Peso de hoy</b>
              <span className="cal-link cal-row-link">Anotar</span>
            </div>
            <div className="cal-card">
              <div className="cal-head cal-backup-head">
                <b>Respaldo</b>
              </div>
              <p className="cal-note">
                Tus datos viven en este dispositivo. Exportalos para guardarlos o pasarlos a otro teléfono.
              </p>
              <div className="cal-btn2" aria-hidden="true">
                <span>Exportar JSON</span>
                <span>Importar JSON</span>
              </div>
            </div>
              </>
            ) : null}
          </section>
        </div>

        <div className="cal-nav" aria-hidden="true">
          <span className={activeTab === 'hoy' ? 'is-on' : undefined} onClick={() => selectView('hoy', '')}>
            <svg>
              <use href="#i-clock" />
            </svg>
            Hoy
          </span>
          <span className={activeTab === 'agregar' ? 'is-on' : undefined} onClick={() => selectView('agregar', '')}>
            <svg>
              <use href="#i-plus" />
            </svg>
            Agregar
          </span>
          <span className={activeTab === 'alimentos' ? 'is-on' : undefined} onClick={() => selectView('alimentos', '')}>
            <svg>
              <use href="#i-list" />
            </svg>
            Alimentos
          </span>
          <span className={activeTab === 'progreso' ? 'is-on' : undefined} onClick={() => selectView('progreso', '')}>
            <svg>
              <use href="#i-bars" />
            </svg>
            Progreso
          </span>
        </div>
      </div>

      <figcaption id="telefono-cap">{messages['cal.controls.caption']}</figcaption>
    </figure>
  );
}
