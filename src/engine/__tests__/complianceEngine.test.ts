import { describe, expect, it } from 'vitest';
import { COMPLIANCE_OBLIGATIONS } from '../../data/obligations';
import {
  buildBoardAuditMarkdown,
  evaluateComplianceSnapshot,
  formatInrCompact,
} from '../complianceEngine';

describe('complianceEngine', () => {
  const bfsiObligations = COMPLIANCE_OBLIGATIONS.filter((o) => o.profileId === 'bfsi');

  it('computes initial exposure and readiness accurately', () => {
    const snap = evaluateComplianceSnapshot(bfsiObligations, {});
    expect(snap.totalObligations).toBe(4);
    expect(snap.overdueCount).toBe(1);
    expect(snap.dueSoonCount).toBe(2);
    expect(snap.compliantCount).toBe(1);
    expect(snap.readinessPct).toBe(25);
    expect(snap.totalExposureInr).toBeGreaterThan(0);
    expect(snap.mitigatedInr).toBe(0);
  });

  it('reduces exposure and increases readiness when obligations are remediated', () => {
    const snap = evaluateComplianceSnapshot(bfsiObligations, {
      'bfsi-dpdp-consent': true,
    });
    expect(snap.overdueCount).toBe(0);
    expect(snap.compliantCount).toBe(2);
    expect(snap.readinessPct).toBe(50);
    expect(snap.mitigatedInr).toBe(25000000);
  });

  it('formats INR in Crores and Lakhs cleanly', () => {
    expect(formatInrCompact(25000000)).toBe('₹2.50 Cr');
    expect(formatInrCompact(500000)).toBe('₹5.0 L');
  });

  it('builds a Board Audit Readiness Markdown brief', () => {
    const snap = evaluateComplianceSnapshot(bfsiObligations, {});
    const md = buildBoardAuditMarkdown('BFSI & FinTech', snap, bfsiObligations, {});
    expect(md).toContain('Lexplosion Komrisk Board Audit Brief — BFSI & FinTech');
    expect(md).toContain('Compliance Readiness:** 25%');
  });
});
