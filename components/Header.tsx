
import React, { useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

interface HeaderProps {
  stats: {
    executed: number;
    risky: number;
    failed: number;
  };
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ stats, onSearch }) => {
  const [displayName, setDisplayName] = useState('Admin');
  const [role, setRole] = useState('Root Access');

  useEffect(() => {
    const fetchProfile = async () => {
      if (auth.currentUser) {
        const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setDisplayName(data.displayName || auth.currentUser.displayName || 'Admin');
          setRole(data.role === 'admin' ? 'Root Access' : 'Standard User');
        }
      }
    };
    fetchProfile();
  }, []);

  return (
    <header className="h-20 border-b border-slate-800 bg-slate-900/30 backdrop-blur-md flex items-center justify-between px-8 z-10">
      <div className="flex items-center gap-8">
        <div className="flex flex-col">
          <h1 className="text-slate-200 font-semibold text-lg">Control Center</h1>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-slate-400 text-xs font-medium">System Online • Connected to SSH</span>
          </div>
        </div>

        <div className="hidden lg:flex relative group">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text"
            placeholder="Global search (e.g., 'rm', 'Success', 'High')..."
            onChange={(e) => onSearch(e.target.value)}
            className="bg-slate-950/50 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 w-80 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center gap-4 border-r border-slate-800 pr-6 mr-6">
          <div className="text-right">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Session Time</p>
            <p className="text-slate-300 font-mono text-sm">02:45:12</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Total Ops</p>
            <p className="text-slate-300 font-mono text-sm">{stats.executed + stats.risky + stats.failed}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-slate-100 relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900"></span>
          </button>
          
          <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-200">{displayName}</p>
              <p className={`text-[10px] uppercase font-bold tracking-tight ${role === 'Root Access' ? 'text-emerald-400' : 'text-slate-400'}`}>{role}</p>
            </div>
            <img 
              src={`https://picsum.photos/seed/${auth.currentUser?.uid || 'admin'}/100`} 
              className="w-10 h-10 rounded-xl border border-slate-700 shadow-xl" 
              alt="avatar" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
