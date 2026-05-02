
import React from 'react';
import { Activity, RiskLevel, CommandStatus } from '../types';

interface AlertsProps {
  activities: Activity[];
}

const Alerts: React.FC<AlertsProps> = ({ activities }) => {
  const riskyActivities = activities.filter(
    a => a.risk === RiskLevel.HIGH || a.risk === RiskLevel.CRITICAL
  );

  const getRiskBadge = (risk: RiskLevel) => {
    switch (risk) {
      case RiskLevel.HIGH: return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      case RiskLevel.CRITICAL: return 'bg-rose-600 text-white border-rose-700';
      default: return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Risk Alerts</h2>
          <p className="text-slate-400">Real-time monitoring of high-impact and potentially dangerous operations.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-2 flex items-center gap-2 text-rose-400 text-sm font-bold">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
            {riskyActivities.length} Active Alerts
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {riskyActivities.length > 0 ? (
          riskyActivities.map((activity) => (
            <div 
              key={activity.id} 
              className="bg-slate-900/40 border border-slate-800 hover:border-rose-500/30 rounded-2xl p-6 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 border border-rose-500/20">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter border ${getRiskBadge(activity.risk)}`}>
                        {activity.risk} RISK
                      </span>
                      <span className="text-slate-500 text-xs font-medium">{activity.time}</span>
                    </div>
                    <code className="text-slate-200 font-mono text-lg block mb-2">
                      {activity.command}
                    </code>
                    <p className="text-slate-400 text-sm">
                      Status: <span className={activity.status === CommandStatus.BLOCKED ? 'text-rose-400' : 'text-emerald-400'}>{activity.status}</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-lg transition-all">
                    View Details
                  </button>
                  <button className="px-4 py-2 bg-rose-500 hover:bg-rose-400 text-slate-950 text-sm font-bold rounded-lg transition-all">
                    Investigate
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-slate-900/20 border border-dashed border-slate-800 rounded-3xl p-20 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">System Secure</h3>
            <p className="text-slate-500 max-w-xs">No high-risk commands have been detected in the current session logs.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alerts;
