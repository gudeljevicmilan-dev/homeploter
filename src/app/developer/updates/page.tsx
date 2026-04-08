"use client";

import { FormEvent, useMemo, useState } from "react";
import { Button, Card, Input, PageHeader, Select, TextArea } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";

export default function DeveloperUpdatesPage() {
  const { data, dispatch } = useAppState();
  const [apartmentId, setApartmentId] = useState(data.apartments[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const updates = useMemo(
    () =>
      [...data.updates].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [data.updates]
  );

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!apartmentId || !title.trim()) return;
    dispatch({
      type: "ADD_UPDATE",
      apartmentId,
      title: title.trim(),
      body: body.trim() || "",
    });
    setTitle("");
    setBody("");
  }

  return (
    <div className="space-y-10">
      <PageHeader
        title="Updates"
        description="Post a message to a buyer’s dashboard and their updates feed."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold text-slate-900">New update</h2>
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
              placeholder="e.g. Windows installed on your floor"
              required
            />
            <TextArea
              label="Message"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Short, factual update for the buyer."
            />
            <Button type="submit">Send update</Button>
          </form>
        </Card>

        <Card>
          <h2 className="font-semibold text-slate-900">Examples</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-slate-600">
            <li>Windows installed on your floor</li>
            <li>Tile selection deadline approaching</li>
            <li>Updated floor plan available</li>
            <li>Payment confirmation uploaded</li>
          </ul>
        </Card>
      </div>

      <Card>
        <h2 className="font-semibold text-slate-900">Recent updates (all apartments)</h2>
        <ul className="mt-4 divide-y divide-slate-100">
          {updates.map((u) => {
            const a = data.apartments.find((x) => x.id === u.apartmentId);
            const p = a
              ? data.projects.find((x) => x.id === a.projectId)
              : undefined;
            return (
              <li key={u.id} className="py-4 first:pt-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-medium text-slate-900">{u.title}</p>
                  <span className="text-xs text-slate-400">
                    {p?.name} {a ? `· ${a.unitNumber}` : ""} ·{" "}
                    {new Date(u.createdAt).toLocaleString()}
                  </span>
                </div>
                {u.body ? (
                  <p className="mt-2 text-sm text-slate-600">{u.body}</p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
