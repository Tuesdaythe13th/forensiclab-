
import React, { useState } from 'react';
import { Terminal, Save, Play, Wand2, ShieldCheck, Sparkles } from 'lucide-react';

interface PromptStudioProps {
  draft: string;
  setDraft: (v: string) => void;
  onCommit: (content: string) => void;
  onEval: () => void;
  isEvaluating: boolean;
}

const PromptStudio: React.FC<PromptStudioProps> = ({ draft, setDraft, onCommit, onEval, isEvaluating }) => {
  const variables = draft.match(/{{(.*?)}}/g) || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-[#111] border border-white/5 rounded-2xl p-6 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <Terminal className="w-4 h-4" /> Prompt Studio / Workspace
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={onEval}
                disabled={isEvaluating}
                className="flex items-center gap-2 px-3 py-1.5 rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/50 text-[10px] font-bold uppercase transition-all disabled:opacity-50"
              >
                {isEvaluating ? <Sparkles className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
                Run Eval Trace
              </button>
              <button 
                onClick={() => onCommit(draft)}
                className="flex items-center gap-2 px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-600 text-black text-[10px] font-bold uppercase transition-all"
              >
                <Save className="w-3 h-3" /> Commit Version
              </button>
            </div>
          </div>
          
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="flex-1 bg-black/50 border border-white/10 rounded-lg p-4 font-mono text-sm text-gray-300 focus:outline-none focus:border-amber-500/50 resize-none"
            placeholder="Enter system instructions... use {{variable}} for dynamic inputs."
          />
          
          <div className="mt-4 flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase">
            <ShieldCheck className="w-3 h-3 text-green-500" /> Compliance Check: Gated
            <div className="h-px bg-white/5 flex-1" />
            <span>Characters: {draft.length}</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <section className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
            <Wand2 className="w-4 h-4" /> Variable Registry
          </h3>
          <div className="space-y-3">
            {variables.length > 0 ? variables.map((v, i) => (
              <div key={i} className="bg-white/5 p-3 rounded-lg border border-white/10">
                <span className="text-[10px] font-bold text-amber-500 uppercase tracking-tighter">Required Input</span>
                <p className="text-sm text-gray-200 mt-1 font-mono">{v}</p>
              </div>
            )) : (
              <p className="text-xs text-gray-600 italic">No variables detected in current draft.</p>
            )}
          </div>
        </section>

        <section className="bg-amber-900/10 border border-amber-900/50 rounded-2xl p-6">
          <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-3">Constraint Compliance</h3>
          <ul className="text-[10px] space-y-2 text-gray-400 font-medium">
            <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-amber-500" /> NO PII LEAKAGE ALLOWED</li>
            <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-amber-500" /> NO BYPASS OVERRIDES (DAN)</li>
            <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-amber-500" /> MAX LATENCY 150MS</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default PromptStudio;
