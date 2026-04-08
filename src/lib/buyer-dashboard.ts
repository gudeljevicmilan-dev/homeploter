import type { AppData } from "./types";

export function getMaterialSelectionProgress(
  data: AppData,
  apartmentId: string,
  projectId: string
): { complete: number; total: number; pct: number } {
  const cats = data.materialCategories.filter(
    (c) => c.projectId === projectId
  );
  const total = cats.length;
  if (total === 0) return { complete: 0, total: 0, pct: 100 };
  const picked = new Set(
    data.buyerSelections
      .filter((s) => s.apartmentId === apartmentId)
      .map((s) => s.categoryId)
  );
  let complete = 0;
  for (const c of cats) {
    if (picked.has(c.id)) complete++;
  }
  return {
    complete,
    total,
    pct: Math.round((complete / total) * 100),
  };
}
