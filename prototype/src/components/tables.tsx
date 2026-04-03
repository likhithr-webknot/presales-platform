import type { ReactNode } from 'react';
import type { StatusTone } from '../data/mock';
import { Badge, Panel, SkeletonBlock } from './ui';

export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <Panel className="hidden overflow-hidden lg:block">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-line/70 text-faint">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-3 py-3 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-b border-line/50 last:border-b-0">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-3 py-4 align-top text-muted">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

export function MobileCards({
  items,
}: {
  items: Array<{ id: string; title: string; subtitle: string; tone: StatusTone; meta: string[] }>;
}) {
  return (
    <div className="grid gap-4 lg:hidden">
      {items.map((item) => (
        <Panel key={item.id}>
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.subtitle}</p>
              </div>
              <Badge tone={item.tone}>{item.tone}</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              {item.meta.map((entry) => (
                <span key={entry} className="rounded-full border border-line/70 bg-shell px-3 py-1 text-xs text-muted">
                  {entry}
                </span>
              ))}
            </div>
          </div>
        </Panel>
      ))}
    </div>
  );
}

export function LoadingTable() {
  return (
    <Panel>
      <div className="space-y-3">
        <SkeletonBlock className="h-10 w-full" />
        <SkeletonBlock className="h-16 w-full" />
        <SkeletonBlock className="h-16 w-full" />
        <SkeletonBlock className="h-16 w-full" />
      </div>
    </Panel>
  );
}
