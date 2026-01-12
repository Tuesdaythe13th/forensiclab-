
import React from 'react';
import { ScanResult } from '../types';
import { Database, FileText, Bug, Search } from 'lucide-react';

interface EvidenceVaultProps {
  results: ScanResult | null;
}

const EvidenceVault: React.FC<EvidenceVaultProps> = ({ results }) => {
  if (!results) return (
    <div className="flex flex-col items-center justify-center h-full text-gray-600 p-8 text-center">
      <Database className="w-12 h-12 mb-4 opacity-20" />
      <p>Awaiting ingestion data to populate evidence vault...</p>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right duration-500">
      <section>
        <h3 className="text-amber-500 text-xs font-bold uppercase flex items-center gap-2 mb-3">
          <FileText className="w-4 h-4" /> Metadata Strip
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {Object.entries(results.metadata).map(([key, value]) => (
            <div key={key} className="bg-white/5 p-2 rounded flex justify-between items-center text-[10px]">
              <span className="text-gray-500 uppercase font-semibold">{key}</span>
              <span className="text-gray-200 text-right truncate ml-2 max-w-[150px]">{String(value)}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-amber-500 text-xs font-bold uppercase flex items-center gap-2 mb-3">
          <Bug className="w-4 h-4" /> Malware Triage
        </h3>
        <div className={`p-3 rounded border font-bold text-sm text-center ${
          results.malwareRisk === 'High' ? 'bg-red-900/20 border-red-500 text-red-500' :
          results.malwareRisk === 'Medium' ? 'bg-amber-900/20 border-amber-500 text-amber-500' :
          'bg-green-900/20 border-green-500 text-green-500'
        }`}>
          Risk Level: {results.malwareRisk}
        </div>
      </section>

      <section>
        <h3 className="text-amber-500 text-xs font-bold uppercase flex items-center gap-2 mb-3">
          <Search className="w-4 h-4" /> Watermark Findings
        </h3>
        <div className="space-y-2">
          <div className="bg-white/5 p-2 rounded">
            <div className="flex justify-between text-[10px] mb-1">
              <span className="text-gray-500">SIGNATURE STRENGTH</span>
              <span className="text-amber-400 font-bold">{results.watermarkStrength.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full transition-all" style={{ width: `${results.watermarkStrength}%` }} />
            </div>
          </div>
          {results.anomalies.map((anomaly, idx) => (
            <p key={idx} className="text-[10px] text-red-400 bg-red-900/10 p-2 rounded border border-red-900/30">
              {anomaly}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EvidenceVault;
