import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CropType, CROPS } from '../constants/crops';

export interface Plot {
  id: number;
  cropId: CropType | null;
  plantedAt: number | null; // Timestamp (ms)
  readyToHarvest: boolean;
}

interface GameState {
  gold: number;
  playTime: number; // in seconds
  plots: Plot[];
  // Actions
  tick: () => void;
  plantCrop: (plotId: number, cropId: CropType) => boolean;
  harvestCrop: (plotId: number) => void;
  resetGame: () => void;
}

const INITIAL_PLOTS: Plot[] = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  cropId: null,
  plantedAt: null,
  readyToHarvest: false,
}));

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      gold: 3, // Start with 3 gold
      playTime: 0,
      plots: INITIAL_PLOTS,

      tick: () => {
        const state = get();
        const now = Date.now();
        let plotsChanged = false;

        const nextPlots = state.plots.map((plot) => {
          if (plot.cropId && plot.plantedAt && !plot.readyToHarvest) {
            const cropDef = CROPS[plot.cropId];
            const elapsedSeconds = Math.floor((now - plot.plantedAt) / 1000);
            
            if (elapsedSeconds >= cropDef.timeToGrow) {
              plotsChanged = true;
              return { ...plot, readyToHarvest: true };
            }
          }
          return plot;
        });

        set((prev) => ({
          playTime: prev.playTime + 1,
          plots: plotsChanged ? nextPlots : prev.plots,
        }));
      },

      plantCrop: (plotId: number, cropId: CropType) => {
        const state = get();
        const cropDef = CROPS[cropId];

        // Check if enough gold
        if (state.gold < cropDef.cost) {
          return false; // Not enough gold
        }

        // Check if plot is empty
        const plot = state.plots.find((p) => p.id === plotId);
        if (!plot || plot.cropId !== null) {
          return false; // Plot already occupied
        }

        set((prev) => ({
          gold: prev.gold - cropDef.cost,
          plots: prev.plots.map((p) =>
            p.id === plotId
              ? {
                  ...p,
                  cropId,
                  plantedAt: Date.now(),
                  readyToHarvest: false,
                }
              : p
          ),
        }));

        return true;
      },

      harvestCrop: (plotId: number) => {
        const state = get();
        const plot = state.plots.find((p) => p.id === plotId);

        if (!plot || !plot.readyToHarvest || !plot.cropId) return;

        const cropDef = CROPS[plot.cropId];

        set((prev) => ({
          gold: prev.gold + cropDef.reward,
          plots: prev.plots.map((p) =>
            p.id === plotId
              ? {
                  ...p,
                  cropId: null,
                  plantedAt: null,
                  readyToHarvest: false,
                }
              : p
          ),
        }));
      },

      resetGame: () => {
        set({
          gold: 3,
          playTime: 0,
          plots: INITIAL_PLOTS,
        });
      },
    }),
    {
      name: 'farming-game-storage',
      // We don't want to persist playTime tick directly in localStorage too frequently, 
      // but it's fine for this simple game, or we could omit playTime from persistence.
      // For simplicity, we keep it as is.
    }
  )
);
