import type { ConstructionPhase } from "./types";

/** Progress 0–100 from phase statuses: each phase contributes equally. */
export function computeConstructionProgress(phases: ConstructionPhase[]): number {
  const sorted = [...phases].sort((a, b) => a.order - b.order);
  if (sorted.length === 0) return 0;
  const per = 100 / sorted.length;
  let p = 0;
  for (const ph of sorted) {
    if (ph.status === "completed") p += per;
    else if (ph.status === "active") p += per * 0.35;
    else break;
  }
  return Math.round(Math.min(100, p));
}

export function getCurrentPhaseName(phases: ConstructionPhase[]): string {
  const sorted = [...phases].sort((a, b) => a.order - b.order);
  const active = sorted.find((p) => p.status === "active");
  if (active) return active.name;
  const lastDone = [...sorted].reverse().find((p) => p.status === "completed");
  return lastDone?.name ?? "—";
}
