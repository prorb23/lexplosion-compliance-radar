import React from 'react';
import { BarChart3 } from 'lucide-react';
import type { ComplianceDashboardSnapshot } from '../engine/types';
import { formatInrCompact } from '../engine/complianceEngine';

interface ComplianceHealthVisualProps {
  snapshot: ComplianceDashboardSnapshot;
}

export const ComplianceHealthVisual: React.FC<ComplianceHealthVisualProps> = ({
  snapshot,
}) => {
  return (
    <section className="glass-panel rounded-2xl border border-white/[0.08] p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-amber-400" />
          <h2 className="text-sm font-semibold text-white">
            Statutory Domain Readiness &amp; Exposure
          </h2>
        </div>
        <span className="text-[11px] text-slate-400">
          Mark filings complete below to update radar
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {snapshot.domainBreakdown.map((d) => {
          const barColor =
            d.readinessPct === 100
              ? 'from-emerald-400 to-teal-400'
              : d.readinessPct >= 50
              ? 'from-amber-400 to-orange-400'
              : 'from-rose-500 to-orange-500';

          return (
            <div
              key={d.domain}
              className="rounded-xl border border-white/[0.07] bg-[#080A12]/70 p-3.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-200 truncate">{d.domain}</span>
                <span className="font-mono tabular-nums text-slate-300">
                  {d.readinessPct}%
                </span>
              </div>

              <div className="mt-2.5 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-300`}
                  style={{ width: `${d.readinessPct}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400 font-mono tabular-nums">
                <span>
                  {d.compliantCount}/{d.totalCount} filed
                </span>
                <span className={d.exposureInr > 0 ? 'text-rose-300' : 'text-emerald-400'}>
                  {d.exposureInr > 0 ? formatInrCompact(d.exposureInr) : '₹0 risk'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
