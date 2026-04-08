"use client";

import Link from "next/link";
import { Badge, PageHeader, TableShell } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";
import { getPendingSelectionsForApartment } from "@/lib/dev-metrics";

export default function DeveloperBuyersPage() {
  const { data } = useAppState();
  const project = data.projects[0];
  const buyers = data.users.filter((u) => u.role === "buyer");
  const apartments = data.apartments.filter((a) => a.projectId === project.id);

  return (
    <div className="space-y-10">
      <PageHeader
        title="Buyers"
        description="Everyone who has a unit on this project — use this list to see who still needs selections or follow-up."
        action={
          <Link href="/developer/apartments">
            <span className="text-sm font-medium text-brand-700 hover:underline">
              Manage units →
            </span>
          </Link>
        }
      />

      <TableShell>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3.5">Buyer</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Unit</th>
              <th className="px-5 py-3.5">Layout</th>
              <th className="px-5 py-3.5">Area</th>
              <th className="px-5 py-3.5">Selections</th>
            </tr>
          </thead>
          <tbody>
            {buyers.map((b) => {
              const apt = apartments.find((a) => a.buyerId === b.id);
              const pending = apt
                ? getPendingSelectionsForApartment(data, apt.id, project.id)
                : null;
              return (
                <tr key={b.id} className="border-b border-slate-100 last:border-0">
                  <td className="px-5 py-4 font-medium text-slate-900">{b.name}</td>
                  <td className="max-w-[200px] truncate px-5 py-4 text-slate-600">
                    {b.email}
                  </td>
                  <td className="px-5 py-4">
                    {apt ? (
                      <span className="font-mono text-sm font-medium text-slate-800">
                        {apt.unitNumber}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{apt?.type ?? "—"}</td>
                  <td className="px-5 py-4 tabular-nums text-slate-600">
                    {apt ? `${apt.squareMeters} m²` : "—"}
                  </td>
                  <td className="px-5 py-4">
                    {pending === null ? (
                      <Badge tone="muted">Unassigned</Badge>
                    ) : pending === 0 ? (
                      <Badge tone="success">Complete</Badge>
                    ) : (
                      <Badge tone="warning">{pending} pending</Badge>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableShell>
    </div>
  );
}
