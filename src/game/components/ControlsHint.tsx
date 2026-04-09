export function ControlsHint() {
  return (
    <div className="mt-8 text-zinc-500 font-mono text-sm max-w-xl text-center grid grid-cols-2 gap-8">
      <div className="p-4 border border-zinc-800 rounded bg-zinc-900/50 shadow-inner">
        <h3 className="text-cyan-500 mb-2 font-bold uppercase tracking-wider">Player 1 Controls</h3>
        <ul className="space-y-1">
          <li><kbd className="px-2 py-1 bg-zinc-800 rounded text-cyan-300">W</kbd> <kbd className="px-2 py-1 bg-zinc-800 rounded text-cyan-300">A</kbd> <kbd className="px-2 py-1 bg-zinc-800 rounded text-cyan-300">S</kbd> <kbd className="px-2 py-1 bg-zinc-800 rounded text-cyan-300">D</kbd> - Move</li>
          <li><kbd className="px-2 py-1 bg-zinc-800 rounded text-cyan-300">J</kbd> - Attack</li>
          <li><kbd className="px-2 py-1 bg-zinc-800 rounded text-cyan-300">K</kbd> - Defend</li>
        </ul>
      </div>

      <div className="p-4 border border-zinc-800 rounded bg-zinc-900/50 shadow-inner">
        <h3 className="text-fuchsia-500 mb-2 font-bold uppercase tracking-wider">Player 2 Controls</h3>
        <ul className="space-y-1">
          <li><kbd className="px-2 py-1 bg-zinc-800 rounded text-fuchsia-300">Arrows</kbd> - Move</li>
          <li><kbd className="px-2 py-1 bg-zinc-800 rounded text-fuchsia-300">1</kbd> - Attack</li>
          <li><kbd className="px-2 py-1 bg-zinc-800 rounded text-fuchsia-300">2</kbd> - Defend</li>
        </ul>
      </div>
    </div>
  );
}
