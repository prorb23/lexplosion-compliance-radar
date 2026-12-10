import React from 'react';
import { Scale, RotateCcw } from 'lucide-react';
import type { IndustryProfile, IndustryProfileId } from '../engine/types';

interface KomriskHeaderProps {
  profiles: IndustryProfile[];
  selectedProfileId: IndustryProfileId;
  onSelectProfile: (id: IndustryProfileId) => void;
  onResetAll: () => void;
}

export const KomriskHeader: React.FC<KomriskHeaderProps> = ({
  profiles,
  selectedProfileId,
  onSelectProfile,
  onResetAll,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#080A12]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 p-[1px] shadow-lg shadow-amber-500/20">
            <div className="h-full w-full rounded-[11px] bg-[#0C101C] flex items-center justify-center">
              <Scale className="h-5 w-5 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-white">
                Lexplosion Komrisk Pulse
              </h1>
              <span className="inline-flex items-center rounded-full bg-amber-500/15 border border-amber-400/25 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                Regulatory &amp; Legal Risk Radar
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 text-[11px] text-slate-400">
                Built for Lexplosion
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive Statutory Obligation Tracker, Penalty Exposure &amp; Audit Readiness Console
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl bg-white/[0.03] border border-white/[0.08] p-1">
            {profiles.map((p) => {
              const active = p.id === selectedProfileId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProfile(p.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.07] px-3 py-2 text-xs font-medium text-slate-300 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo
          </button>
        </div>
      </div>
    </header>
  );
};
