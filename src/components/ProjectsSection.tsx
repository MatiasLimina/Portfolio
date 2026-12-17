import { URLS } from '../data/urls';
import { useLanguage } from '../i18n/LanguageContext';

export function ProjectsSection() {
  const { messages } = useLanguage();

  return (
    <section className="chapter" id="proyectos" aria-labelledby="proyectos-title">
      <div className="folio">
        <div className="chapter-head">
          <svg className="phase" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
            <circle className="rim" cx="13" cy="13" r="9" />
            <circle className="lit" cx="13" cy="13" r="9" mask="url(#m-ph2)" />
          </svg>
          <h2 id="proyectos-title">{messages['projects.title']}</h2>
        </div>

        <div className="works">
          <article className="grid work" aria-labelledby="proj-sticker-title">
            <div className="work-title">
              <h3 id="proj-sticker-title">StickerCreator</h3>
              <p className="work-meta">{messages['projects.sticker.meta']}</p>
              <p className="work-repo">
                <a
                  className="act-link"
                  href={URLS.stickerCreatorRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-labelledby="proj-sticker-repo proj-sticker-title proj-sticker-newtab"
                >
                  <span id="proj-sticker-repo">{messages['projects.repo']}</span>{' '}
                  <span id="proj-sticker-newtab" className="sr-only">
                    {messages['a11y.newtab']}
                  </span>
                </a>
              </p>
            </div>
            <div className="work-body">
              <p>
                {messages['projects.sticker.descPre']}
                <code>ContentProvider</code>
                {messages['projects.sticker.descMid']}
                <code>libwebp</code>
                {messages['projects.sticker.descPost']}
              </p>
            </div>
          </article>

          <article className="grid work" aria-labelledby="proj-turnos-title">
            <div className="work-title">
              <h3 id="proj-turnos-title">{messages['projects.turnos.title']}</h3>
              <p className="work-meta">{messages['projects.turnos.role']}</p>
              <p className="work-repo">
                <a
                  className="act-link"
                  href={URLS.turnosRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-labelledby="proj-turnos-repo proj-turnos-title proj-turnos-newtab"
                >
                  <span id="proj-turnos-repo">{messages['projects.repo']}</span>{' '}
                  <span id="proj-turnos-newtab" className="sr-only">
                    {messages['a11y.newtab']}
                  </span>
                </a>
              </p>
            </div>
            <div className="work-body">
              <p>
                {messages['projects.turnos.descPre']}
                <code>pytest</code>
                {messages['projects.turnos.descMid']}
                <code>Vitest</code>
                {messages['projects.turnos.descPost']}
              </p>
            </div>
          </article>

          <article className="grid work" aria-labelledby="proj-libreria-title">
            <div className="work-title">
              <h3 id="proj-libreria-title">{messages['projects.libreria.title']}</h3>
              <p className="work-repo">
                <a
                  className="act-link"
                  href={URLS.libreriaRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-labelledby="proj-libreria-repo proj-libreria-title proj-libreria-newtab"
                >
                  <span id="proj-libreria-repo">{messages['projects.repo']}</span>{' '}
                  <span id="proj-libreria-newtab" className="sr-only">
                    {messages['a11y.newtab']}
                  </span>
                </a>
              </p>
            </div>
            <div className="work-body">
              <p>{messages['projects.libreria.desc']}</p>
            </div>
          </article>
        </div>

        <p className="project-aside">
          <span className="project-aside-lead">{messages['projects.taller.lead']}</span>
          <a
            className="act-link"
            href={URLS.tallerRepo}
            target="_blank"
            rel="noopener noreferrer"
          >
            {messages['projects.taller.title']}{' '}
            <span className="sr-only">{messages['a11y.newtab']}</span>
          </a>
          {messages['projects.taller.descPre']}
          <code className="nobr">SELECT ... FOR UPDATE</code>
          {messages['projects.taller.descMid']}
          <code>HttpOnly</code>
          {messages['projects.taller.descPost']}
        </p>
      </div>
    </section>
  );
}
