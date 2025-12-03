import React, { useState, useRef, useEffect } from 'react';
import BootSequence from './components/BootSequence';
import CommandCenter from './components/CommandCenter';
import ProjectDirectory from './components/ProjectDirectory';
import TerminalInput from './components/TerminalInput';
import VimModal from './components/VimModal';
import CRTOverlay from './components/CRTOverlay';
import { MOCK_FILE_SYSTEM } from './constants';
import { ProjectFile, LogEntry, SystemState } from './types';

const App: React.FC = () => {
  const [systemState, setSystemState] = useState<SystemState>(SystemState.BOOTING);
  const [selectedFile, setSelectedFile] = useState<ProjectFile | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: '1', timestamp: new Date().toLocaleTimeString(), message: 'SYSTEM INITIALIZED', type: 'success' }
  ]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const handleBootComplete = () => {
    setSystemState(SystemState.RUNNING);
  };

  const handleLog = (log: LogEntry) => {
    setLogs(prev => [...prev, log]);
  };

  // Scroll logs to bottom
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Audio effect (simple tone) - only works after interaction
  const playClick = () => {
    // In a real implementation, we would init AudioContext here
    // For now, visual feedback is the priority.
  };

  return (
    <div 
        className="min-h-screen w-full bg-[#050505] text-[#00FF41] font-mono relative selection:bg-[#00FF41] selection:text-black"
        onClick={playClick}
    >
      <CRTOverlay />

      {systemState === SystemState.BOOTING && (
        <BootSequence onComplete={handleBootComplete} />
      )}

      {systemState === SystemState.RUNNING && (
        <div className="flex flex-col h-screen max-h-screen overflow-hidden relative z-10">
          
          {/* Top Bar */}
          <header className="border-b border-[#00FF41]/30 p-2 flex justify-between items-center text-xs md:text-sm bg-black/80 backdrop-blur">
            <div className="flex gap-4">
              <span className="font-bold">TERMINAL NOIR v2.0.4</span>
              <span className="text-[#666]">ENCRYPTED // PORT: 443</span>
            </div>
            <div className="flex gap-2 items-center">
              <div className="w-2 h-2 rounded-full bg-[#00FF41] animate-pulse"></div>
              <span>ONLINE</span>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-hidden flex flex-col md:flex-row">
            
            {/* Left Col: Projects */}
            <aside className="w-full md:w-1/4 min-w-[250px] border-r border-[#00FF41]/30 hidden md:block">
              <ProjectDirectory root={MOCK_FILE_SYSTEM} onFileSelect={setSelectedFile} />
            </aside>

            {/* Middle Col: Dashboard & Output */}
            <section className="flex-1 flex flex-col min-w-0 p-4 overflow-y-auto">
              {/* Dashboard Bento Grid */}
              <CommandCenter />

              {/* Terminal Log Output */}
              <div className="flex-1 border border-[#333] bg-black/40 p-4 font-mono text-sm overflow-y-auto min-h-[200px]">
                 <div className="text-[#666] mb-2">
                     TAIL -F /VAR/LOG/SYS.LOG
                 </div>
                 <div className="flex flex-col gap-1">
                    {logs.map(log => (
                      <div key={log.id} className="break-words">
                        <span className="text-[#666] mr-2">[{log.timestamp}]</span>
                        <span className={
                          log.type === 'error' ? 'text-red-500' : 
                          log.type === 'ai' ? 'text-[#FFB000]' : 
                          log.type === 'success' ? 'text-[#00FF41]' : 
                          'text-white'
                        }>
                          {log.message}
                        </span>
                      </div>
                    ))}
                    <div ref={logsEndRef} />
                 </div>
              </div>
            </section>
          </main>

          {/* Footer CLI */}
          <footer className="shrink-0 z-20 bg-black">
             <TerminalInput onLog={handleLog} />
          </footer>

          {/* Modals */}
          <VimModal file={selectedFile} onClose={() => setSelectedFile(null)} />

        </div>
      )}
    </div>
  );
};

export default App;
