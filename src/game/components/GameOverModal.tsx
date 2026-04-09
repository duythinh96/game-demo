export function GameOverModal({ winner, onRestart }: { winner: string | null; onRestart: () => void }) {
  const winnerColor = winner === 'Player 1' ? 'text-cyan-400' : 'text-fuchsia-400';
  const shadowColor = winner === 'Player 1' ? 'rgba(0, 255, 255, 0.5)' : 'rgba(255, 0, 255, 0.5)';

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center backdrop-blur-sm z-50">
      <div className="bg-zinc-900 border-4 border-zinc-700 p-8 rounded-xl shadow-2xl flex flex-col items-center gap-6 transform scale-110 animate-in fade-in zoom-in duration-300">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-white drop-shadow-[0_4px_4px_rgba(0,0,0,1)]">
          GAME OVER
        </h2>
        
        {winner ? (
          <p className={`text-2xl font-bold uppercase tracking-widest ${winnerColor}`} style={{ textShadow: `0 0 10px ${shadowColor}` }}>
            {winner} WINS!
          </p>
        ) : (
          <p className="text-2xl font-bold uppercase tracking-widest text-yellow-400 drop-shadow-[0_0_10px_rgba(255,255,0,0.5)]">
            DRAW
          </p>
        )}

        <button 
          onClick={onRestart}
          className="mt-4 px-8 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded uppercase tracking-widest border-2 border-zinc-600 hover:border-white transition-all focus:outline-none focus:ring-4 focus:ring-cyan-500/50 active:scale-95"
        >
          REMATCH
        </button>
      </div>
    </div>
  );
}
