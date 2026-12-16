# Plan: Browser Checkers Game (Russian draughts)

## Context
Build a simple browser checkers game from scratch in a new folder `/home/kilo/shashki`
(outside the portfolio repo). Two modes: human-vs-human and human-vs-computer.
English-only UI, vanilla HTML/CSS/JS (no frameworks, no build step, no npm).
A local static server is started so the game can be opened in a browser.

## Decisions (confirmed)
- Ruleset: **Russian checkers** — 8x8, flying kings, mandatory capture,
  promotion only if the man *stops* on the last row.
- AI: **Minimax + alpha-beta, depth 4**, single balanced difficulty.
- Layout: **3 files** (`index.html`, `style.css`, `game.js`) in `/home/kilo/shashki`.
- Server: `python3 -m http.server 8000` run from `/home/kilo/shashki`
  (python3 confirmed at `/usr/bin/python3`).

## File layout
```
/home/kilo/shashki/
  index.html   # markup: controls, board container, status bar
  style.css    # simple responsive styling, light theme
  game.js      # engine + AI + UI wiring (single file, IIFE)
```

## Data model (in game.js)
- Board: `Array(64)` of `null | {color:'w'|'b', king:boolean}`; index = row*8+col.
- State: `board`, `turn` ('w'|'b'), `mode` ('hvh'|'hvc'), `selected`,
  `legalMoves`, `gameOver`, `humanColor` ('w').
- Move object: `{from, to, captures:[indices], path:[indices]}` for multi-jumps.

## Engine (pure functions)
- `initBoard()` — standard Russian start position (men on rows 0-2 black, 5-7 white).
- `genMoves(board, color)` — all legal moves; if any capture exists, return only captures.
- `genPieceMoves(board, idx)` — man: forward diagonals + backward captures;
  king: fly any distance; multi-capture with direction changes; captured pieces
  stay on board until the sequence ends and cannot be re-jumped (Turkish strike).
- `applyMove(board, move)` — move piece, remove captured pieces, promote only if
  the man *ends* on the last row.
- `checkGameOver(board, turn)` — no pieces or no legal moves => other side wins.

## AI (minimax)
- `evaluate(board)` — material (man=100, king=300) + advancement + center control
  + back-row bonus, from AI (black) perspective.
- `minimax(board, depth, alpha, beta, maximizing)` using `genMoves`/`applyMove`.
- `bestMove(board)` — root call at depth 4, returns chosen move.
- Run AI in a `setTimeout(…, 250)` so the UI can paint the human move first.

## UI (index.html + style.css + game.js)
- Top bar: title "Checkers", mode buttons `2 Players` / `vs Computer`,
  `New Game` button, status text (e.g. "White to move", "Black wins").
- Board: 8x8 CSS grid of 64 `div` cells, dark squares only interactive.
- Interaction: click own piece -> highlight legal destinations; click destination
  -> apply move (or advance multi-jump step); after move, switch turn; if vs
  computer and it's black's turn, trigger AI.
- Simple, clean, responsive (mobile-first); English labels only.

## Server / run
```
python3 -m http.server 8000 --directory /home/kilo/shashki
```
Then open `http://localhost:8000`. (Server start is a mutating command — the
implementation agent must run it; this planner does not.)

## Validation (manual, in browser)
1. Load page: board renders, "White to move", mode defaults to vs Computer.
2. 2 Players: make a legal move; turn switches; illegal moves ignored.
3. Mandatory capture: when a capture is available, only captures are allowed.
4. Multi-jump: chain captures complete in one turn; direction changes work.
5. Promotion: man reaching last row becomes king; passing through during a
   capture does NOT promote.
6. vs Computer: AI replies automatically after the human move; no crash, legal move.
7. Win detection: clearing the opponent or blocking moves shows the winner.
8. New Game resets state; mode switch resets the board.

## Risks / notes
- Russian "Turkish strike" capture bookkeeping is the main correctness risk;
  keep captured pieces on the board until the sequence ends and track them.
- AI depth 4 must stay responsive; if slow, reduce to depth 3 (keep as fallback).
- Draw rules (no-progress) are out of scope for v1.

## Out of scope
- Draw detection, undo, timers, persistence, sound, online multiplayer.