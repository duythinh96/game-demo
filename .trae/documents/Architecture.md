## 1. Architecture Design

```mermaid
graph TD
    A["Frontend Application (React)"] --> B["Game Engine Layer"]
    A --> C["UI Layer (HUD, Menus)"]
    B --> D["Game Loop (requestAnimationFrame)"]
    B --> E["State Management (Mechas, HP, Positions)"]
    B --> F["Input Controller (Keyboard Listeners)"]
    B --> G["Renderer (HTML5 Canvas or DOM Sprites)"]
```

## 2. Technology Description
- **Frontend**: React@18 + tailwindcss@3 + Vite
- **Game Rendering**: HTML5 `<canvas>` API for efficient 2D drawing and sprite rendering, wrapped in a React component.
- **State Management**: React `useState` and `useRef` for UI state; mutable refs for high-frequency game loop state (positions, velocities, hitboxes) to avoid React re-render overhead.
- **Styling**: Tailwind CSS for UI layout (HUD, Modals) and custom CSS for retro pixel fonts and CRT effects.

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| `/` | Main Game View containing the Canvas and HUD overlays. |

## 4. Game Entities and State Structure
The core game state will be managed outside the standard React render cycle to maintain 60 FPS.

```typescript
type MechaState = 'idle' | 'moving' | 'attacking' | 'defending' | 'hit' | 'dead';

interface Mecha {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  hp: number;
  maxHp: number;
  speed: number;
  color: string;
  state: MechaState;
  facing: 'left' | 'right';
  attackCooldown: number;
  stateTimer: number; // For animation timing
}

interface GameState {
  player1: Mecha;
  player2: Mecha; // Can be AI or local P2
  status: 'menu' | 'playing' | 'gameover';
  winner: string | null;
}
```

## 5. Implementation Strategy
1. **Game Loop**: A custom hook `useGameLoop` that uses `requestAnimationFrame` to update logic (movement, collisions) and draw to the canvas.
2. **Input Handling**: A `useKeyboard` hook that tracks the current state of WASD (Player 1) and Arrow keys (Player 2) in a `Set` or map.
3. **Collision Detection**: Simple AABB (Axis-Aligned Bounding Box) for attacks. When a mecha attacks, a hitbox is temporarily spawned in front of it.
4. **Rendering**: The `render` function clears the canvas, draws the background, draws the mechas based on their current `state` and `facing` direction, and draws any visual effects (like attack trails or shields).
5. **AI Opponent (Optional but recommended for demo)**: A simple state machine for Player 2 that randomly decides to move towards the player, attack when in range, or defend.