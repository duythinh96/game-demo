import React from 'react';
import { useGameStore } from '../store/gameStore';
import { PlotItem } from './PlotItem';

export const Farm: React.FC = () => {
  const { plots } = useGameStore();

  return (
    <div className="w-full max-w-4xl mx-auto bg-amber-700/40 p-6 sm:p-8 rounded-[2.5rem] shadow-2xl border-8 border-amber-800/80 relative overflow-hidden backdrop-blur-md">
      {/* Texture nền trang trại */}
      <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] mix-blend-overlay" />
      
      {/* Lưới các ô đất */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
        {plots.map((plot) => (
          <PlotItem key={plot.id} plot={plot} />
        ))}
      </div>
    </div>
  );
};
