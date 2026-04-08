"use client";

import { useMemo } from "react";
import { Card, PageHeader } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";

export default function BuyerUpdatesPage() {
  const { data, currentUser } = useAppState();
  const apt = data.apartments.find((a) => a.id === currentUser?.apartmentId);
  const updates = useMemo(() => {
    if (!apt) return [];
    return [...data.updates]
      .filter((u) => u.apartmentId === apt.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [data.updates, apt]);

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
        title="Updates"
        description={`Messages from your project team about unit ${apt.unitNumber}.`}
      />

      <ul className="space-y-4">
        {updates.map((u) => (
          <li key={u.id}>
            <Card>
              <p className="text-xs text-slate-400">
                {new Date(u.createdAt).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-slate-900">{u.title}</h2>
              {u.body ? <p className="mt-2 text-slate-600">{u.body}</p> : null}
            </Card>
          </li>
        ))}
      </ul>
      {updates.length === 0 ? (
        <Card>
          <p className="text-sm text-slate-500">No updates yet.</p>
        </Card>
      ) : null}
    </div>
  );
}
