"use client";

import Link from "next/link";
import {
  Badge,
  Button,
  Card,
  PageHeader,
  SectionTitle,
} from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";
import { getMaterialSelectionProgress } from "@/lib/buyer-dashboard";
import { computeConstructionProgress, getCurrentPhaseName } from "@/lib/progress";

export default function BuyerDashboardPage() {
  const { data, currentUser } = useAppState();
  const apt = data.apartments.find((a) => a.id === currentUser?.apartmentId);
  const project = apt
    ? data.projects.find((p) => p.id === apt.projectId)
    : undefined;
  const phases = apt
    ? data.phases.filter((p) => p.projectId === apt.projectId)
    : [];
  const progress = computeConstructionProgress(phases);
  const phaseName = getCurrentPhaseName(phases);
  const firstName = currentUser?.name?.split(/\s+/)[0] ?? "there";

  const latestUpdate = apt
    ? [...data.updates]
        .filter((u) => u.apartmentId === apt.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]
    : undefined;

  const docCount = apt
    ? data.documents.filter((d) => d.apartmentId === apt.id).length
    : 0;

  const mat = apt && project
    ? getMaterialSelectionProgress(data, apt.id, project.id)
    : { complete: 0, total: 0, pct: 0 };

  if (!apt || !project) {
    return (
      <Card>
        <p className="text-slate-600">
          No apartment is linked to this account. Please contact your project team.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-10">
      <PageHeader
        title={`Hello, ${firstName}`}
        description="Everything about your future apartment — progress, documents, and choices — in one place."
      />

      {/* Apartment summary */}
      <section className="space-y-3">
        <SectionTitle>Your apartment</SectionTitle>
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-slate-200/40">
          <div className="border-b border-slate-100 bg-gradient-to-r from-brand-50/80 to-white px-6 py-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-900/80">
                  {project.name}
                </p>
                {project.addressLine ? (
                  <p className="mt-1 text-sm text-slate-600">{project.addressLine}</p>
                ) : null}
                <p className="mt-2 text-sm text-slate-500">{project.location}</p>
              </div>
              <Badge tone="info">Unit {apt.unitNumber}</Badge>
            </div>
          </div>
          <div className="grid gap-6 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Layout
              </p>
              <p className="mt-1 text-base font-semibold text-slate-900">{apt.type}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Net area
              </p>
              <p className="mt-1 text-base font-semibold tabular-nums text-slate-900">
                {apt.squareMeters} m²
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Current phase
              </p>
              <p className="mt-1 text-base font-semibold text-slate-900">{phaseName}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Your documents
              </p>
              <p className="mt-1 text-base font-semibold tabular-nums text-slate-900">
                {docCount} files
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="space-y-3">
        <SectionTitle>Construction progress</SectionTitle>
        <Card className="border-brand-100/80 bg-white">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-600">
                Overall progress is based on the status of each phase on site. This is
                indicative — your project manager remains the source of detail.
              </p>
              <p className="mt-3 text-sm font-medium text-slate-800">
                Active phase: <span className="text-brand-800">{phaseName}</span>
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start sm:items-end">
              <span className="text-4xl font-bold tabular-nums tracking-tight text-brand-700">
                {progress}%
              </span>
              <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Overall
              </span>
            </div>
          </div>
          <div className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </Card>
      </section>

      {/* Latest update */}
      <section className="space-y-3">
        <SectionTitle>Latest from your project team</SectionTitle>
        {latestUpdate ? (
          <Card className="border-l-4 border-l-brand-500 bg-slate-50/50">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <time dateTime={latestUpdate.createdAt}>
                {new Date(latestUpdate.createdAt).toLocaleDateString("hr-HR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </div>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">
              {latestUpdate.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
              {latestUpdate.body}
            </p>
            <Link
              href="/buyer/updates"
              className="mt-4 inline-flex rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              All updates
            </Link>
          </Card>
        ) : (
          <Card>
            <p className="text-sm text-slate-600">No updates yet.</p>
          </Card>
        )}
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="space-y-3">
          <SectionTitle>Selections status</SectionTitle>
          <Card>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-3xl font-bold tabular-nums text-slate-900">
                  {mat.complete}/{mat.total}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Categories with a saved choice
                </p>
              </div>
              <Badge tone={mat.pct === 100 ? "success" : "warning"}>
                {mat.pct === 100 ? "All set" : `${mat.pct}% complete`}
              </Badge>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-brand-500"
                style={{ width: `${mat.pct}%` }}
              />
            </div>
            <Link href="/buyer/materials" className="mt-5 inline-block">
              <Button variant="secondary" className="w-full sm:w-auto">
                {mat.pct === 100 ? "Review selections" : "Continue selections"}
              </Button>
            </Link>
          </Card>
        </section>

        <section className="space-y-3">
          <SectionTitle>Quick access</SectionTitle>
          <Card className="flex flex-col gap-3">
            <Link
              href="/buyer/documents"
              className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-900 transition hover:border-brand-200 hover:bg-brand-50/50"
            >
              <span>Documents & plans</span>
              <span className="text-slate-400">→</span>
            </Link>
            <Link
              href="/buyer/timeline"
              className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-900 transition hover:border-brand-200 hover:bg-brand-50/50"
            >
              <span>Construction timeline</span>
              <span className="text-slate-400">→</span>
            </Link>
            <Link
              href="/buyer/materials"
              className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-900 transition hover:border-brand-200 hover:bg-brand-50/50"
            >
              <span>Finishes & materials</span>
              <span className="text-slate-400">→</span>
            </Link>
          </Card>
        </section>
      </div>
    </div>
  );
}
