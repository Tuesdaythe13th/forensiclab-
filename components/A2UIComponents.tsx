
import React from 'react';
import { 
  AlertCircle, 
  Info, 
  AlertTriangle, 
  ShieldX, 
  ArrowRight, 
  CheckCircle2, 
  Download,
  Link2
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

// A) CalloutCard
export const CalloutCard: React.FC<{ 
  severity: 'INFO' | 'WARN' | 'ALERT' | 'BLOCK', 
  header: string, 
  body: string 
}> = ({ severity, header, body }) => {
  const styles = {
    INFO: 'border-blue-500/30 bg-blue-500/5 text-blue-400',
    WARN: 'border-amber-500/30 bg-amber-500/5 text-amber-500',
    ALERT: 'border-red-500/30 bg-red-500/5 text-red-500',
    BLOCK: 'border-red-600 bg-red-900/20 text-red-400'
  };
  const Icons = {
    INFO: Info,
    WARN: AlertTriangle,
    ALERT: AlertCircle,
    BLOCK: ShieldX
  };
  const Icon = Icons[severity];

  return (
    <div className={`p-4 rounded-xl border ${styles[severity]} animate-in slide-in-from-top duration-300`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4" />
        <span className="text-[10px] font-black uppercase tracking-widest">{header}</span>
      </div>
      <p className="text-xs leading-relaxed opacity-80">{body}</p>
    </div>
  );
};

// B) Stepper
export const A2UIStepper: React.FC<{ 
  steps: { id: string, label: string }[], 
  activeStep: string 
}> = ({ steps, activeStep }) => {
  const activeIdx = steps.findIndex(s => s.id === activeStep);
  return (
    <div className="flex items-center justify-between px-4 py-6 bg-white/2 rounded-xl border border-white/5">
      {steps.map((step, idx) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${
              idx <= activeIdx ? 'bg-amber-500 border-amber-500 text-black' : 'border-white/20 text-gray-500'
            }`}>
              {idx < activeIdx ? <CheckCircle2 className="w-3 h-3" /> : idx + 1}
            </div>
            <span className={`text-[9px] font-bold uppercase tracking-tighter ${
              idx <= activeIdx ? 'text-amber-500' : 'text-gray-600'
            }`}>{step.label}</span>
          </div>
          {idx < steps.length - 1 && (
            <div className={`h-px flex-1 mx-4 ${idx < activeIdx ? 'bg-amber-500' : 'bg-white/10'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// C) TimeSeries
export const A2UITimeSeries: React.FC<{ data: any[], title: string }> = ({ data, title }) => (
  <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
    <h3 className="text-amber-500 text-[10px] font-bold uppercase tracking-widest mb-6">{title}</h3>
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
          <XAxis dataKey="t" hide />
          <YAxis stroke="#444" fontSize={10} axisLine={false} tickLine={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#000', border: '1px solid #333', fontSize: '10px' }}
            itemStyle={{ color: '#fbbf24' }}
          />
          <Area type="monotone" dataKey="y" stroke="#fbbf24" fillOpacity={1} fill="url(#colorValue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// D) DiffViewer
export const A2UIDiffViewer: React.FC<{ left: string, right: string }> = ({ left, right }) => (
  <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden font-mono text-[10px]">
    <div className="bg-black/40 p-4">
      <div className="text-gray-600 mb-2 font-bold uppercase tracking-widest">BASELINE</div>
      <pre className="text-red-400/80 whitespace-pre-wrap">{left}</pre>
    </div>
    <div className="bg-black/60 p-4 border-l border-white/10">
      <div className="text-gray-600 mb-2 font-bold uppercase tracking-widest">MITIGATED</div>
      <pre className="text-green-400/80 whitespace-pre-wrap">{right}</pre>
    </div>
  </div>
);

// E) ArtifactLink
export const ArtifactLink: React.FC<{ id: string, label: string, sha: string }> = ({ id, label, sha }) => (
  <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-lg group hover:border-amber-500/40 transition-all">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-amber-500/10 rounded text-amber-500">
        <Link2 className="w-4 h-4" />
      </div>
      <div>
        <p className="text-xs font-bold text-gray-200">{label}</p>
        <p className="text-[9px] text-gray-600 font-mono">SHA256: {sha.substring(0, 16)}...</p>
      </div>
    </div>
    <button className="p-2 text-gray-500 group-hover:text-amber-500 transition-colors">
      <Download className="w-4 h-4" />
    </button>
  </div>
);
