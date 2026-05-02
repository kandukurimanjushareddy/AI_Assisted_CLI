
import React, { useState } from 'react';
import { Activity, CommandStatus, RiskLevel } from '../types';

interface HistoryProps {
  activities: Activity[];
}

const History: React.FC<HistoryProps> = ({ activities }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<CommandStatus | 'All'>('All');
  const [filterRisk, setFilterRisk] = useState<RiskLevel | 'All'>('All');

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.command.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || activity.status === filterStatus;
    const matchesRisk = filterRisk === 'All' || activity.risk === filterRisk;
    return matchesSearch && matchesStatus && matchesRisk;
  });

  const isGlobalSearch = !searchTerm && activities.length > 0; // If no local search but activities are passed, it might be global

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
      case CommandStatus.PENDING:
        return (
          <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
            <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">
            {isGlobalSearch ? 'Global Search Results' : 'Command History'}
          </h2>
          <p className="text-slate-400">
            {isGlobalSearch ? 'Showing results for your global search query.' : 'Review and audit all past command executions across the cluster.'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl px-4 py-2 flex items-center gap-2 text-slate-400 text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            {activities.length} Total Commands
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-900/40 border border-slate-800 p-4 rounded-2xl">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search commands..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as any)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-colors"
        >
          <option value="All">All Statuses</option>
          {Object.values(CommandStatus).map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>

        <select
          value={filterRisk}
          onChange={(e) => setFilterRisk(e.target.value as any)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-colors"
        >
          <option value="All">All Risk Levels</option>
          {Object.values(RiskLevel).map(risk => (
            <option key={risk} value={risk}>{risk}</option>
          ))}
        </select>

        <button 
          onClick={() => { setSearchTerm(''); setFilterStatus('All'); setFilterRisk('All'); }}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl px-4 py-2 text-sm font-medium transition-colors"
        >
          Reset Filters
        </button>
      </div>

      {/* Table */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800/50">
              <tr>
                <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Command</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Risk Level</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Execution Time</th>
                <th className="px-8 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredActivities.length > 0 ? (
                filteredActivities.map((activity) => (
                  <tr key={activity.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(activity.status)}
                        <span className="text-sm font-medium text-slate-300">{activity.status}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <code className="text-emerald-400 font-mono text-sm bg-slate-950/50 px-3 py-1.5 rounded-lg border border-slate-800 group-hover:border-emerald-500/30 transition-colors">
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
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 text-slate-500 hover:text-emerald-400 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-500">
                      <svg className="w-12 h-12 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <p className="text-lg font-medium">No commands found matching your filters</p>
                      <button 
                        onClick={() => { setSearchTerm(''); setFilterStatus('All'); setFilterRisk('All'); }}
                        className="text-emerald-400 hover:underline text-sm"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default History;
