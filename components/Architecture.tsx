
import React from 'react';

const Architecture: React.FC = () => {
  return (
    <div className="h-full space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">System Architecture</h2>
        <p className="text-slate-400">Understanding the Hybrid AI-Assisted CLI Model.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-10 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-md aspect-square flex flex-col items-center gap-6">
            {/* UI LAYER */}
            <div className="w-full p-6 bg-emerald-500/20 border-2 border-emerald-500/50 rounded-2xl flex items-center justify-center text-emerald-400 font-bold shadow-xl shadow-emerald-500/10">
              Frontend UI (React/Web)
            </div>
            
            <div className="w-0.5 h-8 bg-slate-800"></div>

            {/* MIDDLEWARE LAYER */}
            <div className="w-full p-6 bg-blue-500/20 border-2 border-blue-500/50 rounded-2xl flex items-center justify-center text-blue-400 font-bold shadow-xl shadow-blue-500/10">
              API Middleware (Node/Python)
            </div>

            <div className="flex gap-4 items-center w-full">
              <div className="flex-1 h-0.5 bg-slate-800"></div>
              <div className="flex-none p-4 bg-purple-500/20 border-2 border-purple-500/50 rounded-full text-purple-400 font-bold">AI MODEL</div>
              <div className="flex-1 h-0.5 bg-slate-800"></div>
            </div>

            <div className="w-0.5 h-8 bg-slate-800"></div>

            {/* OS LAYER */}
            <div className="w-full p-6 bg-slate-800/80 border-2 border-slate-700 rounded-2xl flex items-center justify-center text-slate-400 font-bold shadow-xl">
              OS Native Shell (Bash/Zsh)
            </div>

            <div className="absolute -right-8 top-1/2 -translate-y-1/2 text-slate-600 text-[10px] rotate-90 uppercase tracking-[0.2em]">Data Pipeline</div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl">
            <h3 className="text-white font-bold text-xl mb-4">How it Works</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold flex-shrink-0 border border-emerald-500/20">1</div>
                <div>
                  <p className="text-slate-200 font-semibold">User Intent Collection</p>
                  <p className="text-slate-400 text-sm">User inputs natural language via the web-based dashboard interface.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold flex-shrink-0 border border-blue-500/20">2</div>
                <div>
                  <p className="text-slate-200 font-semibold">AI Transformation & Risk Analysis</p>
                  <p className="text-slate-400 text-sm">Gemini AI parses the intent, converts it to shell syntax, and evaluates security risks.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold flex-shrink-0 border border-amber-500/20">3</div>
                <div>
                  <p className="text-slate-200 font-semibold">Secure Shell Execution</p>
                  <p className="text-slate-400 text-sm">The backend executes validated commands in the native terminal environment.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold flex-shrink-0 border border-purple-500/20">4</div>
                <div>
                  <p className="text-slate-200 font-semibold">Real-time Dashboard Update</p>
                  <p className="text-slate-400 text-sm">Output is streamed back to the UI, updating activity logs and system metrics instantly.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-3xl">
            <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Academic Justification
            </h4>
            <p className="text-slate-400 text-sm italic leading-relaxed">
              "We designed a web-based dashboard interface for better visualization and user tracking, while the core execution still happens in the native terminal environment. The UI enhances usability without replacing the command-line system, ensuring a hybrid balance between flexibility and monitoring."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Architecture;
