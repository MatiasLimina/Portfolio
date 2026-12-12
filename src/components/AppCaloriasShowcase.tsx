import type { CSSProperties, KeyboardEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { AddFlow, DeviceTab, PortfolioContent } from '../data/content';
import {
  COMBOS,
  FOOD_CATALOG,
  FREQUENTS,
  MACROS,
  TODAY_BREAKFAST,
  URLS,
  VOICE_PARSED,
  WEEK_DAYS,
} from '../data/content';

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

interface AppCaloriasShowcaseProps {
  content: PortfolioContent;
}

const TAB_ORDER: { id: DeviceTab; key: 'hoy' | 'agregar' | 'alimentos' | 'progreso' }[] = [
  { id: 'hoy', key: 'hoy' },
  { id: 'agregar', key: 'agregar' },
  { id: 'alimentos', key: 'alimentos' },
  { id: 'progreso', key: 'progreso' },
];

const FLOW_ORDER: { id: Exclude<AddFlow, ''>; key: 'voz' | 'codigo' | 'foto' }[] = [
  { id: 'voz', key: 'voz' },
  { id: 'codigo', key: 'codigo' },
  { id: 'foto', key: 'foto' },
];

export function AppCaloriasShowcase({ content }: AppCaloriasShowcaseProps) {
  const [activeTab, setActiveTab] = useState<DeviceTab>('hoy');
  const [activeFlow, setActiveFlow] = useState<AddFlow>('');
  const [moreOpen, setMoreOpen] = useState(false);

  const deviceRef = useRef<HTMLElement>(null);
  const photoRowRef = useRef<HTMLDivElement>(null);
  const moreBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuBtnRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<Partial<Record<DeviceTab, HTMLButtonElement | null>>>({});
  const backRefs = useRef<Partial<Record<Exclude<AddFlow, ''>, HTMLButtonElement | null>>>({});

  const show = (tab: DeviceTab, flow: AddFlow = '') => {
    setActiveTab(tab);
    setActiveFlow(tab === 'agregar' ? flow : '');
    setMoreOpen(false);
  };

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
    let nextIndex = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % TAB_ORDER.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TAB_ORDER.length - 1;
    }
    if (nextIndex < 0) return;

    event.preventDefault();
    const targetTab = TAB_ORDER[nextIndex].id;
    show(targetTab, '');
    tabRefs.current[targetTab]?.focus();
  };

  const openSubFlowFromInside = (flow: AddFlow) => {
    show('agregar', flow);
    window.requestAnimationFrame(() => {
      if (flow === '') {
        moreBtnRef.current?.focus({ preventScroll: true });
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

  const handleCapabilityClick = (tab: DeviceTab, flow: AddFlow) => {
    const isSame = activeTab === tab && activeFlow === flow;
    show(isSame ? 'hoy' : tab, isSame ? '' : flow);
    const deviceEl = deviceRef.current;
    if (deviceEl) {
      const rect = deviceEl.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight) {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        deviceEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    }
  };

  const activeAgregarView = activeTab === 'agregar' && activeFlow !== '' ? activeFlow : 'main';

  return (
    <section className="lamina" id="app-calorias" aria-labelledby="app-title">
      <div className="folio spread">
        <div className="spread-intro">
          <h2 className="section-title" id="app-title">
            {content.app.title}
          </h2>
          <p className="status">
            <span className="moon-dot" aria-hidden="true" />
            <span>{content.app.status}</span>
          </p>
          <p className="lamina-summary">{content.app.summary}</p>
          <div className="lamina-actions">
            <a className="cta-moon" href={URLS.appCalorias} target="_blank" rel="noopener noreferrer">
              <span className="moon-dot" aria-hidden="true" />
              <span>app-calorias-personal.vercel.app</span>
              <span className="sr-only">{content.srNewTab}</span>
            </a>
            <p className="private-note">{content.app.privateNote}</p>
          </div>
        </div>

        <figure ref={deviceRef} className="device" id="device" aria-labelledby="device-cap">
          <div className="device-tabs" role="tablist" aria-label={content.app.controls.tabsLabel}>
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
                  onClick={() => show(tab.id, '')}
                  onKeyDown={(e) => handleTabKeyDown(index, e)}
                >
                  {content.app.controls[tab.key]}
                </button>
              );
            })}
          </div>

          <div className="device-flows" role="group" aria-label={content.app.controls.flowsLabel}>
            {FLOW_ORDER.map((flow) => {
              const pressed = activeTab === 'agregar' && activeFlow === flow.id;
              return (
                <button
                  key={flow.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => show('agregar', pressed ? '' : flow.id)}
                >
                  {content.app.controls[flow.key]}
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
                  <div className="cal-head" style={{ margin: '.75em 0 0' }}>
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
                <div className="cal-view" data-view="main" hidden={activeAgregarView !== 'main'}>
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
                </div>

                {/* Subflujo Voz */}
                <div className="cal-view" data-view="voz" hidden={activeAgregarView !== 'voz'}>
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
                </div>

                {/* Subflujo Código de barras */}
                <div className="cal-view" data-view="codigo" hidden={activeAgregarView !== 'codigo'}>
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
                </div>

                {/* Subflujo Foto del plato */}
                <div className="cal-view" data-view="foto" hidden={activeAgregarView !== 'foto'}>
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
                </div>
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
              </section>

              {/* Progreso */}
              <section
                className="cal-screen"
                id="scr-progreso"
                role="tabpanel"
                aria-labelledby="tab-progreso"
                tabIndex={0}
                hidden={activeTab !== 'progreso'}
              >
                <div className="cal-titlebar">
                  <b className="cal-h">Progreso</b>
                </div>
                <div className="cal-card">
                  <div className="cal-head" style={{ margin: 0 }}>
                    <b>Peso</b>
                    <span className="cal-mute">Tendencia móvil de 7 días</span>
                  </div>
                  <svg
                    className="cal-spark"
                    viewBox="0 0 240 84"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label="Curva ilustrativa: pesajes diarios y su promedio móvil de 7 días, en descenso suave"
                  >
                    <defs>
                      <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#a896f8" stopOpacity=".32" />
                        <stop offset="1" stopColor="#a896f8" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <g stroke="rgba(255,255,255,.06)">
                      <path d="M0 20H240M0 42H240M0 64H240" />
                    </g>
                    <path d="M6 30C40 32 60 36 86 38S140 46 166 50 214 56 234 58V84H6Z" fill="url(#spark-fill)" />
                    <path
                      d="M6 30C40 32 60 36 86 38S140 46 166 50 214 56 234 58"
                      fill="none"
                      stroke="#a896f8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    <g fill="#cfcbe0" fillOpacity=".55">
                      <circle cx="6" cy="24" r="2.4" />
                      <circle cx="44" cy="40" r="2.4" />
                      <circle cx="82" cy="30" r="2.4" />
                      <circle cx="120" cy="47" r="2.4" />
                      <circle cx="158" cy="42" r="2.4" />
                      <circle cx="196" cy="60" r="2.4" />
                      <circle cx="234" cy="54" r="2.4" />
                    </g>
                  </svg>
                  <div className="cal-days" aria-hidden="true">
                    <span>mié</span>
                    <span>jue</span>
                    <span>vie</span>
                    <span>sáb</span>
                    <span>dom</span>
                    <span>lun</span>
                    <span>mar</span>
                  </div>
                </div>
                <div className="cal-row">
                  <b>Peso de hoy</b>
                  <span className="cal-link" style={{ fontSize: '.66em' }}>
                    Anotar
                  </span>
                </div>
                <div className="cal-card">
                  <div className="cal-head" style={{ margin: '0 0 .4em' }}>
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
              </section>
            </div>

            <div className="cal-nav" aria-hidden="true">
              <span className={activeTab === 'hoy' ? 'is-on' : undefined} onClick={() => show('hoy', '')}>
                <svg>
                  <use href="#i-clock" />
                </svg>
                Hoy
              </span>
              <span className={activeTab === 'agregar' ? 'is-on' : undefined} onClick={() => show('agregar', '')}>
                <svg>
                  <use href="#i-plus" />
                </svg>
                Agregar
              </span>
              <span className={activeTab === 'alimentos' ? 'is-on' : undefined} onClick={() => show('alimentos', '')}>
                <svg>
                  <use href="#i-list" />
                </svg>
                Alimentos
              </span>
              <span className={activeTab === 'progreso' ? 'is-on' : undefined} onClick={() => show('progreso', '')}>
                <svg>
                  <use href="#i-bars" />
                </svg>
                Progreso
              </span>
            </div>
          </div>

          <figcaption id="device-cap">{content.app.controls.caption}</figcaption>
        </figure>

        <aside className="spread-ficha ficha-tecnica" aria-labelledby="ficha-title">
          <h3 id="ficha-title">{content.app.sheetTitle}</h3>
          <dl>
            <div>
              <dt>{content.app.stackLabel}</dt>
              <dd>{content.app.stackValue}</dd>
            </div>
            <div>
              <dt>{content.app.engLabel}</dt>
              <dd>{content.app.engValue}</dd>
            </div>
          </dl>
        </aside>

        <div className="spread-caps">
          <h3 className="sub-title">{content.app.doesTitle}</h3>
          <ul className="cap-list">
            {content.app.capabilities.map((cap) => {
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
                    {cap.title}
                  </button>
                  <span className="cap-text">
                    {cap.bodyBeforeCode ?? null}
                    {cap.code1 ? <code>{cap.code1}</code> : null}
                    {cap.bodyMiddle ?? null}
                    {cap.code2 ? <code>{cap.code2}</code> : null}
                    {cap.bodyAfterCode ?? null}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
