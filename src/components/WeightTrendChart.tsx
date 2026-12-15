import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { WEIGHT_SERIES_7D } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { computeLinearTrend } from '../lib/rng';

const X0 = 36;
const X1 = 326;
const Y0 = 12;
const Y1 = 112;
const LO = 77.4;
const HI = 78.8;
const AXIS_TICKS = [78.5, 78.0, 77.5] as const;

function xCoord(index: number, count: number): number {
  return X0 + ((X1 - X0) * index) / (count - 1);
}

function yCoord(value: number): number {
  return Y0 + ((HI - value) / (HI - LO)) * (Y1 - Y0);
}

export function WeightTrendChart() {
  const { lang, messages, langVersion } = useLanguage();
  const [selectedDay, setSelectedDay] = useState(WEIGHT_SERIES_7D.length - 1);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const dayRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const locale = lang === 'en' ? 'en-US' : 'es-AR';
  const formatWeight = (v: number): string =>
    v.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  useEffect(() => {
    setLiveAnnouncement('');
  }, [langVersion]);

  const { linePath, areaPath, trend } = useMemo(() => {
    const n = WEIGHT_SERIES_7D.length;
    const path = WEIGHT_SERIES_7D.map(
      (v, i) => `${i ? 'L' : 'M'}${xCoord(i, n).toFixed(1)} ${yCoord(v).toFixed(1)}`,
    ).join('');
    return {
      linePath: path,
      areaPath: `${path}L${X1} ${Y1}L${X0} ${Y1}Z`,
      trend: computeLinearTrend(WEIGHT_SERIES_7D),
    };
  }, []);

  const n = WEIGHT_SERIES_7D.length;
  const delta = WEIGHT_SERIES_7D[n - 1] - WEIGHT_SERIES_7D[0];
  const deltaText = `${delta < 0 ? '−' : '+'}${formatWeight(Math.abs(delta))}${messages['week.deltaSuffix']}`;

  const pick = (index: number, focus: boolean): void => {
    setSelectedDay(index);
    setLiveAnnouncement(`${messages['week.daysLong'][index]}: ${formatWeight(WEIGHT_SERIES_7D[index])} kg`);
    if (focus) {
      dayRefs.current[index]?.focus();
    }
  };

  const handleDaysKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    const activeIndex = dayRefs.current.indexOf(document.activeElement as HTMLButtonElement | null);
    const current = activeIndex === -1 ? selectedDay : activeIndex;
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (current + 1) % n;
    else if (e.key === 'ArrowLeft') next = (current - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next === null) return;
    e.preventDefault();
    pick(next, true);
  };

  return (
    <div className="ui-week">
      <div className="app-bar">
        <strong>{messages['week.title']}</strong>
        <span id="week-delta">{deltaText}</span>
      </div>
      <svg className="trend-svg" id="trend" viewBox="0 0 340 146" role="img" aria-labelledby="trend-desc" focusable="false">
        <desc id="trend-desc">{messages['week.desc']}</desc>
        <g>
          {AXIS_TICKS.map((tick) => (
            <g key={tick}>
              <line className="axis" x1={X0} x2={X1} y1={yCoord(tick)} y2={yCoord(tick)} />
              <text className="lbl" x={0} y={yCoord(tick) + 4}>
                {formatWeight(tick)}
              </text>
            </g>
          ))}
          <path className="area" d={areaPath} />
          <line
            className="fit"
            x1={xCoord(0, n)}
            y1={yCoord(trend.intercept)}
            x2={xCoord(n - 1, n)}
            y2={yCoord(trend.intercept + trend.slope * (n - 1))}
          />
          <line
            className="guide"
            x1={xCoord(selectedDay, n)}
            x2={xCoord(selectedDay, n)}
            y1={Y0 - 4}
            y2={Y1}
          />
          <path className="line" d={linePath} />
          {WEIGHT_SERIES_7D.map((v, i) => {
            const on = i === selectedDay;
            const cx = xCoord(i, n);
            const cy = yCoord(v);
            return (
              <g key={i} className="pt-g">
                <circle className={on ? 'pt on' : 'pt'} cx={cx} cy={cy} r={on ? 5 : 3.5} />
                <circle
                  className="hit"
                  cx={cx}
                  cy={cy}
                  r={15}
                  onClick={() => pick(i, false)}
                />
                <text className="lbl" x={cx} y={138} textAnchor="middle">
                  {messages['week.daysShort'][i]}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <div className="readout">
        <span id="readout-day">{messages['week.daysLong'][selectedDay]}</span>
        <b id="readout-val">{`${formatWeight(WEIGHT_SERIES_7D[selectedDay])} kg`}</b>
      </div>
      <div className="days" id="days" role="group" aria-label={messages['week.pick']} onKeyDown={handleDaysKeyDown}>
        {WEIGHT_SERIES_7D.map((v, i) => (
          <button
            key={i}
            ref={(el) => {
              dayRefs.current[i] = el;
            }}
            type="button"
            aria-label={`${messages['week.daysLong'][i]}, ${formatWeight(v)} kg`}
            aria-pressed={i === selectedDay}
            onClick={() => pick(i, false)}
          >
            {messages['week.daysShort'][i]}
          </button>
        ))}
      </div>
      <p className="legend">
        <i aria-hidden="true" />
        <span>{messages['week.legend']}</span>
      </p>
      <p className="sr-only" id="readout-live" aria-live="polite">
        {liveAnnouncement}
      </p>
      <p className="sample-note">{messages['ui.sample']}</p>
    </div>
  );
}
