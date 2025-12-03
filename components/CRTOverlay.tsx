import React from 'react';

const CRTOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden h-full w-full">
      {/* Scanline Effect */}
      <div className="scanline absolute inset-0"></div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.4)_100%)]"></div>
      
      {/* Screen Curvature illusion (subtle border shadow) */}
      <div className="absolute inset-0 shadow-[inset_0_0_4rem_rgba(0,0,0,0.7)]"></div>
    </div>
  );
};

export default CRTOverlay;
