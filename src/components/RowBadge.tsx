import React from 'react';

/** Review marker: shows which SRS spreadsheet row a change implements. Only used on the srs-row-markers branch. */
export function RowBadge({ row, className = '', floating = false }: { row: string; className?: string; floating?: boolean }) {
  return (
    <span
      title={`Implemented from SRS row ${row}`}
      aria-label={`SRS row ${row}`}
      className={`${floating ? 'absolute top-3 left-3 z-20' : 'inline-flex mr-2 align-middle'} inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-red-600 text-white text-[11px] font-bold shadow ring-2 ring-white leading-none select-none ${className}`}
    >
      {row}
    </span>
  );
}
