# SainsMudah — Lean Agent Guide (<40 lines)

## 1. Folder Map
- `src/`: React + TypeScript + Vite app (`react-router-dom`, `lucide-react`).
- `api/`, `functions/`: Serverless/API routes (`vercel.json` deployment).
- `tests/`, `scripts/`: Vitest unit/integration suite & helper scripts.
- `DESIGN.md`: Visual system and UI tokens (read before UI edits).

## 2. Verify & Zero-Token Ship
- **Verify:** `npm test` (`vitest run`) and `npm run build` (`tsc --noEmit && vite build`).
- **Ship (0 LLM tokens):** `node "C:\Users\sklei\.gemini\config\plugins\lean-studio\scripts\ship.mjs" --cwd "." --msg "<msg>" --push` (add `--deploy` for Vercel CLI).
- **Remote:** `origin` -> `sainsmudah.git`.

## 3. Model & Workflow Routing
- Plan/architecture: **Gemini 4 Neon (High)** (`/grill-me` or `/plan`).
- Coding & UI fixes: **Orchestrator (Neon)** or **Neon Medium** with `agy-fast` batched edits.
- Multi-page/game QA: `run_workflow` (`repo-audit-workflow.py` on `flash`) — **no `/swarm /goal`**.

## 4. Hard Invariants
- Never weaken Vitest specs or bypass `tsc --noEmit`.
- Set `$env:NODE_OPTIONS='--max-old-space-size=2048'` on heavy builds; 1 browser tab max; kill any `vite` dev server immediately after verification.
- Keep all temp/scratch artifacts on `D:\AntigravityStorage\scratch`.
