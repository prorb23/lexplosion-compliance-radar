import React, { useState } from 'react';
import { BookOpenCheck, Copy, Check, CheckCircle2 } from 'lucide-react';
import type {
  ComplianceDashboardSnapshot,
  ComplianceObligation,
} from '../engine/types';
import {
  buildBoardAuditMarkdown,
  formatInrCompact,
  getEffectiveStatus,
} from '../engine/complianceEngine';

interface ClauseImpactPanelProps {
  profileName: string;
  selectedObligation: ComplianceObligation;
  allObligations: ComplianceObligation[];
  snapshot: ComplianceDashboardSnapshot;
  remediatedIds: Record<string, boolean>;
}

export const ClauseImpactPanel: React.FC<ClauseImpactPanelProps> = ({
  profileName,
  selectedObligation,
  allObligations,
  snapshot,
  remediatedIds,
}) => {
  const [copied, setCopied] = useState(false);
  const status = getEffectiveStatus(selectedObligation, remediatedIds);

  const handleCopyAudit = () => {
    const md = buildBoardAuditMarkdown(
      profileName,
      snapshot,
      allObligations,
      remediatedIds
    );
    navigator.clipboard?.writeText(md).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="glass-panel rounded-2xl border border-white/[0.08] p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="h-4 w-4 text-amber-400" />
          <h2 className="text-sm font-semibold text-white">
            Statutory Clause &amp; Remediation Brief
          </h2>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          {selectedObligation.sectionRef}
        </span>
      </div>

      <div className="rounded-xl border border-white/[0.07] bg-[#080A12]/80 p-4 space-y-3">
        <div>
          <span className="text-[11px] font-mono text-amber-300">
            {selectedObligation.actName}
          </span>
          <h3 className="mt-0.5 text-sm font-semibold text-white">
            {selectedObligation.title}
          </h3>
        </div>

        <div className="rounded-lg bg-rose-500/10 border border-rose-500/20 p-3 text-xs text-rose-200">
          <span className="font-semibold">Penalty Exposure ({formatInrCompact(selectedObligation.maxPenaltyInr)}): </span>
          {selectedObligation.penaltyFormula}
        </div>

        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Actionable Remediation Checklist ({status.replace('_', ' ')})
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {selectedObligation.remediationSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        onClick={handleCopyAudit}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-all"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" />
            Board Audit Brief Copied
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Copy Board Audit Readiness Brief (Markdown)
          </>
        )}
      </button>
    </section>
  );
};
