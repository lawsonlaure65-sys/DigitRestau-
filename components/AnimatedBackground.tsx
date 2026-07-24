
import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-slate-950">
      {/* Orb 1 - Blue/Cyan Top Left */}
      <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
      
      {/* Orb 2 - Purple/Blue Top Right */}
      <div className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
      
      {/* Orb 3 - Amber/Orange Bottom Left (Subtle Warmth) */}
      <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-amber-600/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
      
      {/* Orb 4 - Cyan Bottom Right */}
      <div className="absolute -bottom-40 -right-20 w-80 h-80 bg-cyan-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>

      {/* Texture Overlay for "Premium" feel */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]"></div>
    </div>
  );
};

export default AnimatedBackground;
