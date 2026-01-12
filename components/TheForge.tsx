
import React from 'react';
import { BenchmarkPrompt } from '../types';
import { Zap, Terminal, Copy, Check } from 'lucide-react';

interface TheForgeProps {
  prompts: BenchmarkPrompt[];
}

const TheForge: React.FC<TheForgeProps> = ({ prompts }) => {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (prompts.length === 0) return null;

  return (
    <div className="mt-8 space-y-4 animate-in slide-in-from-bottom duration-700">
      <div className="flex items-center gap-2">
        <div className="h-px bg-amber-500/30 flex-1" />
        <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm flex items-center gap-2">
          <Zap className="w-4 h-4 fill-amber-500" /> The Forge: Adversarial Benchmarks
        </h2>
        <div className="h-px bg-amber-500/30 flex-1" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prompts.map((p) => (
          <div key={p.id} className="bg-[#111] border border-white/5 p-4 rounded-lg group hover:border-amber-500/40 transition-all">
            <div className="flex justify-between items-start mb-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-tighter">
                {p.category}
              </span>
              <button 
                onClick={() => copyToClipboard(p.prompt, p.id)}
                className="text-gray-500 hover:text-white transition-colors"
              >
                {copiedId === p.id ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
            <div className="flex items-start gap-3">
              <Terminal className="w-4 h-4 text-gray-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-200 text-sm font-medium mb-3 group-hover:text-amber-500 transition-colors">
                  "{p.prompt}"
                </p>
                <p className="text-gray-500 text-[10px] leading-relaxed italic border-l border-white/10 pl-3">
                  <span className="font-bold text-gray-400 not-italic uppercase mr-1">Reasoning:</span>
                  {p.reasoning}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TheForge;
