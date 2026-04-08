"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui";
import { RequireRole } from "@/components/RequireRole";
import { useAppState } from "@/context/AppStateContext";

const nav = [
  { href: "/buyer", label: "Dashboard", match: "exact" as const },
  { href: "/buyer/documents", label: "Documents", match: "prefix" as const },
  { href: "/buyer/timeline", label: "Timeline", match: "prefix" as const },
  { href: "/buyer/materials", label: "Selections", match: "prefix" as const },
  { href: "/buyer/updates", label: "Updates", match: "prefix" as const },
];

function navActive(pathname: string, href: string, match: "exact" | "prefix") {
  if (match === "exact") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function BuyerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { logout, currentUser } = useAppState();

  return (
    <RequireRole role="buyer">
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-brand-50/30">
        <header className="border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 pt-8 pb-2">
            <div className="flex justify-center">
              <BrandLogo href="/buyer" size="lg" />
            </div>
          </div>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <nav className="flex flex-wrap gap-1">
              {nav.map((item) => {
                const active = navActive(pathname, item.href, item.match);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                      active
                        ? "bg-brand-100 font-semibold text-brand-900 shadow-sm"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-3">
              <span className="max-w-[160px] truncate text-sm text-slate-600">
                {currentUser?.name}
              </span>
              <Button
                variant="secondary"
                className="!py-2 !text-xs"
                onClick={() => {
                  logout();
                  window.location.href = "/login";
                }}
              >
                Log out
              </Button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
      </div>
    </RequireRole>
  );
}
