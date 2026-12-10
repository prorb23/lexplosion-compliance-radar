import React from 'react';
import { FileWarning, CheckCircle2, Clock3, Search } from 'lucide-react';
import type { ComplianceObligation, ObligationStatus } from '../engine/types';
import { formatInrCompact, getEffectiveStatus } from '../engine/complianceEngine';

interface ObligationLedgerProps {
  obligations: ComplianceObligation[];
  remediatedIds: Record<string, boolean>;
  selectedId: string;
  onSelectObligation: (id: string) => void;
  onToggleRemediate: (id: string) => void;
  statusFilter: 'all' | ObligationStatus;
  onStatusFilterChange: (s: 'all' | ObligationStatus) => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
}

export const ObligationLedger: React.FC<ObligationLedgerProps> = ({
  obligations,
  remediatedIds,
  selectedId,
  onSelectObligation,
  onToggleRemediate,
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchQueryChange,
}) => {
  const q = searchQuery.trim().toLowerCase();
  const filtered = obligations.filter((ob) => {
    const status = getEffectiveStatus(ob, remediatedIds);
    if (statusFilter !== 'all' && status !== statusFilter) return false;
    if (q.length > 0) {
      const hay = `${ob.title} ${ob.actName} ${ob.sectionRef} ${ob.ownerRole}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <section className="glass-panel rounded-2xl border border-white/[0.08] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <FileWarning className="h-4 w-4 text-amber-400" />
          <h2 className="text-sm font-semibold text-white">
            Statutory Obligation Ledger
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search act, section, owner..."
              className="w-48 rounded-xl border border-white/[0.1] bg-[#080A12]/80 pl-8 pr-2.5 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) =>
              onStatusFilterChange(e.target.value as 'all' | ObligationStatus)
            }
            aria-label="Filter by status"
            className="rounded-xl border border-white/[0.1] bg-[#080A12]/80 px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
          >
            <option value="all">All Statuses</option>
            <option value="overdue">Overdue</option>
            <option value="due_soon">Due Soon</option>
            <option value="compliant">Compliant</option>
          </select>
        </div>
      </div>

      <div className="space-y-2.5">
        {filtered.map((ob) => {
          const status = getEffectiveStatus(ob, remediatedIds);
          const isSelected = ob.id === selectedId;
          const isCompliant = status === 'compliant';

          return (
            <div
              key={ob.id}
              onClick={() => onSelectObligation(ob.id)}
              className={`cursor-pointer rounded-xl border p-3.5 transition-all ${
                isSelected
                  ? 'border-amber-400/50 bg-amber-500/[0.06]'
                  : 'border-white/[0.07] bg-[#080A12]/60 hover:border-white/[0.15]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        status === 'overdue'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : status === 'due_soon'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {status === 'compliant' ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock3 className="h-3 w-3" />
                      )}
                      {status.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {ob.actName} · {ob.sectionRef}
                    </span>
                  </div>
                  <h3 className="mt-1 text-xs sm:text-sm font-semibold text-white">
                    {ob.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Owner: <span className="text-slate-300">{ob.ownerRole}</span> · Max Risk:{' '}
                    <span className="font-mono text-rose-300">
                      {formatInrCompact(ob.maxPenaltyInr)}
                    </span>
                  </p>
                </div>

                {ob.initialStatus !== 'compliant' && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleRemediate(ob.id);
                    }}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      isCompliant
                        ? 'border border-emerald-400/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                        : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:from-amber-400 hover:to-orange-400 shadow-sm'
                    }`}
                  >
                    {isCompliant ? 'Filed ✓ (Undo)' : 'Mark Filed'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
