
import React, { useState, useRef, useEffect } from 'react';
import { getCommandSuggestion } from '../services/geminiService';
import { Activity, CommandAIResponse, CommandStatus, RiskLevel } from '../types';
import { auth, db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const Terminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [suggestion, setSuggestion] = useState<CommandAIResponse | null>(null);
  const [logs, setLogs] = useState<{ type: 'input' | 'output' | 'ai'; content: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handlePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isAnalyzing) return;

    const userPrompt = input;
    setInput('');
    setLogs(prev => [...prev, { type: 'input', content: `> ${userPrompt}` }]);
    
    setIsAnalyzing(true);
    const result = await getCommandSuggestion(userPrompt);
    setIsAnalyzing(false);
    
    setSuggestion(result);
  };

  const executeCommand = async (cmdObj: CommandAIResponse) => {
    setLogs(prev => [
      ...prev, 
      { type: 'ai', content: `Executing generated command: ${cmdObj.command}` }
    ]);

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: cmdObj.command })
      });

      const data = await response.json();

      if (response.ok) {
        setLogs(prev => [
          ...prev, 
          { type: 'output', content: `[OmniCLI-SH]: Success.\nstdout: ${data.stdout || 'None'}\nstderr: ${data.stderr || 'None'}` }
        ]);

        if (auth.currentUser) {
          await addDoc(collection(db, 'activities'), {
            uid: auth.currentUser.uid,
            command: cmdObj.command,
            status: CommandStatus.SUCCESS,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            risk: cmdObj.riskLevel,
            createdAt: new Date().toISOString()
          });
        }
      } else {
        setLogs(prev => [
          ...prev, 
          { type: 'output', content: `[OmniCLI-SH]: Failed.\nError: ${data.error}\nstderr: ${data.stderr || 'None'}` }
        ]);

        if (auth.currentUser) {
          await addDoc(collection(db, 'activities'), {
            uid: auth.currentUser.uid,
            command: cmdObj.command,
            status: CommandStatus.FAILED,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            risk: cmdObj.riskLevel,
            createdAt: new Date().toISOString()
          });
        }
      }
    } catch (error) {
      setLogs(prev => [
        ...prev, 
        { type: 'output', content: `[OmniCLI-SH]: Network Error.\n${error instanceof Error ? error.message : 'Unknown error'}` }
      ]);
    }

    setSuggestion(null);
  };

  const cancelCommand = async () => {
    setLogs(prev => [...prev, { type: 'ai', content: `Command operation cancelled by user.` }]);
    
    if (auth.currentUser) {
      await addDoc(collection(db, 'activities'), {
        uid: auth.currentUser.uid,
        command: suggestion?.command || 'unknown',
        status: CommandStatus.BLOCKED,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        risk: suggestion?.riskLevel || RiskLevel.LOW,
        createdAt: new Date().toISOString()
      });
    }
    
    setSuggestion(null);
  };

  return (
    <div className="h-full flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Smart Terminal</h2>
          <p className="text-slate-400">Describe what you want to do in natural language.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl">
           <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
           <span className="text-xs font-mono text-slate-300">gemini-3-flash-preview: READY</span>
        </div>
      </div>

      <div className="flex-1 bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden flex flex-col shadow-2xl relative">
        {/* Terminal Header */}
        <div className="bg-slate-900 px-6 py-3 border-b border-slate-800 flex items-center gap-4">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
          </div>
          <span className="text-slate-500 text-xs font-mono tracking-widest">ADMIN@OMNICLI-WS01: ~</span>
        </div>

        {/* Console Content */}
        <div 
          ref={scrollRef}
          className="flex-1 p-6 font-mono text-sm overflow-y-auto space-y-4 scroll-smooth"
        >
          {logs.length === 0 && (
            <div className="text-slate-600 flex flex-col items-center justify-center h-full gap-4">
              <svg className="w-12 h-12 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p>Type a prompt below to start interacting with the system.</p>
              <div className="flex gap-2 text-[10px]">
                <span className="px-2 py-1 bg-slate-900 rounded">"show all logs from yesterday"</span>
                <span className="px-2 py-1 bg-slate-900 rounded">"find files larger than 100MB"</span>
              </div>
            </div>
          )}
          {logs.map((log, i) => (
            <div key={i} className={`${
              log.type === 'input' ? 'text-emerald-400 font-bold' : 
              log.type === 'ai' ? 'text-amber-400 border-l-2 border-amber-500/30 pl-4 py-1 italic' : 
              'text-slate-300'
            } whitespace-pre-wrap`}>
              {log.content}
            </div>
          ))}
          {isAnalyzing && (
            <div className="flex items-center gap-2 text-amber-400 italic">
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-amber-400 rounded-full animate-bounce"></div>
                <div className="w-1 h-1 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1 h-1 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              </div>
              AI is analyzing risk and generating shell syntax...
            </div>
          )}
        </div>

        {/* AI Suggestion Panel */}
        {suggestion && (
          <div className="p-6 border-t border-slate-800 bg-slate-900/80 backdrop-blur-xl animate-in slide-in-from-bottom-2">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-2xl ${
                suggestion.riskLevel === RiskLevel.HIGH ? 'bg-rose-500/20 text-rose-500' :
                suggestion.riskLevel === RiskLevel.MEDIUM ? 'bg-amber-500/20 text-amber-500' :
                'bg-emerald-500/20 text-emerald-500'
              }`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-slate-100 font-bold">AI Suggestion</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter border ${
                    suggestion.riskLevel === RiskLevel.HIGH ? 'border-rose-500 text-rose-500 bg-rose-500/10' :
                    suggestion.riskLevel === RiskLevel.MEDIUM ? 'border-amber-500 text-amber-500 bg-amber-500/10' :
                    'border-emerald-500 text-emerald-500 bg-emerald-500/10'
                  }`}>
                    {suggestion.riskLevel} Risk
                  </span>
                </div>
                <code className="block bg-black/50 p-4 rounded-xl border border-slate-800 text-emerald-400 font-mono text-sm mb-3">
                  {suggestion.command}
                </code>
                <p className="text-slate-400 text-sm mb-4">
                  <span className="text-slate-300 font-semibold">Explanation:</span> {suggestion.explanation}
                  <br />
                  <span className="text-slate-300 font-semibold mt-1 inline-block">Impact:</span> {suggestion.potentialImpact}
                </p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => executeCommand(suggestion)}
                    className="px-6 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg transition-all"
                  >
                    Execute Command
                  </button>
                  <button 
                    onClick={cancelCommand}
                    className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all"
                  >
                    Discard
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <form onSubmit={handlePrompt} className="relative flex items-center">
            <span className="absolute left-4 text-emerald-500 font-mono font-bold">$</span>
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What would you like to do? (e.g., 'find large files')"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-10 pr-24 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 text-slate-200 font-mono text-sm transition-all"
            />
            <button 
              type="submit"
              disabled={isAnalyzing || !input.trim()}
              className="absolute right-2 px-4 py-2 bg-slate-800 hover:bg-emerald-600 disabled:opacity-50 disabled:hover:bg-slate-800 text-white font-bold rounded-lg text-xs uppercase tracking-widest transition-all"
            >
              Analyze
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
