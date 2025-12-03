import React, { useEffect, useState } from 'react';
import { BOOT_SEQUENCE_TEXT } from '../constants';

interface BootSequenceProps {
  onComplete: () => void;
}

const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex >= BOOT_SEQUENCE_TEXT.length) {
      const timeout = setTimeout(onComplete, 800);
      return () => clearTimeout(timeout);
    }

    const delay = Math.random() * 300 + 100; // Random typing delay
    const timeout = setTimeout(() => {
      setLines(prev => [...prev, BOOT_SEQUENCE_TEXT[currentIndex]]);
      setCurrentIndex(prev => prev + 1);
    }, delay);

    return () => clearTimeout(timeout);
  }, [currentIndex, onComplete]);

  return (
    <div className="flex flex-col items-start justify-center min-h-screen p-8 text-xl md:text-2xl">
      {lines.map((line, i) => (
        <div key={i} className="mb-2">
          <span className="text-[#00FF41] mr-2">{'>'}</span>
          <span className="text-white font-bold tracking-wider">{line}</span>
        </div>
      ))}
      <div className="mt-2">
        <span className="terminal-cursor"></span>
      </div>
    </div>
  );
};

export default BootSequence;
