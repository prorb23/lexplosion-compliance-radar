import { useMemo, useState } from 'react';
import { COMPLIANCE_OBLIGATIONS, INDUSTRY_PROFILES } from './data/obligations';
import { evaluateComplianceSnapshot } from './engine/complianceEngine';
import type { IndustryProfileId, ObligationStatus } from './engine/types';
import { KomriskHeader } from './components/KomriskHeader';
import { KpiRiskStrip } from './components/KpiRiskStrip';
import { ComplianceHealthVisual } from './components/ComplianceHealthVisual';
import { ObligationLedger } from './components/ObligationLedger';
import { ClauseImpactPanel } from './components/ClauseImpactPanel';

export function App() {
  const [profileId, setProfileId] = useState<IndustryProfileId>('bfsi');
  const [remediatedIds, setRemediatedIds] = useState<Record<string, boolean>>({});
  const [statusFilter, setStatusFilter] = useState<'all' | ObligationStatus>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const profileObligations = useMemo(
    () => COMPLIANCE_OBLIGATIONS.filter((o) => o.profileId === profileId),
    [profileId]
  );

  const [selectedId, setSelectedId] = useState<string>(profileObligations[0].id);

  const activeProfile = useMemo(
    () => INDUSTRY_PROFILES.find((p) => p.id === profileId) ?? INDUSTRY_PROFILES[0],
    [profileId]
  );

  const selectedObligation = useMemo(
    () =>
      profileObligations.find((o) => o.id === selectedId) ?? profileObligations[0],
    [profileObligations, selectedId]
  );

  const snapshot = useMemo(
    () => evaluateComplianceSnapshot(profileObligations, remediatedIds),
    [profileObligations, remediatedIds]
  );

  const handleSelectProfile = (nextId: IndustryProfileId) => {
    setProfileId(nextId);
    const first = COMPLIANCE_OBLIGATIONS.find((o) => o.profileId === nextId);
    if (first) setSelectedId(first.id);
    setStatusFilter('all');
    setSearchQuery('');
  };

  const handleToggleRemediate = (id: string) => {
    setRemediatedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#080A12] text-slate-100 flex flex-col relative overflow-x-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 -top-40 h-96 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),transparent_65%)]"
      />

      <KomriskHeader
        profiles={INDUSTRY_PROFILES}
        selectedProfileId={profileId}
        onSelectProfile={handleSelectProfile}
        onResetAll={() => setRemediatedIds({})}
      />

      <main className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 flex-1">
        <KpiRiskStrip snapshot={snapshot} />

        <ComplianceHealthVisual snapshot={snapshot} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <ObligationLedger
              obligations={profileObligations}
              remediatedIds={remediatedIds}
              selectedId={selectedObligation.id}
              onSelectObligation={setSelectedId}
              onToggleRemediate={handleToggleRemediate}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
            />
          </div>

          <div className="lg:col-span-5">
            <ClauseImpactPanel
              profileName={activeProfile.name}
              selectedObligation={selectedObligation}
              allObligations={profileObligations}
              snapshot={snapshot}
              remediatedIds={remediatedIds}
            />
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] py-4 text-center text-xs text-slate-500">
        Lexplosion Komrisk Pulse · Regulatory Compliance &amp; Risk Radar built for{' '}
        <a
          href="https://lexplosion.in"
          target="_blank"
          rel="noreferrer"
          className="text-amber-400 hover:underline"
        >
          Lexplosion
        </a>
      </footer>
    </div>
  );
}

export default App;
