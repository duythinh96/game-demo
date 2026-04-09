import React, { useState } from 'react';
import { useGameStore, Plot } from '../store/gameStore';
import { CROPS } from '../constants/crops';
import { ShopModal } from './ShopModal';
import { Shovel } from 'lucide-react';

const formatCountdown = (ms: number) => {
  if (ms <= 0) return '00:00';
  const seconds = Math.ceil(ms / 1000);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

export const PlotItem: React.FC<{ plot: Plot }> = ({ plot }) => {
  const [isShopOpen, setIsShopOpen] = useState(false);
  const { harvestCrop } = useGameStore();

  const handlePlotClick = () => {
    if (!plot.cropId) {
      setIsShopOpen(true);
    }
  };

  const handleHarvest = (e: React.MouseEvent) => {
    e.stopPropagation();
    harvestCrop(plot.id);
  };

  // Tính toán thời gian còn lại
  let timeLeft = 0;
  let progress = 0;
  if (plot.cropId && plot.plantedAt && !plot.readyToHarvest) {
    const cropDef = CROPS[plot.cropId];
    const now = Date.now();
    const elapsed = now - plot.plantedAt;
    const totalGrowMs = cropDef.timeToGrow * 1000;
    timeLeft = Math.max(0, totalGrowMs - elapsed);
    progress = Math.min(100, (elapsed / totalGrowMs) * 100);
  }

  const isEmpty = !plot.cropId;
  const isGrowing = plot.cropId && !plot.readyToHarvest;
  const isReady = plot.readyToHarvest;

  return (
    <>
      <div 
        onClick={handlePlotClick}
        className={`relative w-full aspect-square rounded-2xl border-4 overflow-hidden transition-all duration-300 shadow-md flex flex-col items-center justify-center cursor-pointer group ${
          isEmpty 
            ? 'bg-amber-800/80 border-amber-900/50 hover:bg-amber-700/80' 
            : isReady 
              ? 'bg-emerald-100 border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/30'
              : 'bg-amber-900/60 border-amber-800'
        }`}
      >
        {/* Nền đất (Texture) */}
        {isEmpty && (
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] mix-blend-multiply" />
        )}

        {/* Trạng thái trống */}
        {isEmpty && (
          <div className="flex flex-col items-center opacity-0 group-hover:opacity-100 transition-opacity text-amber-200">
            <Shovel className="w-8 h-8 mb-2" />
            <span className="font-bold text-sm bg-amber-900/80 px-3 py-1 rounded-full">Trồng cây</span>
          </div>
        )}

        {/* Trạng thái đang trồng */}
        {isGrowing && plot.cropId && (
          <div className="flex flex-col items-center w-full h-full p-4 justify-between z-10">
            <span className="text-5xl opacity-80 animate-pulse">{CROPS[plot.cropId].icon}</span>
            <div className="w-full">
              <div className="bg-amber-950/80 text-amber-100 text-xs font-mono py-1 px-2 rounded-lg text-center mb-2 font-bold backdrop-blur-sm">
                {formatCountdown(timeLeft)}
              </div>
              <div className="w-full h-3 bg-amber-950/50 rounded-full overflow-hidden border border-amber-900/30 shadow-inner">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-1000 ease-linear rounded-full relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 w-full h-full" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Trạng thái thu hoạch */}
        {isReady && plot.cropId && (
          <div className="flex flex-col items-center justify-center w-full h-full z-10 animate-bounce-slow">
            <span className="text-6xl drop-shadow-xl filter pb-2 transform scale-110">{CROPS[plot.cropId].icon}</span>
            <button
              onClick={handleHarvest}
              className="absolute bottom-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-yellow-950 font-black px-6 py-2 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-transform border-2 border-yellow-200 flex items-center gap-1"
            >
              <span>THU HOẠCH</span>
            </button>
          </div>
        )}
      </div>

      <ShopModal 
        isOpen={isShopOpen} 
        onClose={() => setIsShopOpen(false)} 
        targetPlotId={plot.id} 
      />
    </>
  );
};
