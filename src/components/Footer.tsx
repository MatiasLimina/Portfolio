import { ReplayButton } from './ReplayButton';

interface FooterProps {
  readonly replayNotice: string;
  readonly onReplay: (triggerEl: HTMLElement | null) => void;
}

export function Footer({ replayNotice, onReplay }: FooterProps) {
  return (
    <footer className="colophon-foot">
      <div className="folio">
        <p>Matías Nicolás Limina Núñez, Mendoza, Argentina (UTC−3)</p>
        <span className="foot-tools">
          <span className="replay-note" aria-hidden="true">
            {replayNotice}
          </span>
          <ReplayButton onReplay={onReplay} />
        </span>
      </div>
    </footer>
  );
}
