import type { AppData } from "./types";
import { computeConstructionProgress } from "./progress";

/** Workflow-focused metrics for the developer overview (no generic finance KPIs). */
export function getDeveloperProjectMetrics(data: AppData, projectId: string) {
  const apartments = data.apartments.filter((a) => a.projectId === projectId);
  const assigned = apartments.filter((a) => a.buyerId);
  const activeBuyers = data.users.filter(
    (u) =>
      u.role === "buyer" &&
      assigned.some((a) => a.buyerId === u.id)
  ).length;

  const categories = data.materialCategories.filter(
    (c) => c.projectId === projectId
  );
  const catCount = categories.length;

  let pendingMaterialSelections = 0;
  for (const apt of assigned) {
    const picked = new Set(
      data.buyerSelections
        .filter((s) => s.apartmentId === apt.id)
        .map((s) => s.categoryId)
    );
    pendingMaterialSelections += Math.max(0, catCount - picked.size);
  }

  const aptIds = new Set(apartments.map((a) => a.id));
  const documentsOnProject = data.documents.filter((d) =>
    aptIds.has(d.apartmentId)
  ).length;

  const updatesForProject = data.updates.filter((u) => aptIds.has(u.apartmentId));
  const updatesLogged = updatesForProject.length;

  const phases = data.phases.filter((p) => p.projectId === projectId);
  const completedPhases = phases.filter((p) => p.status === "completed").length;
  const siteProgressPct = computeConstructionProgress(phases);

  const totalSqmAssigned = assigned.reduce((s, a) => s + a.squareMeters, 0);

  let withDocAndUpdate = 0;
  for (const apt of assigned) {
    const hasDoc = data.documents.some((d) => d.apartmentId === apt.id);
    const hasUpd = data.updates.some((u) => u.apartmentId === apt.id);
    if (hasDoc && hasUpd) withDocAndUpdate++;
  }
  const communicationCoveragePct = assigned.length
    ? Math.round((withDocAndUpdate / assigned.length) * 100)
    : 0;

  const updatesPerAssignedUnit =
    assigned.length > 0
      ? Math.round((updatesForProject.length / assigned.length) * 10) / 10
      : 0;

  return {
    unitsTotal: apartments.length,
    unitsAssigned: assigned.length,
    unitsUnassigned: apartments.length - assigned.length,
    activeBuyers,
    pendingMaterialSelections,
    documentsUploaded: documentsOnProject,
    updatesLogged,
    completedPhases,
    phasesTotal: phases.length,
    siteProgressPct,
    totalSqmAssigned,
    communicationCoveragePct,
    updatesPerAssignedUnit,
  };
}

export function getPendingSelectionsForApartment(
  data: AppData,
  apartmentId: string,
  projectId: string
): number {
  const apt = data.apartments.find((a) => a.id === apartmentId);
  if (!apt || apt.projectId !== projectId) return 0;
  const catCount = data.materialCategories.filter(
    (c) => c.projectId === projectId
  ).length;
  const picked = new Set(
    data.buyerSelections
      .filter((s) => s.apartmentId === apartmentId)
      .map((s) => s.categoryId)
  );
  return Math.max(0, catCount - picked.size);
}
