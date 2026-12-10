export type IndustryProfileId = 'bfsi' | 'manufacturing' | 'saas';

export type ComplianceDomain =
  | 'Corporate & MCA'
  | 'Data Privacy (DPDP)'
  | 'Labour & Safety'
  | 'Tax & GST';

export type ObligationStatus = 'overdue' | 'due_soon' | 'compliant';

export type SeverityLevel = 'critical' | 'high' | 'medium';

export interface ComplianceObligation {
  id: string;
  profileId: IndustryProfileId;
  actName: string;
  sectionRef: string;
  title: string;
  domain: ComplianceDomain;
  ownerRole: string;
  dueInDays: number;
  initialStatus: ObligationStatus;
  severity: SeverityLevel;
  /** Maximum statutory penalty exposure in INR */
  maxPenaltyInr: number;
  penaltyFormula: string;
  remediationSteps: string[];
}

export interface IndustryProfile {
  id: IndustryProfileId;
  name: string;
  subtitle: string;
}

export interface DomainReadiness {
  domain: ComplianceDomain;
  totalCount: number;
  compliantCount: number;
  readinessPct: number;
  exposureInr: number;
}

export interface ComplianceDashboardSnapshot {
  totalObligations: number;
  compliantCount: number;
  overdueCount: number;
  dueSoonCount: number;
  readinessPct: number;
  totalExposureInr: number;
  mitigatedInr: number;
  domainBreakdown: DomainReadiness[];
}
