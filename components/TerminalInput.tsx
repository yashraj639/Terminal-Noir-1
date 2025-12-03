import React, { useState, useRef, useEffect } from 'react';
import { queryGemini } from '../services/geminiService';
import { LogEntry } from '../types';

interface TerminalInputProps {
  onLog: (log: LogEntry) => void;
}

const TerminalInput: React.FC<TerminalInputProps> = ({ onLog }) => {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input on mount and keep focus
  useEffect(() => {
    const focusInput = () => inputRef.current?.focus();
    focusInput();
    window.addEventListener('click', focusInput);
    return () => window.removeEventListener('click', focusInput);
  }, []);

  const handleCommand = async (cmd: string) => {
    const command = cmd.trim().toLowerCase();
    
    // Add user command to log
    onLog({
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString(),
      message: `> ${cmd}`,
      type: 'info'
    });

    if (!command) return;

    if (command === 'clear') {
       // Ideally we'd clear parent state, but for now we just show a message
       onLog({ id: Date.now().toString() + 'clr', timestamp: new Date().toLocaleTimeString(), message: 'SCREEN_BUFFER_CLEARED (Simulated)', type: 'success' });
       return;
    }

    if (command === 'help') {
      const helpText = `
AVAILABLE COMMANDS:
- ls        : List directories
- open [id] : Open file
- whoami    : User info
- contact   : Display comms channels
- clear     : Clear terminal
- [query]   : Ask AI assistant
      `;
      onLog({ id: Date.now().toString() + 'help', timestamp: new Date().toLocaleTimeString(), message: helpText, type: 'success' });
      return;
    }

    if (command === 'contact') {
        onLog({ id: Date.now().toString() + 'contact', timestamp: new Date().toLocaleTimeString(), message: 'EMAIL: dev@terminal-noir.io | GITHUB: @noir-dev', type: 'success' });
        return;
    }

    // AI Fallback
    setIsProcessing(true);
    try {
      const response = await queryGemini(cmd);
      onLog({
        id: Date.now().toString() + 'ai',
        timestamp: new Date().toLocaleTimeString(),
        message: response,
        type: 'ai'
      });
    } catch (e) {
      onLog({
        id: Date.now().toString() + 'err',
        timestamp: new Date().toLocaleTimeString(),
        message: 'COMMUNICATION_ERROR',
        type: 'error'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div className="w-full bg-[#050505] border-t border-[#00FF41] p-2 flex items-center gap-2 text-sm md:text-base">
      <span className="text-[#00FF41] font-bold whitespace-nowrap">visitor@terminal:~$</span>
      <div className="relative flex-1">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isProcessing}
          className="w-full bg-transparent border-none outline-none text-white font-mono caret-transparent"
          autoComplete="off"
        />
        {/* Custom cursor that follows input */}
        {!isProcessing && (
           <span className="absolute pointer-events-none text-transparent bg-[#00FF41] w-2.5 h-5 animate-pulse" 
                 style={{ left: `${input.length}ch`, top: '2px' }}>
              _
           </span>
        )}
      </div>
    </div>
  );
};

export default TerminalInput;
