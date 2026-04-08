"use client";

import { useMemo } from "react";
import { Card, PageHeader } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";
import { DOCUMENT_CATEGORY_LABELS } from "@/lib/document-labels";

export default function BuyerDocumentsPage() {
  const { data, currentUser } = useAppState();
  const apt = data.apartments.find((a) => a.id === currentUser?.apartmentId);
  const docs = useMemo(() => {
    if (!apt) return [];
    return [...data.documents]
      .filter((d) => d.apartmentId === apt.id)
      .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  }, [data.documents, apt]);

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
        title="Documents"
        description={`Contracts, plans, and confirmations for unit ${apt.unitNumber}.`}
      />

      <Card>
        <ul className="divide-y divide-slate-100">
          {docs.map((d) => (
            <li key={d.id} className="flex flex-col gap-1 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium text-slate-900">{d.title}</p>
                <p className="text-sm text-slate-500">
                  {DOCUMENT_CATEGORY_LABELS[d.category]} · {d.fileName}
                </p>
              </div>
              <span className="text-xs text-slate-400">
                {new Date(d.uploadedAt).toLocaleDateString(undefined, {
                  dateStyle: "medium",
                })}
              </span>
            </li>
          ))}
        </ul>
        {docs.length === 0 ? (
          <p className="text-sm text-slate-500">No documents yet.</p>
        ) : null}
      </Card>
    </div>
  );
}
