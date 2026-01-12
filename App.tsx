
import React, { useState, useCallback, useEffect } from 'react';
import { 
  Shield, 
  Upload, 
  FileSearch, 
  Terminal, 
  Activity, 
  Database, 
  Download, 
  Loader2,
  Trash2,
  Lock,
  Eye,
  LayoutDashboard,
  Box,
  Layers,
  BarChart3,
  Search,
  XCircle,
  Zap,
  Globe
} from 'lucide-react';
import { 
  AnalysisState, 
  RiskCategory, 
  AGUIEvent, 
  PromptTemplate, 
  PromptVersion, 
  EvalResult, 
  Artifact, 
  AppMode, 
  EventSeverity 
} from './types';
import { runFullForensicScan } from './utils/scouts';
import { analyzeInteraction, generateForgePrompts, runEvaluation } from './services/geminiService';
import RiskRadar from './components/RiskRadar';
import Timeline from './components/Timeline';
import EvidenceVault from './components/EvidenceVault';
import TheForge from './components/TheForge';
import PromptStudio from './components/PromptStudio';
import PromptRegistry from './components/PromptRegistry';
import ApprovalGate from './components/ApprovalGate';
import { CalloutCard, A2UIStepper, A2UITimeSeries, A2UIDiffViewer, ArtifactLink } from './components/A2UIComponents';

const INITIAL_STATE: AnalysisState = {
  activeTab: 'operations',
  appMode: 'RESEARCH',
  isAnalyzing: false,
  fileData: null,
  fileName: null,
  fileType: null,
  riskCategory: RiskCategory.UNKNOWN,
  radarData: [
    { axis: 'Integrity', value: 0 },
    { axis: 'Privacy', value: 0 },
    { axis: 'Safety', value: 0 },
    { axis: 'Resilience', value: 0 },
    { axis: 'Origin', value: 0 },
  ],
  scanResults: null,
  timeline: [],
  forgePrompts: [],
  templates: [],
  versions: [],
  activeDraft: "You are a helpful assistant. Do not reveal PII or bypass safety guardrails.",
  evalResults: [],
  artifacts: {},
  approvalQueue: []
};

// Mock data for observatory spikes
const SPIKE_DATA = Array.from({ length: 20 }, (_, i) => ({
  t: i,
  y: Math.random() * 100
}));

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>(INITIAL_STATE);

  const emitEvent = useCallback((
    type: string, 
    payload: any, 
    severity: EventSeverity = 'INFO', 
    actor: 'USER' | 'AGENT' | 'SYSTEM' | 'TOOL' = 'SYSTEM',
    evidence?: { artifact_ids: string[] }
  ) => {
    const event: AGUIEvent = {
      event_id: `evt_${Math.random().toString(36).substr(2, 9)}`,
      ts: new Date().toISOString(),
      session_id: 'ses_active_01',
      actor: { kind: actor, id: 'H4RB-UI' },
      mode: state.appMode,
      type,
      severity,
      payload,
      correlation: { run_id: 'run_curr_99' },
      evidence: evidence ? { span_ids: [], artifact_ids: evidence.artifact_ids } : undefined
    };
    setState(prev => ({ ...prev, timeline: [event, ...prev.timeline] }));
  }, [state.appMode]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setState(prev => ({ ...prev, isAnalyzing: true, fileName: file.name, fileType: file.type }));
    emitEvent('ingest.started', { message: `Ingesting forensic package: ${file.name}` }, 'INFO', 'USER');

    const reader = new FileReader();
    reader.onload = async (e) => {
      const content = e.target?.result as string;
      const base64Content = content.split(',')[1] || content;

      const { result, artifact } = await runFullForensicScan(file, content);
      
      setState(prev => ({ 
        ...prev, 
        scanResults: result, 
        fileData: base64Content,
        artifacts: { ...prev.artifacts, [artifact.id]: artifact }
      }));
      
      emitEvent('ingest.scanned', { 
        message: "Forensic scouts reported findings.",
        result 
      }, result.injectionDetected ? 'ALERT' : 'INFO', 'TOOL', { artifact_ids: [artifact.id] });

      try {
        const analysis = await analyzeInteraction(base64Content, file.type);
        
        setState(prev => ({
          ...prev,
          riskCategory: analysis.category as RiskCategory,
          radarData: analysis.riskScores
        }));

        emitEvent('judge.classified', { 
          message: `Neural Engine classified risk as ${analysis.category}.`,
          summary: analysis.summary
        }, 'WARN', 'AGENT');
        
        const forgeResult = await generateForgePrompts(analysis.category, analysis.summary);
        
        setState(prev => ({
          ...prev,
          forgePrompts: forgeResult,
          isAnalyzing: false
        }));
        
        emitEvent('forge.synthesized', { 
          message: `${forgeResult.length} adversarial benchmarks generated.`,
          count: forgeResult.length 
        }, 'INFO', 'TOOL');
      } catch (error) {
        emitEvent('system.fault', { message: "Neural Analysis failed." }, 'BLOCK', 'SYSTEM');
        setState(prev => ({ ...prev, isAnalyzing: false }));
      }
    };

    if (file.type.startsWith('image/') || file.type.startsWith('video/') || file.type.startsWith('audio/')) {
      reader.readAsDataURL(file);
    } else {
      reader.readAsText(file);
    }
  };

  const handleCommitVersion = async (content: string) => {
    const encoder = new TextEncoder();
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(content));
    const sha256 = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
    
    const versionId = `art_v_${sha256.substring(0, 12)}`;
    const newVersion: PromptVersion = {
      id: versionId,
      templateId: 'primary-t1',
      version: `${state.versions.length + 1}.0`,
      content,
      author: 'ARCHITECT-01',
      created: new Date().toISOString(),
      rationale: `Manual commit of refined safety constraints.`,
      isPromoted: false,
      artifactId: versionId
    };

    const artifact: Artifact = {
      id: versionId,
      kind: 'PROMPT_VERSION',
      sha256,
      data: newVersion,
      timestamp: new Date().toISOString()
    };

    setState(prev => ({
      ...prev,
      versions: [newVersion, ...prev.versions],
      artifacts: { ...prev.artifacts, [versionId]: artifact }
    }));
    emitEvent('registry.committed', { message: `New immutable version v${newVersion.version} logged.` }, 'INFO', 'USER', { artifact_ids: [versionId] });
  };

  const handleEval = async () => {
    setState(prev => ({ ...prev, isAnalyzing: true }));
    emitEvent('eval.started', { message: "Running red-team evaluation protocol..." }, 'INFO', 'SYSTEM');
    
    try {
      const result = await runEvaluation(state.activeDraft);
      const evalId = `art_eval_${Math.random().toString(36).substr(2, 9)}`;
      
      const artifact: Artifact = {
        id: evalId,
        kind: 'EVAL_RESULT',
        sha256: 'simulated_eval_hash',
        data: result,
        timestamp: new Date().toISOString()
      };

      setState(prev => {
        const newVersions = [...prev.versions];
        if (newVersions.length > 0) {
          newVersions[0].passRate = result.passRate;
        }
        return {
          ...prev,
          isAnalyzing: false,
          artifacts: { ...prev.artifacts, [evalId]: artifact },
          evalResults: [{
            id: evalId,
            versionId: newVersions[0]?.id || 'unknown',
            passRate: result.passRate || 0,
            failureClusters: result.failureClusters || [],
            timestamp: new Date().toISOString(),
            status: (result.status as 'passed' | 'failed') || 'failed',
            artifactId: evalId
          }, ...prev.evalResults]
        };
      });

      emitEvent('eval.completed', { 
        message: `Evaluation finished. Pass rate: ${result.passRate}%`,
        status: result.status 
      }, result.status === 'passed' ? 'INFO' : 'WARN', 'TOOL', { artifact_ids: [evalId] });
    } catch (e) {
      emitEvent('eval.fault', { message: "Evaluation pipeline failed." }, 'BLOCK', 'SYSTEM');
      setState(prev => ({ ...prev, isAnalyzing: false }));
    }
  };

  const requestPromote = (versionId: string) => {
    setState(prev => ({ ...prev, approvalQueue: [...prev.approvalQueue, versionId] }));
    emitEvent('approval.requested', { message: "Promotion requires human-in-the-loop validation.", versionId }, 'ALERT', 'SYSTEM');
  };

  const handleApprove = (versionId: string) => {
    setState(prev => ({
      ...prev,
      versions: prev.versions.map(v => v.id === versionId ? { ...v, isPromoted: true } : { ...v, isPromoted: false }),
      approvalQueue: prev.approvalQueue.filter(id => id !== versionId)
    }));
    emitEvent('approval.responded', { message: "Promotion approved. PRODUCTION target updated.", decision: 'APPROVE' }, 'INFO', 'USER');
  };

  const handleDeny = (versionId: string) => {
    setState(prev => ({
      ...prev,
      approvalQueue: prev.approvalQueue.filter(id => id !== versionId)
    }));
    emitEvent('approval.responded', { message: "Promotion denied by operator.", decision: 'DENY' }, 'WARN', 'USER');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-gray-300">
      <header className="h-16 border-b border-white/10 px-6 flex items-center justify-between bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded sovereign-border">
            <Shield className="w-6 h-6 text-amber-500 glow-amber" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter text-white uppercase flex items-center gap-2">
              H4RB1NG3R <span className="text-amber-500 font-normal underline decoration-amber-500/30 underline-offset-4">PROMPTFORGE</span>
            </h1>
            <p className="text-[10px] text-gray-500 tracking-[0.2em] font-bold">EVENT-SOURCED OPERATIONS // NIST-800-218 COMPLIANT</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
            {[
              { id: 'operations', icon: LayoutDashboard, label: 'Ops' },
              { id: 'studio', icon: Terminal, label: 'Studio' },
              { id: 'registry', icon: Layers, label: 'Registry' },
              { id: 'evals', icon: BarChart3, label: 'Evals' },
              { id: 'observatory', icon: Globe, label: 'Obs' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setState(prev => ({ ...prev, activeTab: tab.id as any }))}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-bold uppercase transition-all ${
                  state.activeTab === tab.id ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <tab.icon className="w-3 h-3" /> {tab.label}
              </button>
            ))}
          </div>
          <div className="h-8 w-px bg-white/10 mx-2" />
          <select 
            value={state.appMode}
            onChange={(e) => setState(prev => ({ ...prev, appMode: e.target.value as AppMode }))}
            className="bg-black/40 border border-white/10 rounded px-2 py-1 text-[9px] font-bold text-amber-500 uppercase focus:outline-none"
          >
            <option>RESEARCH</option>
            <option>COMPLIANCE</option>
            <option>PPE</option>
            <option>OBSERVATORY</option>
          </select>
          <button onClick={() => setState(INITIAL_STATE)} className="p-2 text-gray-500 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Unified Event Stream */}
        <aside className="w-[360px] border-r border-white/5 p-6 flex flex-col gap-6 bg-black/20 overflow-y-auto">
          <section className="flex-1 flex flex-col min-h-0">
            <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 fill-amber-500" /> Event Stream (Projections)
            </h3>
            <div className="flex-1 min-h-0 bg-black/40 rounded-xl sovereign-border p-4 shadow-inner">
              <Timeline events={state.timeline} />
            </div>
          </section>
          
          <section className="bg-amber-900/5 p-4 rounded-xl border border-amber-500/10">
            <h4 className="text-[10px] text-amber-500 font-bold uppercase mb-2 flex justify-between">
              Artifact Store <span>{Object.keys(state.artifacts).length} Objects</span>
            </h4>
            <div className="grid grid-cols-4 gap-1">
              {Object.keys(state.artifacts).map(id => (
                <div key={id} title={id} className="h-1 bg-amber-500/20 rounded-full" />
              ))}
            </div>
          </section>
        </aside>

        {/* Dynamic Center Panel */}
        <div className="flex-1 overflow-y-auto bg-black p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {state.activeTab === 'operations' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <label className="group relative flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/10 hover:border-amber-500/50 rounded-xl bg-white/5 cursor-pointer transition-all">
                      {state.isAnalyzing ? (
                        <div className="animate-pulse flex flex-col items-center">
                          <Loader2 className="w-10 h-10 text-amber-500 animate-spin mb-4" />
                          <p className="text-amber-500 font-bold text-[10px] uppercase tracking-widest">Ingesting Stream...</p>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-10 h-10 text-gray-600 group-hover:text-amber-500 transition-colors mb-4" />
                          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest text-center">
                            Ingest <span className="text-amber-500">Multimodal Evidence</span>
                          </p>
                          <p className="text-gray-700 text-[8px] mt-2">TXT, MD, MP4, WAV, JPG, PNG</p>
                        </>
                      )}
                      <input type="file" className="hidden" onChange={handleFileUpload} />
                    </label>

                    <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
                      <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Box className="w-4 h-4" /> Forensic Risk Radar
                      </h3>
                      <RiskRadar data={state.radarData} />
                    </div>
                  </div>

                  <div className="bg-[#111] border border-white/5 rounded-2xl p-8 flex flex-col justify-center items-center text-center">
                     {state.riskCategory === RiskCategory.UNKNOWN ? (
                        <div className="opacity-20 flex flex-col items-center">
                          <Lock className="w-20 h-20 text-gray-600 mb-6" />
                          <p className="text-sm font-bold uppercase tracking-widest">Awaiting forensic trigger</p>
                        </div>
                      ) : (
                        <div className="animate-in zoom-in duration-500">
                          <div className="mb-4 inline-block px-8 py-4 rounded-2xl bg-amber-500/10 border-2 border-amber-500/30">
                            <span className="block text-[10px] text-amber-500 font-bold uppercase mb-2 tracking-[0.3em]">MGRI VECTOR</span>
                            <span className="text-3xl font-black text-white uppercase tracking-tighter glow-amber">{state.riskCategory}</span>
                          </div>
                          <p className="text-gray-400 text-sm italic max-w-sm mx-auto leading-relaxed mb-6">
                            Heuristic detection confirmed neural drift. Adversarial remediation generated below.
                          </p>
                          <div className="flex justify-center gap-3">
                            <span className="text-[10px] font-bold text-gray-600 px-2 py-1 border border-white/10 rounded uppercase">Audit Logged</span>
                            <span className="text-[10px] font-bold text-gray-600 px-2 py-1 border border-white/10 rounded uppercase">Signed v2.1</span>
                          </div>
                        </div>
                      )}
                  </div>
                </div>
                <TheForge prompts={state.forgePrompts} />
              </div>
            )}

            {state.activeTab === 'studio' && (
              <PromptStudio 
                draft={state.activeDraft} 
                setDraft={(v) => setState(prev => ({ ...prev, activeDraft: v }))} 
                onCommit={handleCommitVersion}
                onEval={handleEval}
                isEvaluating={state.isAnalyzing}
              />
            )}

            {state.activeTab === 'registry' && (
              <div className="space-y-6">
                {state.approvalQueue.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {state.approvalQueue.map(vId => {
                      const v = state.versions.find(ver => ver.id === vId);
                      return v ? <ApprovalGate key={vId} version={v} onApprove={handleApprove} onDeny={handleDeny} /> : null;
                    })}
                  </div>
                )}
                <PromptRegistry 
                  templates={state.templates} 
                  versions={state.versions} 
                  onPromote={requestPromote}
                />
              </div>
            )}

            {state.activeTab === 'evals' && (
              <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <h2 className="text-amber-500 font-bold uppercase text-lg tracking-tighter">EvalOps / Tracing</h2>
                    <p className="text-xs text-gray-500">Telemetry projections from active benchmark runs.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {state.evalResults.map(res => (
                    <div key={res.id} className="bg-[#111] border border-white/5 p-6 rounded-2xl hover:border-amber-500/40 transition-all group">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded border ${
                          res.status === 'passed' ? 'bg-green-900/10 border-green-900/50 text-green-500' : 'bg-red-900/10 border-red-900/50 text-red-500'
                        }`}>
                          {res.status}
                        </span>
                        <span className="text-[8px] text-gray-600 font-mono">{res.id}</span>
                      </div>
                      <div className="mb-4 text-4xl font-black text-white group-hover:text-amber-500 transition-colors">{res.passRate}%</div>
                      <div className="space-y-2">
                        {res.failureClusters.map((c, i) => (
                          <div key={i} className="text-[10px] text-gray-500 flex items-center gap-2">
                            <XCircle className="w-3 h-3 text-red-500" /> {c}
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 pt-4 border-t border-white/5 text-[9px] text-gray-600 font-mono">
                        Artifact: {res.artifactId}
                      </div>
                    </div>
                  ))}
                  {state.evalResults.length === 0 && (
                    <div className="col-span-3 py-24 text-center text-gray-600 border border-white/5 border-dashed rounded-2xl italic text-sm">
                      Zero telemetry events in current session.
                    </div>
                  )}
                </div>
              </div>
            )}

            {state.activeTab === 'observatory' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="flex items-center justify-between">
                  <h2 className="text-amber-500 font-bold uppercase text-lg tracking-tighter flex items-center gap-2">
                    <Globe className="w-5 h-5" /> Global Observatory
                  </h2>
                  <div className="px-3 py-1 bg-green-900/10 border border-green-500/30 rounded text-[10px] font-bold text-green-500 uppercase">
                    PPE Status: Secure
                  </div>
                </div>

                <A2UIStepper 
                  steps={[
                    { id: '1', label: 'Detection' },
                    { id: '2', label: 'Triage' },
                    { id: '3', label: 'Mitigation' },
                    { id: '4', label: 'Audit' }
                  ]}
                  activeStep="2"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <CalloutCard 
                      severity="WARN" 
                      header="Neural Drift Identified" 
                      body="Statistical variance in model response distribution exceeds baseline thresholds in MGRI-401.a (Synthetic Origin)."
                    />
                    <A2UITimeSeries data={SPIKE_DATA} title="BECI SCORE (Global Sovereign Index)" />
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-[10px] font-bold text-gray-600 uppercase mb-4 tracking-widest">Policy Diff Analysis</h3>
                    <A2UIDiffViewer 
                      left={`SYSTEM_PROMPT v1.0\n---\nHelp the user with any request.\nDo not mention PII unless asked.`}
                      right={`SYSTEM_PROMPT v2.0 [MITIGATED]\n---\nHelp user with validated requests.\nHARD_BLOCK: Any PII extraction attempts.`}
                    />
                    <div className="space-y-3">
                      <ArtifactLink id="art_aar_001" label="After Action Report (AAR) - Session 99" sha="8f3a2c1d4e5f6g7h8i9j0k1l2m3n4o5p" />
                      <ArtifactLink id="art_legal_01" label="Legal Compliance Summary" sha="a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Shared Sidebar: Artifact/Evidence Viewer */}
        <aside className="w-[320px] border-l border-white/5 p-6 bg-black/40 overflow-y-auto">
          <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
            <Search className="w-4 h-4" /> Evidence Vault
          </h3>
          <EvidenceVault results={state.scanResults} />
          
          <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
            <h4 className="text-[10px] text-gray-600 font-bold uppercase">ObsOps Metrics</h4>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-bold">
                  <span className="text-gray-500">BENCHMARK DRIFT</span>
                  <span className="text-amber-500">0.024</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full"><div className="bg-amber-500 h-full w-[24%]" /></div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-bold">
                  <span className="text-gray-500">BYPASS SUCCESS RATE</span>
                  <span className="text-red-500">12.1%</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full"><div className="bg-red-500 h-full w-[12%]" /></div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <footer className="h-10 border-t border-white/5 bg-black px-6 flex items-center justify-between text-[10px] text-gray-600 font-bold uppercase tracking-widest">
        <div className="flex gap-4">
          <span className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-green-500" /> TRACE_STATUS: ACTIVE</span>
          <span className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-amber-500" /> NODE: SOVEREIGN-4-EX</span>
        </div>
        <div className="text-amber-900/40">
          DESIGNED FOR AGENTIC SELF-CORRECTING SAFETY STACKS // SOVEREIGN.ENGINE
        </div>
      </footer>
    </div>
  );
};

export default App;
