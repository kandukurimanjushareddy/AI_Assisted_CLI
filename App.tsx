
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Terminal from './components/Terminal';
import Architecture from './components/Architecture';
import History from './components/History';
import Alerts from './components/Alerts';
import Auth from './components/Auth';
import { ViewType, Activity, CommandStatus, RiskLevel } from './types';
import { auth, db } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [activities, setActivities] = useState<Activity[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({
    executed: 0,
    risky: 0,
    failed: 0
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'activities'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const activityList: Activity[] = [];
      snapshot.forEach((doc) => {
        activityList.push({ id: doc.id, ...doc.data() } as Activity);
      });
      setActivities(activityList);
    }, (error) => {
      console.error("Firestore Error: ", error);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    const executed = activities.filter(a => a.status === CommandStatus.SUCCESS).length;
    const risky = activities.filter(a => a.risk === RiskLevel.HIGH || a.risk === RiskLevel.CRITICAL).length;
    const failed = activities.filter(a => a.status === CommandStatus.FAILED || a.status === CommandStatus.BLOCKED).length;
    setStats({ executed, risky, failed });
  }, [activities]);

  const filteredActivities = activities.filter(a => 
    a.command.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.risk.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  const renderView = () => {
    if (searchQuery.trim()) {
      return <History activities={filteredActivities} />;
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard activities={filteredActivities} stats={stats} setView={setCurrentView} />;
      case 'terminal':
        return <Terminal />;
      case 'history':
        return <History activities={filteredActivities} />;
      case 'alerts':
        return <Alerts activities={activities} />;
      case 'architecture':
        return <Architecture />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-slate-500 italic">
            View "{currentView}" is currently under construction.
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-950">
      <Sidebar activeView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <Header stats={stats} onSearch={setSearchQuery} />
        
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
