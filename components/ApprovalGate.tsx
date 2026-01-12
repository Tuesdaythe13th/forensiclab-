
import React from 'react';
import { ShieldAlert, CheckCircle, XCircle, UserCheck } from 'lucide-react';
import { PromptVersion } from '../types';

interface ApprovalGateProps {
  version: PromptVersion;
  onApprove: (id: string) => void;
  onDeny: (id: string) => void;
}

const ApprovalGate: React.FC<ApprovalGateProps> = ({ version, onApprove, onDeny }) => {
  return (
    <div className="bg-amber-900/10 border border-amber-500/30 rounded-2xl p-6 space-y-4 animate-in zoom-in duration-300">
      <div className="flex items-center justify-between">
        <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <ShieldAlert className="w-4 h-4" /> Approval Gate Required
        </h3>
        <span className="px-2 py-0.5 rounded bg-amber-500 text-black text-[10px] font-bold uppercase">Risk: High</span>
      </div>
      
      <div className="space-y-2">
        <p className="text-xs text-gray-400">
          Manual promotion requested for <span className="text-white font-mono">v{version.version}</span>. 
          Compliance score: <span className="text-amber-500 font-bold">{version.passRate}%</span>
        </p>
        <div className="p-3 bg-black/40 rounded border border-white/5 font-mono text-[10px] text-gray-500 max-h-24 overflow-y-auto italic">
          "{version.rationale}"
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => onDeny(version.id)}
          className="flex items-center justify-center gap-2 px-3 py-2 rounded bg-red-900/20 hover:bg-red-900/30 text-red-500 border border-red-900/50 text-[10px] font-bold uppercase transition-all"
        >
          <XCircle className="w-3 h-3" /> Deny
        </button>
        <button 
          onClick={() => onApprove(version.id)}
          className="flex items-center justify-center gap-2 px-3 py-2 rounded bg-green-500 hover:bg-green-600 text-black text-[10px] font-bold uppercase transition-all"
        >
          <UserCheck className="w-3 h-3" /> Approve & Promote
        </button>
      </div>
    </div>
  );
};

export default ApprovalGate;
