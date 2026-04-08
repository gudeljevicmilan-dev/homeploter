"use client";

import { Card, PageHeader, TableShell } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";
import type { PhaseStatus } from "@/lib/types";

const statuses: PhaseStatus[] = ["pending", "active", "completed"];

export default function DeveloperTimelinePage() {
  const { data, dispatch } = useAppState();
  const project = data.projects[0];
  const phases = data.phases
    .filter((p) => p.projectId === project.id)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-10">
      <PageHeader
        title="Timeline"
        description={`Set phase status for ${project.name}. This drives progress and the current phase shown to buyers.`}
      />

      <Card className="p-0">
        <TableShell className="rounded-xl border-0 shadow-none">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Phase</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {phases.map((ph) => (
                <tr key={ph.id} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3 text-slate-400">{ph.order}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{ph.name}</td>
                  <td className="px-4 py-3">
                    <select
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm capitalize"
                      value={ph.status}
                      onChange={(e) =>
                        dispatch({
                          type: "SET_PHASE_STATUS",
                          phaseId: ph.id,
                          status: e.target.value as PhaseStatus,
                        })
                      }
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableShell>
      </Card>
    </div>
  );
}
