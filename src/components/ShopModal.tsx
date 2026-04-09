import React from 'react';
import { useGameStore } from '../store/gameStore';
import { CROPS, CropType } from '../constants/crops';
import { X, Clock, Coins, Sprout } from 'lucide-react';

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetPlotId: number | null; // Nếu null, sẽ tự động tìm ô trống
}

export const ShopModal: React.FC<ShopModalProps> = ({ isOpen, onClose, targetPlotId }) => {
  const { gold, plots, plantCrop } = useGameStore();

  if (!isOpen) return null;

  // Lấy ô trống đầu tiên nếu không có target cụ thể
  const firstEmptyPlot = plots.find((p) => p.cropId === null);
  const noEmptyPlots = !firstEmptyPlot && targetPlotId === null;

  const handleBuy = (cropId: CropType) => {
    let targetId = targetPlotId;
    if (targetId === null) {
      if (firstEmptyPlot) {
        targetId = firstEmptyPlot.id;
      } else {
        alert('Đã hết ô trống để trồng cây!');
        return;
      }
    }

    const success = plantCrop(targetId, cropId);
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-amber-800 text-amber-50">
          <div className="flex items-center gap-3">
            <Sprout className="w-8 h-8" />
            <h2 className="text-2xl font-black">Cửa Hàng Hạt Giống</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-amber-900/50 hover:bg-amber-700 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cửa hàng Vàng hiện có */}
        <div className="bg-amber-100 py-3 px-6 flex flex-col sm:flex-row items-center justify-between border-b border-amber-200 gap-2">
          <span className="text-amber-800 font-bold">
            {targetPlotId !== null ? 'Đang mua cho ô được chọn' : 'Tự động trồng vào ô trống'}
          </span>
          <div className="flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm">
            <Coins className="w-5 h-5 text-yellow-500" />
            <span className="font-bold text-lg text-amber-900">{gold} Vàng</span>
          </div>
        </div>

        {/* Danh sách cây */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {(Object.keys(CROPS) as CropType[]).map((cropId) => {
            const crop = CROPS[cropId];
            const canAfford = gold >= crop.cost;
            const canBuy = canAfford && !noEmptyPlots;

            return (
              <div 
                key={cropId}
                className={`relative flex flex-col bg-white rounded-2xl p-5 border-2 transition-all duration-300 ${
                  canBuy 
                    ? 'border-amber-200 hover:border-emerald-400 hover:shadow-xl hover:-translate-y-1' 
                    : 'border-gray-200 opacity-70 grayscale-[0.3]'
                }`}
              >
                {/* Icon & Name */}
                <div className="flex flex-col items-center mb-4">
                  <div className="text-6xl mb-3 filter drop-shadow-md">{crop.icon}</div>
                  <h3 className="text-lg font-bold text-amber-900 text-center">{crop.name}</h3>
                  <p className="text-xs text-amber-600/80 text-center mt-1 h-8">{crop.description}</p>
                </div>

                {/* Stats */}
                <div className="flex-1 space-y-2 mb-6">
                  <div className="flex items-center justify-between bg-blue-50 px-3 py-2 rounded-lg text-blue-800 text-sm">
                    <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Thời gian</div>
                    <span className="font-bold">{crop.timeToGrow >= 60 ? `${crop.timeToGrow / 60} phút` : `${crop.timeToGrow} giây`}</span>
                  </div>
                  <div className="flex items-center justify-between bg-yellow-50 px-3 py-2 rounded-lg text-yellow-800 text-sm">
                    <div className="flex items-center gap-1.5"><Coins className="w-4 h-4" /> Thu hoạch</div>
                    <span className="font-bold">+{crop.reward} Vàng</span>
                  </div>
                </div>

                {/* Buy Button */}
                <button
                  onClick={() => handleBuy(cropId)}
                  disabled={!canBuy}
                  className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                    canBuy 
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md hover:shadow-lg active:scale-95' 
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Coins className="w-5 h-5" />
                  <span>{crop.cost} Vàng</span>
                </button>

                {!canAfford && (
                  <div className="absolute top-2 right-2 bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                    Không đủ vàng
                  </div>
                )}
                {canAfford && noEmptyPlots && (
                  <div className="absolute top-2 right-2 bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                    Hết đất trống
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
