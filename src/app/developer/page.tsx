"use client";

import Link from "next/link";
import {
  Badge,
  Card,
  MetricTile,
  PageHeader,
  SectionTitle,
  TableShell,
} from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";
import {
  getDeveloperProjectMetrics,
  getPendingSelectionsForApartment,
} from "@/lib/dev-metrics";
import { computeConstructionProgress, getCurrentPhaseName } from "@/lib/progress";

export default function DeveloperDashboardPage() {
  const { data } = useAppState();
  const project = data.projects[0];
  const m = getDeveloperProjectMetrics(data, project.id);
  const phases = data.phases.filter((p) => p.projectId === project.id);
  const phaseName = getCurrentPhaseName(phases);
  const progress = computeConstructionProgress(phases);

  const buyers = data.users.filter((u) => u.role === "buyer");
  const apartments = data.apartments.filter((a) => a.projectId === project.id);

  const recentDocs = [...data.documents]
    .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt))
    .slice(0, 5);

  return (
    <div className="space-y-10">
      <PageHeader
        title="Overview"
        description={`${project.name} — post-sale coordination and buyer communication for this phase of construction.`}
        action={
          <>
            <Link
              href="/developer/documents"
              className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 sm:w-auto"
            >
              Add document
            </Link>
            <Link
              href="/developer/updates"
              className="inline-flex w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 sm:w-auto"
            >
              Write update
            </Link>
          </>
        }
      />

      <section className="space-y-3">
        <SectionTitle>Site & delivery</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricTile
            label="Construction progress"
            value={`${progress}%`}
            hint={phaseName}
            accent
          />
          <MetricTile
            label="Phases completed"
            value={`${m.completedPhases} / ${m.phasesTotal}`}
            hint="Milestones on the master timeline"
          />
          <MetricTile
            label="Residential area (assigned)"
            value={`${m.totalSqmAssigned.toLocaleString("hr-HR")} m²`}
            hint="Across units with a named buyer"
          />
          <MetricTile
            label="Communication coverage"
            value={`${m.communicationCoveragePct}%`}
            hint="Units with both documents & updates"
          />
        </div>
      </section>

      <section className="space-y-3">
        <SectionTitle>Units & buyers</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricTile
            label="Active buyers"
            value={m.activeBuyers}
            hint="On this project"
          />
          <MetricTile
            label="Units assigned"
            value={`${m.unitsAssigned} / ${m.unitsTotal}`}
            hint={m.unitsUnassigned ? `${m.unitsUnassigned} unassigned` : "All units assigned"}
          />
          <MetricTile
            label="Pending selections"
            value={m.pendingMaterialSelections}
            hint="Choices still open across units"
          />
          <MetricTile
            label="Updates logged"
            value={m.updatesLogged}
            hint={
              m.unitsAssigned
                ? `~${m.updatesPerAssignedUnit} per assigned unit`
                : "—"
            }
          />
        </div>
      </section>

      <section className="space-y-3">
        <SectionTitle>Documentation</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          <MetricTile
            label="Documents uploaded"
            value={m.documentsUploaded}
            hint="Plans, contracts, confirmations, specs"
          />
          <MetricTile
            label="Buyer engagement (updates)"
            value={m.updatesPerAssignedUnit}
            hint="Average updates per assigned unit"
          />
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="p-0">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">Buyers & units</h2>
            <p className="mt-1 text-xs text-slate-500">
              Assignment and material status at a glance
            </p>
          </div>
          <TableShell className="rounded-none border-0 shadow-none">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-4 py-3">Buyer</th>
                  <th className="px-4 py-3">Unit</th>
                  <th className="px-4 py-3">m²</th>
                  <th className="px-4 py-3">Selections</th>
                </tr>
              </thead>
              <tbody>
                {buyers.map((b) => {
                  const apt = apartments.find((a) => a.buyerId === b.id);
                  const pending = apt
                    ? getPendingSelectionsForApartment(data, apt.id, project.id)
                    : null;
                  return (
                    <tr key={b.id} className="border-b border-slate-50 last:border-0">
                      <td className="px-4 py-3 font-medium text-slate-900">{b.name}</td>
                      <td className="px-4 py-3 text-slate-700">
                        {apt ? (
                          <span className="font-mono text-xs">{apt.unitNumber}</span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 tabular-nums text-slate-600">
                        {apt ? apt.squareMeters : "—"}
                      </td>
                      <td className="px-4 py-3">
                        {pending === null ? (
                          <Badge tone="muted">—</Badge>
                        ) : pending === 0 ? (
                          <Badge tone="success">Complete</Badge>
                        ) : (
                          <Badge tone="warning">{pending} open</Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </TableShell>
          <div className="border-t border-slate-100 px-5 py-3">
            <Link
              href="/developer/buyers"
              className="text-sm font-medium text-brand-700 hover:underline"
            >
              Open buyer directory →
            </Link>
          </div>
        </Card>

        <Card className="p-0">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">Recent document activity</h2>
            <p className="mt-1 text-xs text-slate-500">
              Latest uploads across all units
            </p>
          </div>
          <ul className="divide-y divide-slate-100">
            {recentDocs.map((d) => {
              const a = data.apartments.find((x) => x.id === d.apartmentId);
              return (
                <li key={d.id} className="flex flex-wrap items-start justify-between gap-2 px-5 py-3.5">
                  <div>
                    <p className="font-medium text-slate-900">{d.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {a ? `Unit ${a.unitNumber}` : "—"} · {d.fileName}
                    </p>
                  </div>
                  <time className="shrink-0 text-xs text-slate-400">
                    {new Date(d.uploadedAt).toLocaleDateString("hr-HR", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-slate-100 px-5 py-3">
            <Link
              href="/developer/documents"
              className="text-sm font-medium text-brand-700 hover:underline"
            >
              Go to documents →
            </Link>
          </div>
        </Card>
      </div>

      <Card className="border-dashed border-slate-200 bg-slate-50/50">
        <SectionTitle>Shortcuts</SectionTitle>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/developer/apartments"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          >
            Manage apartments
          </Link>
          <Link
            href="/developer/timeline"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          >
            Edit timeline
          </Link>
          <Link
            href="/developer/materials"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          >
            Selections
          </Link>
        </div>
      </Card>
    </div>
  );
}
