import React from 'react';
import { X, Terminal } from 'lucide-react';
import { ProjectFile } from '../types';

interface VimModalProps {
  file: ProjectFile | null;
  onClose: () => void;
}

const VimModal: React.FC<VimModalProps> = ({ file, onClose }) => {
  if (!file) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div 
        className="w-full max-w-4xl bg-[#050505] border border-[#00FF41] shadow-[0_0_20px_rgba(0,255,65,0.2)] flex flex-col h-[80vh] font-mono relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#00FF41] text-black px-4 py-1 flex justify-between items-center font-bold text-sm select-none">
          <div className="flex items-center gap-2">
            <Terminal size={14} />
            <span>VIM - {file.name}</span>
          </div>
          <button onClick={onClose} className="hover:bg-black hover:text-[#00FF41] p-1">
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 text-[#cccccc] relative">
          <div className="grid grid-cols-[3rem_1fr] gap-4">
            {/* Line Numbers */}
            <div className="text-right text-[#00FF41]/40 select-none font-mono text-sm leading-6">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
              <div>~</div>
              <div>~</div>
            </div>

            {/* Code/Description */}
            <div className="font-mono text-sm leading-6 whitespace-pre-wrap">
              <div className="mb-6 border-b border-[#00FF41]/20 pb-4">
                <h1 className="text-xl text-[#00FF41] font-bold mb-2">PROJECT: {file.name.toUpperCase()}</h1>
                <p className="text-white/80 mb-2">{file.description}</p>
                <div className="flex gap-2 mt-2">
                    {file.technologies.map(tech => (
                        <span key={tech} className="bg-[#003B00] text-[#00FF41] px-2 py-0.5 text-xs border border-[#00FF41]/50">
                            {tech}
                        </span>
                    ))}
                    <span className={`px-2 py-0.5 text-xs border ${file.status === 'DEPLOYED' ? 'border-blue-500 text-blue-500' : 'border-red-500 text-red-500'}`}>
                        {file.status}
                    </span>
                </div>
              </div>
              
              <div className="text-[#a5d6ff]">
                  {file.content}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Status Line */}
        <div className="border-t border-[#00FF41]/30 bg-[#001100] text-[#00FF41] px-2 py-1 text-xs flex justify-between">
          <span>NORMAL</span>
          <span>{file.name} [RO]</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
};

export default VimModal;
