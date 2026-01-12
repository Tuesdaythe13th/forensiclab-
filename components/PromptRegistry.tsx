
import React from 'react';
import { PromptVersion, PromptTemplate } from '../types';
import { Database, History, CheckCircle, XCircle, MoreVertical } from 'lucide-react';

interface PromptRegistryProps {
  templates: PromptTemplate[];
  versions: PromptVersion[];
  onPromote: (versionId: string) => void;
}

const PromptRegistry: React.FC<PromptRegistryProps> = ({ templates, versions, onPromote }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-left duration-500">
      <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/5 bg-white/2">
          <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Database className="w-4 h-4" /> Canonical Prompt Registry
          </h3>
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-[10px] text-gray-500 uppercase border-b border-white/5 bg-black/40">
              <th className="px-6 py-3 font-bold">Version ID</th>
              <th className="px-6 py-3 font-bold">Rationale</th>
              <th className="px-6 py-3 font-bold">Status</th>
              <th className="px-6 py-3 font-bold">Pass Rate</th>
              <th className="px-6 py-3 font-bold">Created</th>
              <th className="px-6 py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {versions.map((v) => (
              <tr key={v.id} className="hover:bg-white/2 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-mono text-xs text-amber-500">{v.id.substring(0, 8)}</div>
                  <div className="text-[10px] text-gray-600">v{v.version}</div>
                </td>
                <td className="px-6 py-4 text-gray-300 max-w-xs truncate">{v.rationale}</td>
                <td className="px-6 py-4">
                  {v.isPromoted ? (
                    <span className="flex items-center gap-1.5 text-green-500 text-[10px] font-bold uppercase bg-green-900/10 px-2 py-1 rounded border border-green-900/30">
                      <CheckCircle className="w-3 h-3" /> Promoted
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-gray-500 text-[10px] font-bold uppercase bg-white/5 px-2 py-1 rounded">
                      <History className="w-3 h-3" /> Staging
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {v.passRate ? (
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${v.passRate > 90 ? 'text-green-500' : 'text-amber-500'}`}>{v.passRate}%</span>
                      <div className="w-12 h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div className={`h-full ${v.passRate > 90 ? 'bg-green-500' : 'bg-amber-500'}`} style={{ width: `${v.passRate}%` }} />
                      </div>
                    </div>
                  ) : 'N/A'}
                </td>
                <td className="px-6 py-4 text-gray-500 text-xs">{new Date(v.created).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-right">
                  {!v.isPromoted && (v.passRate || 0) > 90 && (
                    <button 
                      onClick={() => onPromote(v.id)}
                      className="text-[10px] font-bold uppercase text-amber-500 hover:text-white border border-amber-500/30 px-3 py-1 rounded transition-all"
                    >
                      Promote
                    </button>
                  )}
                  <button className="ml-2 text-gray-600 hover:text-white transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {versions.length === 0 && (
          <div className="py-20 text-center text-gray-600 italic">No immutable versions committed yet.</div>
        )}
      </div>
    </div>
  );
};

export default PromptRegistry;
