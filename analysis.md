# boardgame.io Codebase Analysis

Welcome to the comprehensive technical analysis of the downloaded `boardgame.io/examples/react-web` repository. This repository demonstrates standard paradigms for building state-driven multiplayer board games in both React and vanilla environment (Three.js WebGL).

---

## 1. Core Architecture Pattern

`boardgame.io` separates **Game Logic (State Machine)** from the **Presentation Layer (Renderer/UI)**.

```
+---------------------------+        State + Context       +---------------------------+
| Game Definition (game.js) | ---------------------------> |   boardgame.io Client     |
+---------------------------+                              +---------------------------+
              ^                                                          |
              |                                                          | Props (G, ctx, moves)
              |                                                          v
              |                                            +---------------------------+
              | <----------------------------------------- | React Component / Threejs |
              |           Triggers moves.clickCell         +---------------------------+
```

### Key Modules:
- **`G`**: The game state representing only the board elements (e.g., `cells: [null, null, ... ]`).
- **`ctx`**: Metadata managed automatically by `boardgame.io` (e.g., current player, turn count, whether game is over).
- **`moves`**: Reducer-like functions that receive `G`, `ctx`, and update `G`.

---

## 2. Game Definition Logic (`src/tic-tac-toe/game.js`)

Game state machine is defined using a declarative JS configuration:

```javascript
const TicTacToe = {
  name: 'tic-tac-toe',

  // 1. Initial State Definition
  setup: () => ({
    cells: new Array(9).fill(null),
  }),

  // 2. Reducer actions for modifying state
  moves: {
    clickCell({ G, playerID }, id) {
      const cells = [...G.cells];
      if (cells[id] === null) {
        cells[id] = playerID;
        return { ...G, cells };
      }
    },
  },

  // 3. Limits moves per turn
  turn: {
    minMoves: 1,
    maxMoves: 1, // Auto-ends turn after making 1 move
  },

  // 4. End Condition Evaluator
  endIf: ({ G, ctx }) => {
    if (IsVictory(G.cells)) {
      return { winner: ctx.currentPlayer };
    }
    if (G.cells.filter((c) => c === null).length === 0) {
      return { draw: true };
    }
  },
};
```

---

## 3. UI Integration Approaches

### Approach A: React UI wrapper (`src/tic-tac-toe/singleplayer.js`)
Use `boardgame.io/react`'s helper `Client` to automatically inject `G`, `ctx`, and `moves` as React props.

```javascript
import { Client } from 'boardgame.io/react';

const App = Client({
  game: TicTacToe,
  board: BoardComponent,
});
```

### Approach B: Framework-Agnostic / Vanilla Client (`src/threejs/index.js`)
Instead of using React wrappers, instantiate the raw Javascript client directly. This allows running it inside **Three.js**, **Svelte**, or raw HTML canvas.

```javascript
import { Client } from 'boardgame.io/client';

const client = Client({ game: TicTacToe });

// In WebGL animation/render loop:
function animate() {
  requestAnimationFrame(animate);
  const { G } = client.getState(); // Query active state

  // Render 3D cubes according to G.cells state...
  cubes.forEach((cube) => {
    const cellState = G.cells[cube.userData.i];
    if (cellState === '0') cube.material.color.setHex(0xff0000); // Red for player 0
  });
}

// In Raycaster mouse handler:
window.addEventListener('mousedown', () => {
  const intersected = raycaster.intersectObjects(cubes);
  if (intersected.length > 0) {
    client.moves.clickCell(intersected[0].object.userData.i); // Execute move
  }
});
```

---

## 4. Multiplayer & Synchronization Setup

### Local Multiplayer (`src/tic-tac-toe/multiplayer.js`)
Simulates local multiplayer inside a single web app using local storage or in-memory synchronization:
```javascript
import { Local } from 'boardgame.io/multiplayer';

const App = Client({
  game: TicTacToe,
  board: Board,
  multiplayer: Local(),
});

// Render two players side-by-side representing different IDs
<App matchID="multi" playerID="0" />
<App matchID="multi" playerID="1" />
```

### Production Dedicated Game Server (`server.js`)
Spins up an Express/Koa backend server to synchronize global matches and state across networks via WebSockets:
```javascript
import { Server, Origins } from 'boardgame.io/server';

const server = Server({
  games: [TicTacToe],
  origins: [Origins.LOCALHOST],
});

server.run(8000);
```

---

## 5. Key Learnings & Insights

1. **Decoupled Architecture**: Separation of UI render and game state makes it exceptionally easy to port games between engines (e.g. going from a 2D DOM table to a 3D WebGL Three.js view with zero modifications to `game.js`).
2. **Built-in AI/Bot Solver**: By defining the `ai.enumerate` function that returns all possible valid moves, `boardgame.io` can automatically play your game using standard MCTS (Monte Carlo Tree Search) or Minimax algorithms.
3. **Turn Management**: Declarative turn configs (`minMoves`, `maxMoves`, `stages`) eliminate complex conditional checks in frontend views about whose turn it is.
