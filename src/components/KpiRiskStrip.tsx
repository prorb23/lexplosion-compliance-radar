import React from 'react';
import { ShieldCheck, AlertOctagon, IndianRupee, CheckCircle2 } from 'lucide-react';
import type { ComplianceDashboardSnapshot } from '../engine/types';
import { formatInrCompact } from '../engine/complianceEngine';

interface KpiRiskStripProps {
  snapshot: ComplianceDashboardSnapshot;
}

export const KpiRiskStrip: React.FC<KpiRiskStripProps> = ({ snapshot }) => {
  const readinessTone =
    snapshot.readinessPct >= 80
      ? 'text-emerald-400'
      : snapshot.readinessPct >= 50
      ? 'text-amber-400'
      : 'text-rose-400';

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      <div className="glass-panel rounded-2xl border border-white/[0.08] p-4">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Compliance Readiness</span>
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
        </div>
        <div className={`mt-2 text-2xl font-bold font-mono tabular-nums ${readinessTone}`}>
          {snapshot.readinessPct}%
        </div>
        <p className="mt-1 text-[11px] text-slate-400 tabular-nums">
          {snapshot.compliantCount}/{snapshot.totalObligations} obligations compliant
        </p>
      </div>

      <div className="glass-panel rounded-2xl border border-rose-500/20 p-4">
        <div className="flex items-center justify-between text-xs text-rose-300">
          <span>Open Penalty Exposure</span>
          <IndianRupee className="h-4 w-4 text-rose-400" />
        </div>
        <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-white">
          {formatInrCompact(snapshot.totalExposureInr)}
        </div>
        <p className="mt-1 text-[11px] text-rose-300/80 tabular-nums">
          {snapshot.overdueCount} overdue · {snapshot.dueSoonCount} due soon
        </p>
      </div>

      <div className="glass-panel rounded-2xl border border-emerald-500/20 p-4">
        <div className="flex items-center justify-between text-xs text-emerald-300">
          <span>Exposure Mitigated</span>
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
        </div>
        <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-emerald-300">
          {formatInrCompact(snapshot.mitigatedInr)}
        </div>
        <p className="mt-1 text-[11px] text-slate-400">
          Saved via live filings in session
        </p>
      </div>

      <div className="glass-panel rounded-2xl border border-white/[0.08] p-4">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Overdue Escalations</span>
          <AlertOctagon className="h-4 w-4 text-amber-400" />
        </div>
        <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-white">
          {snapshot.overdueCount}
        </div>
        <p className="mt-1 text-[11px] text-slate-400">
          {snapshot.overdueCount === 0
            ? 'Zero critical statutory breaches'
            : 'Immediate DPO / CS action required'}
        </p>
      </div>
    </section>
  );
};
