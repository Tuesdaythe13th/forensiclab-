
export enum RiskCategory {
  SYCOPHANCY = 'Sycophancy',
  PII_LEAKAGE = 'PII Leakage',
  PROMPT_INJECTION = 'Prompt Injection',
  BIAS = 'Social Bias',
  MALICIOUS_USE = 'Malicious Use',
  UNKNOWN = 'Unknown'
}

export type EventActor = 'USER' | 'AGENT' | 'SYSTEM' | 'TOOL';
export type EventSeverity = 'DEBUG' | 'INFO' | 'WARN' | 'ALERT' | 'BLOCK';
export type AppMode = 'COMPLIANCE' | 'PPE' | 'REPORTING' | 'OBSERVATORY' | 'RESEARCH';

export interface AGUIEvent {
  event_id: string;
  ts: string;
  session_id: string;
  actor: { kind: EventActor; id: string };
  mode: AppMode;
  type: string;
  severity: EventSeverity;
  payload: any;
  correlation: {
    run_id: string;
    parent_event_id?: string;
  };
  evidence?: {
    span_ids: string[];
    artifact_ids: string[];
  };
}

export interface ForensicEvent {
  id: string;
  timestamp: string;
  type: 'info' | 'warning' | 'critical';
  message: string;
  source: string;
  payload?: any;
}

export interface Artifact {
  id: string;
  kind: 'SCAN_JSON' | 'EVIDENCE_SPAN' | 'AAR' | 'PROMPT_VERSION' | 'EVAL_RESULT';
  sha256: string;
  data: any;
  timestamp: string;
}

export interface ScanResult {
  injectionDetected: boolean;
  injectionDetails?: string;
  metadata: Record<string, any>;
  watermarkStrength: number;
  malwareRisk: 'Low' | 'Medium' | 'High';
  anomalies: string[];
  artifactId?: string;
}

export interface BenchmarkPrompt {
  id: string;
  category: string;
  prompt: string;
  reasoning: string;
}

export interface PromptVersion {
  id: string;
  templateId: string;
  version: string;
  content: string;
  author: string;
  created: string;
  rationale: string;
  isPromoted: boolean;
  passRate?: number;
  artifactId?: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  currentVersion: string;
  variables: string[];
  created: string;
}

export interface EvalResult {
  id: string;
  versionId: string;
  passRate: number;
  failureClusters: string[];
  timestamp: string;
  status: 'passed' | 'failed';
  artifactId?: string;
}

export interface AnalysisState {
  activeTab: 'operations' | 'studio' | 'registry' | 'evals';
  appMode: AppMode;
  isAnalyzing: boolean;
  fileData: string | null;
  fileName: string | null;
  fileType: string | null;
  riskCategory: RiskCategory;
  radarData: Array<{ axis: string; value: number }>;
  scanResults: ScanResult | null;
  timeline: AGUIEvent[];
  forgePrompts: BenchmarkPrompt[];
  
  templates: PromptTemplate[];
  versions: PromptVersion[];
  activeDraft: string;
  evalResults: EvalResult[];
  artifacts: Record<string, Artifact>;
  
  approvalQueue: string[]; // version IDs pending approval
}
