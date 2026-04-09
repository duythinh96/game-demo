import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { Coins, Clock, Store } from 'lucide-react';
import { ShopModal } from './ShopModal';

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

export const Dashboard: React.FC = () => {
  const { gold, playTime } = useGameStore();
  const [isShopOpen, setIsShopOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-4xl p-4 mx-auto mb-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-white/20 gap-4">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2 bg-yellow-100/80 text-yellow-800 px-4 py-2 rounded-xl font-bold shadow-inner">
            <Coins className="w-5 h-5 text-yellow-600" />
            <span className="text-xl">{gold} Vàng</span>
          </div>
          <div className="flex items-center gap-2 bg-blue-100/80 text-blue-800 px-4 py-2 rounded-xl font-bold shadow-inner">
            <Clock className="w-5 h-5 text-blue-600" />
            <span className="text-xl">{formatTime(playTime)}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-black text-green-800 hidden md:block mr-4">Nông Trại Vui Vẻ 🚜</h1>
          
          <button 
            onClick={() => setIsShopOpen(true)}
            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-md transition-colors"
          >
            <Store className="w-5 h-5" />
            Cửa Hàng
          </button>
        </div>
      </div>

      {/* Truyền targetPlotId = null có nghĩa là mua và tự động tìm ô trống */}
      <ShopModal 
        isOpen={isShopOpen} 
        onClose={() => setIsShopOpen(false)} 
        targetPlotId={null} 
      />
    </>
  );
};
