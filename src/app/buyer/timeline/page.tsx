"use client";

import { Badge, Card, PageHeader } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";
import { computeConstructionProgress, getCurrentPhaseName } from "@/lib/progress";
import type { ConstructionPhase, PhaseStatus } from "@/lib/types";

function statusBadge(status: PhaseStatus) {
  const tone =
    status === "completed"
      ? "success"
      : status === "active"
        ? "info"
        : "neutral";
  return (
    <Badge tone={tone}>
      <span className="capitalize">{status}</span>
    </Badge>
  );
}

export default function BuyerTimelinePage() {
  const { data, currentUser } = useAppState();
  const apt = data.apartments.find((a) => a.id === currentUser?.apartmentId);
  const phases: ConstructionPhase[] = apt
    ? data.phases
        .filter((p) => p.projectId === apt.projectId)
        .sort((a, b) => a.order - b.order)
    : [];
  const progress = computeConstructionProgress(phases);
  const current = getCurrentPhaseName(phases);

  if (!apt) {
    return (
      <Card>
        <p className="text-slate-600">No apartment assigned.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Timeline"
        description="Phases on site — what is done, what is active, and what is still ahead."
      />

      <Card className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase text-slate-500">Current phase</p>
          <p className="text-lg font-semibold text-slate-900">{current}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-brand-700">{progress}%</p>
          <p className="text-sm text-slate-500">Estimated overall progress</p>
        </div>
      </Card>

      <div className="relative space-y-0 pl-8">
        <div className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-slate-200" aria-hidden />
        {phases.map((ph) => (
          <div key={ph.id} className="relative pb-8 last:pb-0">
            <span
              className={`absolute left-[-1.6rem] top-1.5 h-3 w-3 rounded-full border-2 border-white ${
                ph.status === "completed"
                  ? "bg-emerald-500"
                  : ph.status === "active"
                    ? "bg-brand-500"
                    : "bg-slate-300"
              }`}
            />
            <Card className="!p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-medium text-slate-900">{ph.name}</h2>
                {statusBadge(ph.status)}
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
