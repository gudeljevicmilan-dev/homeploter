"use client";

import { FormEvent, useState } from "react";
import { Button, Card, Input, PageHeader, SectionTitle, Select, TableShell } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";

export default function DeveloperApartmentsPage() {
  const { data, dispatch } = useAppState();
  const [projectName, setProjectName] = useState("");
  const [projectLocation, setProjectLocation] = useState("Zagreb");
  const [aptProjectId, setAptProjectId] = useState(data.projects[0]?.id ?? "");
  const [unit, setUnit] = useState("");
  const [aptType, setAptType] = useState("2-bedroom");
  const [sqm, setSqm] = useState("68");

  const defaultProjectId = data.projects[0]?.id ?? "";

  function addProject(e: FormEvent) {
    e.preventDefault();
    if (!projectName.trim()) return;
    dispatch({
      type: "ADD_PROJECT",
      name: projectName.trim(),
      location: projectLocation.trim() || undefined,
    });
    setProjectName("");
  }

  function addApartment(e: FormEvent) {
    e.preventDefault();
    const pid = aptProjectId || defaultProjectId;
    if (!pid || !unit.trim()) return;
    dispatch({
      type: "ADD_APARTMENT",
      projectId: pid,
      unitNumber: unit.trim(),
      unitType: aptType,
      squareMeters: Number(sqm) || 0,
    });
    setUnit("");
  }

  return (
    <div className="space-y-10">
      <PageHeader
        title="Apartments"
        description="Register the building or phase, add units, then link each unit to a buyer."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <SectionTitle>New project</SectionTitle>
          <h2 className="mt-2 text-sm font-semibold text-slate-900">Create a project</h2>
          <form onSubmit={addProject} className="mt-4 space-y-3">
            <Input
              label="Project name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g. Green Residence Zagreb"
              required
            />
            <Input
              label="Location (optional)"
              value={projectLocation}
              onChange={(e) => setProjectLocation(e.target.value)}
            />
            <Button type="submit">Add project</Button>
          </form>
        </Card>

        <Card>
          <SectionTitle>New unit</SectionTitle>
          <h2 className="mt-2 text-sm font-semibold text-slate-900">Add an apartment</h2>
          <form onSubmit={addApartment} className="mt-4 space-y-3">
            <Select
              label="Project"
              value={aptProjectId || defaultProjectId}
              onChange={(e) => setAptProjectId(e.target.value)}
            >
              {data.projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </Select>
            <Input
              label="Unit number"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder="B-12"
              required
            />
            <Input
              label="Type"
              value={aptType}
              onChange={(e) => setAptType(e.target.value)}
              placeholder="2-bedroom"
            />
            <Input
              label="Square meters"
              type="number"
              min={1}
              value={sqm}
              onChange={(e) => setSqm(e.target.value)}
            />
            <Button type="submit">Add apartment</Button>
          </form>
        </Card>
      </div>

      <div>
        <SectionTitle>Inventory</SectionTitle>
        <h2 className="mt-2 text-base font-semibold text-slate-900">Units & buyer assignment</h2>
        <p className="mt-1 text-sm text-slate-500">
          Assign a buyer to activate their portal for that unit.
        </p>
        <TableShell className="mt-4">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Unit</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">m²</th>
                <th className="px-4 py-3">Buyer</th>
              </tr>
            </thead>
            <tbody>
              {data.apartments.map((a) => {
                const p = data.projects.find((x) => x.id === a.projectId);
                const buyers = data.users.filter((u) => u.role === "buyer");
                return (
                  <tr key={a.id} className="border-b border-slate-100 last:border-0">
                    <td className="px-4 py-3 text-slate-700">{p?.name ?? "—"}</td>
                    <td className="px-4 py-3 font-mono text-sm font-medium text-slate-900">
                      {a.unitNumber}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{a.type}</td>
                    <td className="px-4 py-3 tabular-nums text-slate-600">{a.squareMeters}</td>
                    <td className="px-4 py-3">
                      <select
                        className="w-full max-w-[220px] rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
                        value={a.buyerId ?? ""}
                        onChange={(e) =>
                          dispatch({
                            type: "ASSIGN_BUYER",
                            apartmentId: a.id,
                            buyerId: e.target.value || undefined,
                          })
                        }
                      >
                        <option value="">— Unassigned —</option>
                        {buyers.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableShell>
      </div>
    </div>
  );
}
