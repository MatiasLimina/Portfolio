import { useLanguage } from '../i18n/LanguageContext';

export function CapabilitiesSection() {
  const { messages } = useLanguage();

  return (
    <section className="chapter" id="capacidades" aria-labelledby="cap-title">
      <div className="folio">
        <div className="chapter-head">
          <svg className="phase" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
            <circle className="rim" cx="13" cy="13" r="9" />
            <circle className="lit" cx="13" cy="13" r="9" mask="url(#m-ph3)" />
          </svg>
          <h2 id="cap-title">{messages['cap.title']}</h2>
        </div>

        <div className="grid axes">
          <section className="axis" aria-labelledby="ax1">
            <h3 id="ax1">{messages['cap.a1T']}</h3>
            <p>{messages['cap.a1']}</p>
          </section>
          <section className="axis" aria-labelledby="ax2">
            <h3 id="ax2">{messages['cap.a2T']}</h3>
            <p>
              {messages['cap.a2Pre']}
              <code className="nobr">SELECT ... FOR UPDATE</code>
              {messages['cap.a2Post']}
            </p>
          </section>
          <section className="axis" aria-labelledby="ax3">
            <h3 id="ax3">{messages['cap.a3T']}</h3>
            <p>{messages['cap.a3']}</p>
          </section>
        </div>

        <div className="grid schooling">
          <h3>{messages['edu.title']}</h3>
          <dl>
            <div className="entry">
              <dt>{messages['edu.utn']}</dt>
              <dd className="when">{messages['edu.utnWhen']}</dd>
            </div>
            <div className="entry">
              <dt>{messages['edu.odin']}</dt>
              <dd className="when">2024–2026</dd>
            </div>
            <div className="entry entry--stack">
              <dt>{messages['edu.expT']}</dt>
              <dd className="entry-detail">{messages['edu.exp']}</dd>
            </div>
            <div className="entry">
              <dt>{messages['edu.langT']}</dt>
              <dd className="when">{messages['edu.lang']}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
