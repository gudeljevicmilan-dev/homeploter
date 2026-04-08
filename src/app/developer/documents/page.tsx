"use client";

import { FormEvent, useMemo, useState } from "react";
import { Button, Card, Input, PageHeader, Select, TableShell } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";
import { DOCUMENT_CATEGORY_LABELS } from "@/lib/document-labels";
import type { DocumentCategoryType } from "@/lib/types";

const CATEGORIES: DocumentCategoryType[] = [
  "pre-contract",
  "payment-confirmation",
  "floor-plan",
  "technical-description",
  "equipment-standard",
];

export default function DeveloperDocumentsPage() {
  const { data, dispatch } = useAppState();
  const [apartmentId, setApartmentId] = useState(data.apartments[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<DocumentCategoryType>("floor-plan");
  const [fileName, setFileName] = useState("document.pdf");

  const docs = useMemo(() => {
    const list = [...data.documents].sort((a, b) =>
      b.uploadedAt.localeCompare(a.uploadedAt)
    );
    return list;
  }, [data.documents]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!apartmentId || !title.trim()) return;
    dispatch({
      type: "ADD_DOCUMENT",
      apartmentId,
      title: title.trim(),
      category,
      fileName: fileName.trim() || "document.pdf",
    });
    setTitle("");
  }

  return (
    <div className="space-y-10">
      <PageHeader
        title="Documents"
        description="Register files per unit and category. This MVP stores titles and file names only — no binary upload yet."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold text-slate-900">Add document</h2>
          <form onSubmit={onSubmit} className="mt-4 space-y-3">
            <Select
              label="Apartment"
              value={apartmentId}
              onChange={(e) => setApartmentId(e.target.value)}
            >
              {data.apartments.map((a) => {
                const p = data.projects.find((x) => x.id === a.projectId);
                return (
                  <option key={a.id} value={a.id}>
                    {p?.name} — {a.unitNumber}
                  </option>
                );
              })}
            </Select>
            <Input
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Updated floor plan"
              required
            />
            <Select
              label="Category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as DocumentCategoryType)
              }
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {DOCUMENT_CATEGORY_LABELS[c]}
                </option>
              ))}
            </Select>
            <Input
              label="File name (mock)"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
            />
            <Button type="submit">Save document</Button>
          </form>
        </Card>

        <Card>
          <h2 className="font-semibold text-slate-900">Tips</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-slate-600">
            <li>Use consistent titles so buyers can scan the list quickly.</li>
            <li>Payment confirmations build trust — upload after each instalment.</li>
            <li>Floor plan and technical description are opened most often.</li>
          </ul>
        </Card>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-900">All documents</h2>
        <TableShell className="mt-3">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">Apartment</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">File</th>
                <th className="px-4 py-3">Uploaded</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => {
                const a = data.apartments.find((x) => x.id === d.apartmentId);
                const p = a
                  ? data.projects.find((x) => x.id === a.projectId)
                  : undefined;
                return (
                  <tr key={d.id} className="border-b border-slate-100 last:border-0">
                    <td className="px-4 py-3">
                      {p?.name} {a ? `· ${a.unitNumber}` : ""}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">{d.title}</td>
                    <td className="px-4 py-3">
                      {DOCUMENT_CATEGORY_LABELS[d.category]}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{d.fileName}</td>
                    <td className="px-4 py-3 text-slate-500">
                      {new Date(d.uploadedAt).toLocaleString()}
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
