"use client";

import { FormEvent, useMemo, useState } from "react";
import { Button, Card, Input, PageHeader, SectionTitle } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";

export default function DeveloperMaterialsPage() {
  const { data, dispatch } = useAppState();
  const project = data.projects[0];
  const categories = useMemo(
    () =>
      data.materialCategories
        .filter((c) => c.projectId === project.id)
        .sort((a, b) => a.order - b.order),
    [data.materialCategories, project.id]
  );

  const [newCategoryName, setNewCategoryName] = useState("");
  const [optCategoryId, setOptCategoryId] = useState(categories[0]?.id ?? "");
  const [optLabel, setOptLabel] = useState("");
  const [optDesc, setOptDesc] = useState("");

  function addCategory(e: FormEvent) {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    dispatch({
      type: "ADD_MATERIAL_CATEGORY",
      projectId: project.id,
      name: newCategoryName.trim(),
    });
    setNewCategoryName("");
  }

  function addOption(e: FormEvent) {
    e.preventDefault();
    const cid = optCategoryId || categories[0]?.id;
    if (!cid || !optLabel.trim()) return;
    dispatch({
      type: "ADD_MATERIAL_OPTION",
      categoryId: cid,
      label: optLabel.trim(),
      description: optDesc.trim() || undefined,
    });
    setOptLabel("");
    setOptDesc("");
  }

  return (
    <div className="space-y-10">
      <PageHeader
        title="Selections"
        description="Define finish categories and options buyers choose from — one selection per category per unit."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <SectionTitle>New category</SectionTitle>
          <h2 className="mt-2 text-sm font-semibold text-slate-900">Add a category</h2>
          <form onSubmit={addCategory} className="mt-4 space-y-3">
            <Input
              label="Category name"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="e.g. Sanitary ware"
            />
            <Button type="submit">Add category</Button>
          </form>
        </Card>
        <Card>
          <SectionTitle>New option</SectionTitle>
          <h2 className="mt-2 text-sm font-semibold text-slate-900">Add an option</h2>
          <form onSubmit={addOption} className="mt-4 space-y-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase text-slate-500">
                Category
              </label>
              <select
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                value={optCategoryId || categories[0]?.id}
                onChange={(e) => setOptCategoryId(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <Input
              label="Option label"
              value={optLabel}
              onChange={(e) => setOptLabel(e.target.value)}
              placeholder="e.g. Oak — Natural oiled"
              required
            />
            <Input
              label="Description (optional)"
              value={optDesc}
              onChange={(e) => setOptDesc(e.target.value)}
            />
            <Button type="submit">Add option</Button>
          </form>
        </Card>
      </div>

      <div className="space-y-4">
        {categories.map((c) => {
          const options = data.materialOptions.filter((o) => o.categoryId === c.id);
          return (
            <Card key={c.id}>
              <h2 className="font-semibold text-slate-900">{c.name}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {options.length === 0 ? (
                  <li className="text-slate-500">No options yet.</li>
                ) : (
                  options.map((o) => (
                    <li
                      key={o.id}
                      className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2"
                    >
                      <span className="font-medium text-slate-800">{o.label}</span>
                      {o.description ? (
                        <span className="mt-0.5 block text-slate-600">{o.description}</span>
                      ) : null}
                    </li>
                  ))
                )}
              </ul>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
