import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { srsRows } from '../data/srsRows';
import { observationRows } from '../data/observationRows';

/**
 * Review marker: a small circle with the SRS (red) or Observation (yellow) row/item number.
 * On hover it shows the earlier text and what was changed.
 * Used on review branches only.
 */
export function RowBadge({
  row,
  variant,
  className = '',
  floating = false,
  pin,
}: {
  row: string;
  variant?: 'srs' | 'obs';
  className?: string;
  floating?: boolean;
  pin?: 'top-left' | 'top-right';
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const [pos, setPos] = useState<{ top: number; left: number; above: boolean } | null>(null);

  const isObs =
    variant === 'obs' ||
    row.split('·').some((k) => Boolean(observationRows[k.trim()]));

  const sourceMap = isObs ? observationRows : srsRows;
  const keys = row.split('·').map((k) => k.trim()).filter((k) => sourceMap[k]);
  const entries = keys.map((k) => ({ key: k, info: sourceMap[k] }));

  const open = () => {
    window.clearTimeout(closeTimer.current);
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const width = 420;
    const left = Math.min(Math.max(8, r.left), window.innerWidth - width - 8);
    const above = r.bottom > window.innerHeight * 0.55;
    setPos({ left, top: above ? r.top - 8 : r.bottom + 8, above });
  };
  const close = () => {
    closeTimer.current = window.setTimeout(() => setPos(null), 120);
  };

  const resolvedPin = pin ?? (floating ? 'top-left' : undefined);
  const positionClass =
    resolvedPin === 'top-left'
      ? 'absolute top-3 left-3 z-20'
      : resolvedPin === 'top-right'
        ? 'absolute top-4 right-4 z-20'
        : 'inline-flex align-middle';

  const badgeColors = isObs
    ? 'bg-amber-400 text-slate-950'
    : 'bg-red-600 text-white';

  const headerAfterLabel = isObs ? 'Observation Ask' : 'Changed to';
  const headerAfterClass = isObs
    ? 'text-[11px] font-bold uppercase tracking-wider text-amber-800 mb-1'
    : 'text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1';
  const boxAfterClass = isObs
    ? 'text-[13px] leading-relaxed whitespace-pre-line bg-amber-50 border border-amber-200 rounded-lg p-3 text-slate-800'
    : 'text-[13px] leading-relaxed whitespace-pre-line bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-slate-800';

  return (
    <>
      <span
        ref={ref}
        onMouseEnter={open}
        onMouseLeave={close}
        onClick={(e) => e.stopPropagation()}
        aria-label={`${isObs ? 'Observation' : 'SRS row'} ${row}`}
        className={`${positionClass} inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full ${badgeColors} text-[11px] font-bold shadow ring-2 ring-white leading-none select-none cursor-help shrink-0 ${className}`}
      >
        {row}
      </span>
      {pos && entries.length > 0 && createPortal(
        <div
          onMouseEnter={open}
          onMouseLeave={close}
          style={{ position: 'fixed', left: pos.left, top: pos.top, width: 420, transform: pos.above ? 'translateY(-100%)' : undefined, zIndex: 1000 }}
          className="max-h-[60vh] overflow-y-auto rounded-xl bg-white text-left text-slate-800 shadow-2xl ring-1 ring-slate-200 font-sans normal-case tracking-normal font-normal"
        >
          {entries.map(({ key, info }) => (
            <div key={key} className="p-4 border-b border-slate-100 last:border-b-0">
              <div className="flex items-center gap-2 mb-3">
                <span className={`inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full ${badgeColors} text-[11px] font-bold`}>{key === 'placeholder' ? '—' : key}</span>
                <span className="text-sm font-semibold text-slate-900">{info.title}</span>
              </div>
              <div className={info.after || info.note ? 'mb-3' : ''}>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Earlier</div>
                <p className="text-[13px] leading-relaxed whitespace-pre-line bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-600">{info.before}</p>
              </div>
              {info.after && (
                <div>
                  <div className={headerAfterClass}>{headerAfterLabel}</div>
                  <p className={boxAfterClass}>{info.after}</p>
                </div>
              )}
              {info.note && <p className="mt-3 text-[12px] leading-relaxed text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{info.note}</p>}
            </div>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}
