import { METRICS } from '../data/metrics';
import { useLanguage } from '../i18n/LanguageContext';
import type { Messages } from '../i18n/types';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { TestSky } from './TestSky';

const SUMMARIZED_ADRS: readonly { readonly code: string; readonly key: keyof Messages }[] = [
  { code: '0001', key: 'adr.1' },
  { code: '0002', key: 'adr.2' },
  { code: '0004', key: 'adr.4' },
  { code: '0007', key: 'adr.7' },
];

export function HowItsMadeBand() {
  const { messages } = useLanguage();

  return (
    <section className="how-band" aria-labelledby="how-its-made-title">
      <div className="how-head">
        <h3 id="how-its-made-title" className="sub-title">
          {messages['how.title']}
        </h3>
      </div>

      <div className="how-panel">
        <ArchitectureDiagram />
        <dl className="adrs">
          {SUMMARIZED_ADRS.map((adr) => (
            <div key={adr.code}>
              <dt>
                ADR <small>{adr.code}</small>
              </dt>
              <dd>{messages[adr.key]}</dd>
            </div>
          ))}
        </dl>
        <p className="adr-note">{messages['adr.note']}</p>
      </div>

      <div className="how-panel how-panel--tests">
        <TestSky count={METRICS.appCalorias.testFiles} />
        <p className="proof-cap">{messages['tests.sky']}</p>

        <section className="layers" aria-labelledby="layers-t">
          <h4 className="layers-t" id="layers-t">
            {messages['layers.title']}
          </h4>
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
            <span className="num">{METRICS.appCalorias.testFiles}</span> {messages['tests.filesText']}
          </p>
          <dl className="proof-list">
            <div>
              <dt>
                <span className="num">{METRICS.appCalorias.adrs}</span> ADRs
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
      </div>
    </section>
  );
}
