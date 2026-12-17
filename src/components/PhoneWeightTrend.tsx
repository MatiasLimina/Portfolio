import { Fragment, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { WEIGHT_TREND_7D } from '../data/appCaloriasCapture';
import { useLanguage } from '../i18n/LanguageContext';
import { computeLinearTrend, formatWeightKg, resolveWrapKeyIndex } from '../lib/phoneTrend';

const X0 = 34;
const X1 = 266;
const Y0 = 14;
const Y1 = 98;
const LO = 77.4;
const HI = 78.8;
const AXIS_TICKS = [78.5, 78.0, 77.5] as const;

function xCoord(index: number, count: number): number {
  return X0 + ((X1 - X0) * index) / (count - 1);
}

function yCoord(value: number): number {
  return Y0 + ((HI - value) / (HI - LO)) * (Y1 - Y0);
}

export function PhoneWeightTrend() {
  const { langVersion } = useLanguage();
  const count = WEIGHT_TREND_7D.length;
  const [selectedDay, setSelectedDay] = useState(count - 1);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const dayRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setLiveAnnouncement('');
  }, [langVersion]);

  const { linePath, areaPath, trend } = useMemo(() => {
    const values = WEIGHT_TREND_7D.map((p) => p.kg);
    const path = values
      .map((v, i) => `${i ? 'L' : 'M'}${xCoord(i, count).toFixed(1)} ${yCoord(v).toFixed(1)}`)
      .join('');
    return {
      linePath: path,
      areaPath: `${path}L${X1} ${Y1}L${X0} ${Y1}Z`,
      trend: computeLinearTrend(values),
    };
  }, [count]);

  const delta = WEIGHT_TREND_7D[count - 1].kg - WEIGHT_TREND_7D[0].kg;
  const deltaText = `${delta < 0 ? '−' : '+'}${formatWeightKg(Math.abs(delta))} kg en 7 días`;
  const selected = WEIGHT_TREND_7D[selectedDay];

  const pick = (index: number, focus: boolean): void => {
    const point = WEIGHT_TREND_7D[index];
    setSelectedDay(index);
    setLiveAnnouncement(`${point.fullDay}: ${formatWeightKg(point.kg)} kg`);
    if (focus) {
      dayRefs.current[index]?.focus();
    }
  };

  const handleDaysKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const activeIndex = dayRefs.current.indexOf(document.activeElement as HTMLButtonElement | null);
    const current = activeIndex === -1 ? selectedDay : activeIndex;
    const next = resolveWrapKeyIndex(event.key, current, count);
    if (next === null) return;
    event.preventDefault();
    pick(next, true);
  };

  return (
    <div className="cal-card cal-trend-card">
      <div className="cal-head cal-card-head">
        <b>Peso</b>
        <span className="cal-mute">Tendencia móvil de 7 días</span>
      </div>

      <svg
        className="cal-trend-svg"
        viewBox="0 0 280 120"
        role="img"
        aria-labelledby="cal-trend-desc"
        focusable="false"
      >
        <desc id="cal-trend-desc">
          Curva ilustrativa de peso de siete días que baja de 78,6 a 77,7 kg, con una línea punteada de tendencia lineal.
        </desc>
        <defs>
          <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a896f8" stopOpacity=".32" />
            <stop offset="1" stopColor="#a896f8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g>
          {AXIS_TICKS.map((tick) => (
            <g key={tick}>
              <line className="cal-trend-axis" x1={X0} x2={X1} y1={yCoord(tick)} y2={yCoord(tick)} />
              <text className="cal-trend-lbl" x={0} y={yCoord(tick) + 3.5}>
                {formatWeightKg(tick)}
              </text>
            </g>
          ))}

          <path className="cal-trend-area" d={areaPath} />

          <line
            className="cal-trend-fit"
            x1={xCoord(0, count)}
            y1={yCoord(trend.intercept)}
            x2={xCoord(count - 1, count)}
            y2={yCoord(trend.intercept + trend.slope * (count - 1))}
          />

          <line
            className="cal-trend-guide"
            x1={xCoord(selectedDay, count)}
            x2={xCoord(selectedDay, count)}
            y1={Y0 - 4}
            y2={Y1}
          />

          <path className="cal-trend-line" d={linePath} />

          {WEIGHT_TREND_7D.map((point, i) => {
            const on = i === selectedDay;
            const cx = xCoord(i, count);
            const cy = yCoord(point.kg);
            return (
              <Fragment key={point.shortDay}>
                <g className="cal-pt-g" data-day={point.shortDay} data-selected={on ? 'true' : 'false'}>
                  <circle className={on ? 'cal-pt is-on' : 'cal-pt'} cx={cx} cy={cy} r={on ? 4.8 : 3.2} />
                  <circle
                    className="cal-hit"
                    cx={cx}
                    cy={cy}
                    r={19}
                    data-day={point.fullDay}
                    onClick={() => pick(i, false)}
                  />
                </g>
                <text className="cal-trend-lbl" x={cx} y={115} textAnchor="middle">
                  {point.shortDay.toLowerCase()}
                </text>
              </Fragment>
            );
          })}
        </g>
      </svg>

      <div className="cal-trend-readout">
        <span className="cal-trend-day">{selected.fullDay}</span>
        <b className="cal-trend-val">{`${formatWeightKg(selected.kg)} kg`}</b>
      </div>

      <div
        className="cal-day-picks"
        role="group"
        aria-label="Elegí un día de la tendencia"
        onKeyDown={handleDaysKeyDown}
      >
        {WEIGHT_TREND_7D.map((point, i) => (
          <button
            key={point.shortDay}
            ref={(el) => {
              dayRefs.current[i] = el;
            }}
            type="button"
            aria-label={`${point.fullDay}, ${formatWeightKg(point.kg)} kg`}
            aria-pressed={i === selectedDay}
            onClick={() => pick(i, false)}
          >
            {point.shortDay}
          </button>
        ))}
      </div>

      <p className="cal-trend-meta">
        <span>Curva ilustrativa</span>
        <span>{deltaText}</span>
      </p>

      <p className="sr-only" id="trend-readout" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </p>
    </div>
  );
}
