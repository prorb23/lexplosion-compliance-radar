import type {
  ComplianceDashboardSnapshot,
  ComplianceDomain,
  ComplianceObligation,
  DomainReadiness,
  ObligationStatus,
} from './types';

const ALL_DOMAINS: ComplianceDomain[] = [
  'Corporate & MCA',
  'Data Privacy (DPDP)',
  'Labour & Safety',
  'Tax & GST',
];

/**
 * Evaluates live compliance readiness, penalty exposure, and domain-level
 * breakdown given a list of obligations and user-remediated IDs.
 */
export function evaluateComplianceSnapshot(
  obligations: ComplianceObligation[],
  remediatedIds: Record<string, boolean>
): ComplianceDashboardSnapshot {
  let compliantCount = 0;
  let overdueCount = 0;
  let dueSoonCount = 0;
  let totalExposureInr = 0;
  let mitigatedInr = 0;

  const domainMap = new Map<
    ComplianceDomain,
    { total: number; compliant: number; exposure: number }
  >();
  for (const d of ALL_DOMAINS) {
    domainMap.set(d, { total: 0, compliant: 0, exposure: 0 });
  }

  for (const ob of obligations) {
    const status = getEffectiveStatus(ob, remediatedIds);
    const bucket = domainMap.get(ob.domain)!;
    bucket.total += 1;

    if (status === 'compliant') {
      compliantCount += 1;
      bucket.compliant += 1;
      if (ob.initialStatus !== 'compliant') {
        mitigatedInr += ob.maxPenaltyInr;
      }
    } else {
      totalExposureInr += ob.maxPenaltyInr;
      bucket.exposure += ob.maxPenaltyInr;
      if (status === 'overdue') {
        overdueCount += 1;
      } else {
        dueSoonCount += 1;
      }
    }
  }

  const totalObligations = obligations.length;
  const readinessPct =
    totalObligations > 0
      ? Math.round((compliantCount / totalObligations) * 100)
      : 100;

  const domainBreakdown: DomainReadiness[] = ALL_DOMAINS.map((domain) => {
    const bucket = domainMap.get(domain)!;
    return {
      domain,
      totalCount: bucket.total,
      compliantCount: bucket.compliant,
      readinessPct:
        bucket.total > 0
          ? Math.round((bucket.compliant / bucket.total) * 100)
          : 100,
      exposureInr: bucket.exposure,
    };
  });

  return {
    totalObligations,
    compliantCount,
    overdueCount,
    dueSoonCount,
    readinessPct,
    totalExposureInr,
    mitigatedInr,
    domainBreakdown,
  };
}

export function getEffectiveStatus(
  obligation: ComplianceObligation,
  remediatedIds: Record<string, boolean>
): ObligationStatus {
  if (remediatedIds[obligation.id]) {
    return 'compliant';
  }
  return obligation.initialStatus;
}

export function formatInrCompact(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)} L`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildBoardAuditMarkdown(
  profileName: string,
  snapshot: ComplianceDashboardSnapshot,
  obligations: ComplianceObligation[],
  remediatedIds: Record<string, boolean>
): string {
  const openItems = obligations
    .filter((o) => getEffectiveStatus(o, remediatedIds) !== 'compliant')
    .map(
      (o) =>
        `- [${o.severity.toUpperCase()}] **${o.title}** (${o.actName} · ${o.sectionRef}) — Owner: ${o.ownerRole} · Max Risk: ${formatInrCompact(o.maxPenaltyInr)}`
    )
    .join('\n');

  return `# Lexplosion Komrisk Board Audit Brief — ${profileName}

- **Compliance Readiness:** ${snapshot.readinessPct}% (${snapshot.compliantCount}/${snapshot.totalObligations} compliant)
- **Open Statutory Exposure:** ${formatInrCompact(snapshot.totalExposureInr)}
- **Exposure Mitigated This Session:** ${formatInrCompact(snapshot.mitigatedInr)}

## Open Obligations Requiring Action
${openItems || '- All statutory obligations are currently compliant.'}
`;
}
