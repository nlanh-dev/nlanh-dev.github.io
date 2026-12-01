export type ProvenanceTag = '[n]' | '[BA]' | '[SA]' | '[GP]';

export type NetworkZoneId = 'internet' | 'it' | 'idmz' | 'ot_l3' | 'control_l0_2';

export interface ArchNode {
  id: string;
  label: string;
  zone: NetworkZoneId;
  purdue: string;
  role: string;
  osOrTech: string;
  scenarioStatus: 'unaffected' | 'entry_point' | 'encrypted' | 'tampered_suspected' | 'bypassed' | 'detection_fired' | 'unverified_safety';
  ciaImpact: string;
  tag: ProvenanceTag;
  details: string;
}

export interface AttackStage {
  id: number;
  simStageName: string;
  pdfStageName: string;
  timeLabel: string;
  attackerAction: string;
  observableTrace: string;
  controlStatus: 'missing' | 'present';
  controlNote: string;
  affectedNodeIds: string[];
  activePaths: string[];
  potentialImpact: string;
  tag: ProvenanceTag;
}

export interface BiaProcess {
  id: string;
  name: string;
  criticality: 'Life-critical' | 'Essential' | 'Supporting';
  consequence: string;
  mtdHours: number;
  workaround: string;
  tag: ProvenanceTag;
}

export interface BiaAsset {
  asset: string;
  functionRef: string;
  mtdHours: number | null;
  rtoHours: number | null;
  rpo: string;
  wrtHours: number | null;
  checkSum: string;
  priority: string;
  tag: ProvenanceTag;
}

export interface IRLifecyclePhase {
  step: number;
  name: string;
  window: string;
  lead: string;
  coreActivities: string[];
  exitCriterion: string;
  records: string[];
  otConsideration: string;
  tag: ProvenanceTag;
}

export interface IRTEventRow {
  id: string;
  phase: 'A. Detection and analysis' | 'B. Containment' | 'C. Evidence preservation, investigation and integrity assessment' | 'D. Eradication and remediation' | 'E. Operational recovery' | 'F. Post-incident activity';
  timestamp: string;
  hourOffset: number;
  responsibleParty: string;
  responsibleGroup: 'MSSP / Forensics' | 'Incident Commander' | 'OT / Safety' | 'DR / BC Team' | 'Legal / HR';
  actionTaken: string;
  expectedOutcome: string;
  isGate?: boolean;
}

export interface DRStep {
  step: number;
  title: string;
  objective: string;
  responsibleRole: string;
  requiredAction: string;
  acceptanceCriteria: string;
  signatories: string;
  tag: ProvenanceTag;
}

export interface RoadmapPhase {
  id: string;
  phase: string;
  timing: string;
  startMonth: number;
  endMonth: number;
  accountable: string;
  resources: string;
  costBand: 'Low' | 'Medium' | 'High';
  activities: string[];
  closesGaps: string[];
  dependsOn?: string;
}

export interface TabletopOption {
  id: string;
  label: string;
  isOptimal: boolean;
  feedback: string;
  scoreDelta: number;
}

export interface TabletopInject {
  id: number;
  time: string;
  inject: string;
  questions: string[];
  expectedDecision: string;
  observedStatus: 'Not yet exercised';
  options: TabletopOption[];
}
