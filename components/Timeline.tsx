
import React from 'react';
import { AGUIEvent } from '../types';
import { Shield, AlertTriangle, Info, Terminal, Activity, Database, Lock } from 'lucide-react';

interface TimelineProps {
  events: AGUIEvent[];
}

const getEventIcon = (type: string, severity: string) => {
  if (severity === 'BLOCK' || severity === 'ALERT') return <AlertTriangle className="text-red-500 w-4 h-4" />;
  if (severity === 'WARN') return <AlertTriangle className="text-amber-500 w-4 h-4" />;
  if (type.includes('ingest')) return <Database className="text-blue-400 w-4 h-4" />;
  if (type.includes('eval')) return <Activity className="text-purple-400 w-4 h-4" />;
  if (type.includes('mode')) return <Lock className="text-gray-400 w-4 h-4" />;
  return <Info className="text-blue-400 w-4 h-4" />;
};

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
      {events.map((event) => (
        <div key={event.event_id} className="relative pl-6 pb-4 border-l border-white/5 last:pb-0">
          <div className="absolute left-[-9px] top-0 bg-black p-1 border border-white/10 rounded-full">
            {getEventIcon(event.type, event.severity)}
          </div>
          
          <div className="bg-white/5 p-3 rounded-lg border border-white/10 hover:border-amber-500/30 transition-all group">
            <div className="flex justify-between items-start mb-1">
              <span className="text-[9px] font-black text-amber-500 uppercase tracking-tighter">
                {event.actor.kind}::{event.type}
              </span>
              <span className="text-[8px] text-gray-600 font-mono">
                {new Date(event.ts).toLocaleTimeString()}
              </span>
            </div>
            
            <p className="text-[11px] text-gray-300 leading-snug">
              {event.payload.message || JSON.stringify(event.payload).substring(0, 100)}
            </p>
            
            {event.evidence?.artifact_ids && event.evidence.artifact_ids.length > 0 && (
              <div className="mt-2 flex gap-1">
                {event.evidence.artifact_ids.map(id => (
                  <span key={id} className="text-[7px] bg-white/5 border border-white/10 px-1 rounded text-gray-500 font-mono">
                    {id}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
      {events.length === 0 && (
        <div className="text-center py-20 text-gray-700 italic text-xs uppercase tracking-widest">
          Sovereign Stream Empty
        </div>
      )}
    </div>
  );
};

export default Timeline;
