import React, { useEffect } from 'react';
import { useGameStore } from './store/gameStore';
import { Dashboard } from './components/Dashboard';
import { Farm } from './components/Farm';
import { RotateCcw } from 'lucide-react';

function App() {
  const { tick, resetGame } = useGameStore();

  useEffect(() => {
    // Game loop
    const interval = setInterval(() => {
      tick();
    }, 1000);

    return () => clearInterval(interval);
  }, [tick]);

  return (
    <div className="min-h-screen bg-emerald-50 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] font-sans selection:bg-emerald-200">
      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-96 bg-gradient-to-b from-sky-300 to-emerald-50/0 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col min-h-screen p-4 sm:p-8">
        <header className="mb-4 sm:mb-8 flex justify-center">
          {/* Dashboard is full-width centered block */}
          <Dashboard />
        </header>

        <main className="flex-1 flex flex-col items-center justify-center w-full pb-16">
          <Farm />
          
          <button 
            onClick={resetGame}
            className="mt-12 flex items-center gap-2 text-emerald-800 bg-emerald-200/50 hover:bg-emerald-300/80 px-6 py-3 rounded-full font-bold shadow-sm transition-all hover:-translate-y-1 hover:shadow-md active:scale-95"
          >
            <RotateCcw className="w-5 h-5" />
            Làm lại từ đầu
          </button>
        </main>
      </div>
    </div>
  );
}

export default App;
