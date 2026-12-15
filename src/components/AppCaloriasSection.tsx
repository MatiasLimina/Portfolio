import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { URLS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { generateBarcodeBars } from '../lib/rng';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { TestSky48 } from './TestSky48';
import { WeightTrendChart } from './WeightTrendChart';

type TabId = 'ui' | 'arch' | 'tests';

const TAB_ORDER: readonly TabId[] = ['ui', 'arch', 'tests'];

export function AppCaloriasSection() {
  const { messages } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>('ui');
  const [completeOpen, setCompleteOpen] = useState(false);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    ui: null,
    arch: null,
    tests: null,
  });

  const barcodeBars = useMemo(() => generateBarcodeBars(), []);

  const handleTabKeyDown = (tab: TabId, e: KeyboardEvent<HTMLButtonElement>): void => {
    const idx = TAB_ORDER.indexOf(tab);
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % TAB_ORDER.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TAB_ORDER.length - 1;
    if (next === null) return;
    e.preventDefault();
    const targetTab = TAB_ORDER[next];
    setActiveTab(targetTab);
    tabRefs.current[targetTab]?.focus();
  };

  return (
    <section className="chapter" id="calorias" aria-labelledby="calorias-title">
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
      </div>

      <div className="folio grid dossier">
        <div className="dossier-margin">
          <dl>
            <div>
              <dt>{messages['cal.builtLabel']}</dt>
              <dd>{messages['cal.built']}</dd>
            </div>
          </dl>
          <dl>
            <div>
              <dt>{messages['cal.kindLabel']}</dt>
              <dd>{messages['cal.kind']}</dd>
            </div>
          </dl>
          <dl>
            <div>
              <dt>{messages['cal.proofTitle']}</dt>
              <dd>
                <span className="figure-line">
                  <span className="num">48</span> {messages['cal.proofTestsText']}
                </span>
                <span className="figure-line">
                  <span className="num">8</span> {messages['cal.proofAdrsText']}
                </span>
                <span className="figure-line">{messages['cal.proofE2e']}</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="dossier-intro">
          <p className="lead">{messages['cal.lead']}</p>
        </div>

        <div className="dossier-actions">
          <a className="act-primary" href={URLS.appCaloriasLive} target="_blank" rel="noopener">
            <span className="live" aria-hidden="true" />
            <span>{messages['cal.open']}</span>
            <span className="sr-only">{messages['a11y.newtab']}</span>
          </a>
          <a className="act-link" href={URLS.appCaloriasRepo} target="_blank" rel="noopener">
            <span>{messages['cal.code']}</span>
            <span className="sr-only">{messages['a11y.newtab']}</span>
          </a>
        </div>

        <figure className="plate" aria-labelledby="plate-caption">
          <div className="plate-frame">
            <div className="views" role="tablist" aria-label={messages['plate.tabs']}>
              <button
                ref={(el) => {
                  tabRefs.current.ui = el;
                }}
                role="tab"
                type="button"
                id="tab-ui"
                aria-controls="view-ui"
                aria-selected={activeTab === 'ui'}
                tabIndex={activeTab === 'ui' ? 0 : -1}
                onClick={() => setActiveTab('ui')}
                onKeyDown={(e) => handleTabKeyDown('ui', e)}
              >
                {messages['plate.tUiPre']}
                <span className="nobr">{messages['plate.tUiNobr']}</span>
                {messages['plate.tUiSuf']}
              </button>
              <button
                ref={(el) => {
                  tabRefs.current.arch = el;
                }}
                role="tab"
                type="button"
                id="tab-arch"
                aria-controls="view-arch"
                aria-selected={activeTab === 'arch'}
                tabIndex={activeTab === 'arch' ? 0 : -1}
                onClick={() => setActiveTab('arch')}
                onKeyDown={(e) => handleTabKeyDown('arch', e)}
              >
                {messages['plate.tArch']}
              </button>
              <button
                ref={(el) => {
                  tabRefs.current.tests = el;
                }}
                role="tab"
                type="button"
                id="tab-tests"
                aria-controls="view-tests"
                aria-selected={activeTab === 'tests'}
                tabIndex={activeTab === 'tests' ? 0 : -1}
                onClick={() => setActiveTab('tests')}
                onKeyDown={(e) => handleTabKeyDown('tests', e)}
              >
                {messages['plate.tTests']}
              </button>
            </div>

            <div className="screen">
              {/* Tab 1: interfaz local-first */}
              <div role="tabpanel" id="view-ui" aria-labelledby="tab-ui" tabIndex={0} hidden={activeTab !== 'ui'}>
                <div className="ui">
                  <div className="ui-day">
                    <div className="app-bar">
                      <strong>{messages['today.title']}</strong>
                      <span>{messages['today.goal']}</span>
                    </div>
                    <div className="today">
                      <svg
                        className="ring"
                        viewBox="0 0 120 120"
                        role="img"
                        aria-label={messages['today.ringLabel']}
                      >
                        <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(154,163,188,.18)" strokeWidth="9" />
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="#7AD8F7"
                          strokeWidth="9"
                          strokeLinecap="round"
                          pathLength={100}
                          strokeDasharray="78.1 100"
                          transform="rotate(-90 60 60)"
                        />
                        <text className="ring-label ring-big" x="60" y="62">
                          {messages['today.kcal']}
                        </text>
                        <text className="ring-label ring-small" x="60" y="80">
                          {messages['today.left']}
                        </text>
                      </svg>
                      <div className="macro">
                        <div className="macro-row">
                          <div className="mrow">
                            <span>{messages['today.protein']}</span>
                            <span>
                              <b>112</b> / 140 g
                            </span>
                          </div>
                          <div className="bar">
                            <i style={{ width: '80%', background: '#7AD8F7' }} />
                          </div>
                        </div>
                        <div className="macro-row">
                          <div className="mrow">
                            <span>{messages['today.carbs']}</span>
                            <span>
                              <b>186</b> / 240 g
                            </span>
                          </div>
                          <div className="bar">
                            <i style={{ width: '77.5%', background: '#CEC9E4' }} />
                          </div>
                        </div>
                        <div className="macro-row">
                          <div className="mrow">
                            <span>{messages['today.fat']}</span>
                            <span>
                              <b>51</b> / 70 g
                            </span>
                          </div>
                          <div className="bar">
                            <i style={{ width: '72.8%', background: '#F05A6E' }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <ul className="meals">
                      <li>
                        <span className="meal">{messages['today.m1']}</span>
                        <span className="what">{messages['today.m1d']}</span>
                        <span className="kcal">320</span>
                      </li>
                      <li>
                        <span className="meal">{messages['today.m2']}</span>
                        <span className="what">{messages['today.m2d']}</span>
                        <span className="kcal">690</span>
                      </li>
                      <li>
                        <span className="meal">{messages['today.m3']}</span>
                        <span className="what">{messages['today.m3d']}</span>
                        <span className="kcal">630</span>
                      </li>
                      <li>
                        <span className="meal">{messages['today.m4']}</span>
                        <span className="what pending">{messages['today.m4d']}</span>
                        <span className="kcal" aria-hidden="true">
                          –
                        </span>
                      </li>
                    </ul>

                    <div className="complete">
                      <span className="complete-why">{messages['today.bridge']}</span>
                      <button
                        className="complete-btn"
                        type="button"
                        id="complete-btn"
                        aria-expanded={completeOpen}
                        aria-controls="complete-preview"
                        onClick={() => setCompleteOpen((prev) => !prev)}
                      >
                        <span>{messages['today.complete']}</span>
                        <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                          <path
                            d="M2.5 4.5L6 8L9.5 4.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <div className="complete-preview" id="complete-preview" role="region" aria-labelledby="cp-title" hidden={!completeOpen}>
                        <p className="cp-t" id="cp-title">
                          {messages['cp.title']}
                        </p>
                        <p className="cp-prompt">{messages['cp.prompt']}</p>
                        <p className="cp-steps">{messages['cp.reply']}</p>
                        <code className="cp-json">
                          {'{ '}
                          <span className="k">&quot;meal&quot;</span>
                          {`: "${messages['cp.jsonMealValue']}", `}
                          <span className="k">&quot;items&quot;</span>
                          {': [ { '}
                          <span className="k">&quot;name&quot;</span>
                          {`: "${messages['cp.jsonDishValue']}", `}
                          <span className="k">&quot;kcal&quot;</span>
                          {': 440, '}
                          <span className="k">&quot;protein&quot;</span>
                          {': 27, '}
                          <span className="k">&quot;carbs&quot;</span>
                          {': 46, '}
                          <span className="k">&quot;fat&quot;</span>
                          {': 15 } ] }'}
                        </code>
                        <p className="cp-steps">{messages['cp.after']}</p>
                        <p className="cp-note">{messages['cp.note']}</p>
                      </div>
                    </div>
                  </div>

                  <WeightTrendChart />

                  <div className="ui-intake">
                    <div className="method">
                      <p className="method-t">{messages['log.voiceT']}</p>
                      <span className="utterance" lang="es">
                        «dos cucharadas de dulce de leche»
                      </span>
                      <p className="result">{messages['log.voiceR']}</p>
                    </div>
                    <div className="method scan">
                      <div className="barcode" aria-hidden="true">
                        <svg viewBox="0 0 92 54" preserveAspectRatio="none" focusable="false">
                          <g fill="#07080F">
                            {barcodeBars.map((bar, idx) => (
                              <rect key={idx} x={bar.x} y={6} width={bar.width} height={42} />
                            ))}
                          </g>
                        </svg>
                      </div>
                      <div>
                        <p className="method-t">{messages['log.scanT']}</p>
                        <p>{messages['log.scanD']}</p>
                        <p className="result">{messages['log.scanR']}</p>
                      </div>
                    </div>
                    <div className="method">
                      <p className="method-t">{messages['log.photoT']}</p>
                      <ol className="bridge">
                        <li>{messages['log.s1']}</li>
                        <li>{messages['log.s2']}</li>
                        <li>{messages['log.s3']}</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tab 2: arquitectura y ADRs */}
              <div role="tabpanel" id="view-arch" aria-labelledby="tab-arch" tabIndex={0} hidden={activeTab !== 'arch'}>
                <ArchitectureDiagram />
                <dl className="adrs">
                  <div>
                    <dt>
                      ADR <small>0001</small>
                    </dt>
                    <dd>{messages['adr.1']}</dd>
                  </div>
                  <div>
                    <dt>
                      ADR <small>0002</small>
                    </dt>
                    <dd>{messages['adr.2']}</dd>
                  </div>
                  <div>
                    <dt>
                      ADR <small>0004</small>
                    </dt>
                    <dd>{messages['adr.4']}</dd>
                  </div>
                  <div>
                    <dt>
                      ADR <small>0007</small>
                    </dt>
                    <dd>{messages['adr.7']}</dd>
                  </div>
                </dl>
                <p className="adr-note">{messages['adr.note']}</p>
              </div>

              {/* Tab 3: pruebas */}
              <div role="tabpanel" id="view-tests" aria-labelledby="tab-tests" tabIndex={0} hidden={activeTab !== 'tests'}>
                <TestSky48 />
                <p className="proof-cap">{messages['tests.sky']}</p>
                <section className="layers" aria-labelledby="layers-t">
                  <h3 className="layers-t" id="layers-t">
                    {messages['layers.title']}
                  </h3>
                  <dl>
                    <div>
                      <dt>{messages['layers.l1T']}</dt>
                      <dd>{messages['layers.l1']}</dd>
                    </div>
                    <div>
                      <dt>
                        {messages['layers.l2TPre']}
                        <span className="nobr">{messages['layers.l2TNobr']}</span>
                        {messages['layers.l2TSuf']}
                      </dt>
                      <dd>{messages['layers.l2']}</dd>
                    </div>
                    <div>
                      <dt>{messages['layers.l3T']}</dt>
                      <dd>{messages['layers.l3']}</dd>
                    </div>
                    <div className="e2e">
                      <dt>{messages['layers.l4T']}</dt>
                      <dd>{messages['layers.l4']}</dd>
                    </div>
                  </dl>
                </section>
                <div className="proof">
                  <p className="proof-big">
                    <span className="num">48</span> {messages['tests.filesText']}
                  </p>
                  <dl className="proof-list">
                    <div>
                      <dt>
                        <span className="num">8</span> ADRs
                      </dt>
                      <dd>{messages['tests.adrs']}</dd>
                    </div>
                    <div>
                      <dt>
                        <code>GLOSSARY.md</code>
                      </dt>
                      <dd>{messages['tests.gloss']}</dd>
                    </div>
                  </dl>
                </div>
                <div className="proof-links">
                  <a className="act-primary" href={URLS.appCaloriasLive} target="_blank" rel="noopener">
                    <span className="live" aria-hidden="true" />
                    <span>{messages['cal.open']}</span>
                    <span className="sr-only">{messages['a11y.newtab']}</span>
                  </a>
                  <a className="act-link" href={URLS.appCaloriasRepo} target="_blank" rel="noopener">
                    <span>{messages['tests.repo']}</span>
                    <span className="sr-only">{messages['a11y.newtab']}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <figcaption id="plate-caption">
            {messages['plate.captionPre']}
            <a href={URLS.appCaloriasLive} target="_blank" rel="noopener">
              app-calorias-personal.vercel.app
            </a>
            {messages['plate.captionPost']}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
