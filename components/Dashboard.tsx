
import React from 'react';
import { Activity, CommandStatus, RiskLevel, ViewType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  activities: Activity[];
  stats: {
    executed: number;
    risky: number;
    failed: number;
  };
  setView: (view: ViewType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ activities, stats, setView }) => {
  const chartData = [
    { name: 'Executed', value: stats.executed, color: '#10b981' },
    { name: 'Risky', value: stats.risky, color: '#f59e0b' },
    { name: 'Failed/Blocked', value: stats.failed, color: '#f43f5e' },
  ];

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case RiskLevel.LOW: return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case RiskLevel.MEDIUM: return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case RiskLevel.HIGH: return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case RiskLevel.CRITICAL: return 'text-white bg-rose-600 border-rose-700';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getStatusIcon = (status: CommandStatus) => {
    switch (status) {
      case CommandStatus.SUCCESS:
        return (
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          </div>
        );
      case CommandStatus.BLOCKED:
        return (
          <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.366zM7.5 14.036L15.035 6.5A6 6 0 017.5 14.036zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" /></svg>
          </div>
        );
      case CommandStatus.FAILED:
        return (
          <div className="w-8 h-8 rounded-full bg-slate-500/20 flex items-center justify-center text-slate-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome & Overview */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Welcome back, Admin! 👋</h2>
          <p className="text-slate-400 max-w-2xl">
            You are currently connected to the primary node cluster. 
            All AI suggestions are optimized for Ubuntu 22.04 LTS environments.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
             New Session
          </button>
          <button className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all flex items-center gap-2">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
             Export Logs
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Executed Commands', value: stats.executed, color: 'emerald', sub: 'Last 24 hours' },
          { label: 'Risky Commands', value: stats.risky, color: 'amber', sub: 'Review required' },
          { label: 'Failed Commands', value: stats.failed, color: 'rose', sub: 'Check error logs' },
        ].map((stat, i) => (
          <div key={i} className={`p-6 bg-slate-900/40 border border-slate-800 rounded-2xl relative overflow-hidden group hover:border-${stat.color}-500/30 transition-all`}>
            <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-${stat.color}-500`}>
              <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{stat.label}</p>
            <p className={`text-4xl font-bold text-${stat.color}-400 mb-1`}>{stat.value}</p>
            <p className="text-slate-500 text-xs">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Activity Summary Chart */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-3xl p-8">
          <h3 className="text-white font-bold text-lg mb-6">Distribution</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            {chartData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-slate-400 text-sm">{item.name}</span>
                </div>
                <span className="text-slate-200 font-mono text-sm">{Math.round((item.value / (stats.executed + stats.risky + stats.failed)) * 100) || 0}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-white font-bold text-lg">Recent Activity</h3>
            <button 
              onClick={() => setView('history')}
              className="text-emerald-400 text-sm font-semibold hover:underline transition-all"
            >
              View All History
            </button>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full">
              <thead className="bg-slate-800/50">
                <tr>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Command</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Risk</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {activities.slice(0, 5).map((activity) => (
                  <tr key={activity.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="px-8 py-5">
                      {getStatusIcon(activity.status)}
                    </td>
                    <td className="px-8 py-5">
                      <code className="text-slate-200 font-mono text-sm bg-slate-950/50 px-2 py-1 rounded border border-slate-800">
                        {activity.command}
                      </code>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getRiskColor(activity.risk)}`}>
                        {activity.risk}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-slate-500 text-sm font-medium">
                      {activity.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
