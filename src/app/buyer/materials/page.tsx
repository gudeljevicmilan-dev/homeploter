"use client";

import { useMemo, useState } from "react";
import { Card, PageHeader } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";

export default function BuyerMaterialsPage() {
  const { data, dispatch, currentUser } = useAppState();
  const apt = data.apartments.find((a) => a.id === currentUser?.apartmentId);
  const projectId = apt?.projectId;
  const [savedFlash, setSavedFlash] = useState(false);

  const categories = useMemo(() => {
    if (!projectId) return [];
    return data.materialCategories
      .filter((c) => c.projectId === projectId)
      .sort((a, b) => a.order - b.order);
  }, [data.materialCategories, projectId]);

  const selectionFor = (categoryId: string) =>
    data.buyerSelections.find(
      (s) => s.apartmentId === apt?.id && s.categoryId === categoryId
    )?.optionId;

  function selectOption(categoryId: string, optionId: string) {
    if (!apt) return;
    dispatch({
      type: "SET_BUYER_SELECTION",
      apartmentId: apt.id,
      categoryId,
      optionId,
    });
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2000);
  }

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
        title="Selections"
        description={`Choose one option per category. Changes save automatically for unit ${apt.unitNumber}.`}
        action={
          savedFlash ? (
            <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-sm font-medium text-emerald-800">
              Saved
            </span>
          ) : null
        }
      />

      <div className="space-y-6">
        {categories.map((cat) => {
          const options = data.materialOptions.filter((o) => o.categoryId === cat.id);
          const selected = selectionFor(cat.id);
          return (
            <Card key={cat.id}>
              <h2 className="font-semibold text-slate-900">{cat.name}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {options.map((o) => {
                  const isSelected = selected === o.id;
                  return (
                    <label
                      key={o.id}
                      className={`flex cursor-pointer flex-col rounded-xl border p-4 transition ${
                        isSelected
                          ? "border-brand-500 bg-brand-50/80 ring-1 ring-brand-500"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name={cat.id}
                          checked={isSelected}
                          onChange={() => selectOption(cat.id, o.id)}
                          className="mt-1"
                        />
                        <div>
                          <span className="font-medium text-slate-900">{o.label}</span>
                          {o.description ? (
                            <p className="mt-1 text-sm text-slate-600">{o.description}</p>
                          ) : null}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
              {options.length === 0 ? (
                <p className="mt-2 text-sm text-slate-500">No options defined yet.</p>
              ) : null}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
