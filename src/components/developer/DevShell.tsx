"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui";
import { RequireRole } from "@/components/RequireRole";
import { useAppState } from "@/context/AppStateContext";

const nav = [
  { href: "/developer", label: "Dashboard", match: "exact" as const },
  { href: "/developer/buyers", label: "Buyers", match: "prefix" as const },
  { href: "/developer/apartments", label: "Apartments", match: "prefix" as const },
  { href: "/developer/documents", label: "Documents", match: "prefix" as const },
  { href: "/developer/timeline", label: "Timeline", match: "prefix" as const },
  { href: "/developer/materials", label: "Selections", match: "prefix" as const },
  { href: "/developer/updates", label: "Updates", match: "prefix" as const },
];

function navActive(pathname: string, href: string, match: "exact" | "prefix") {
  if (match === "exact") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DevShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { logout, currentUser } = useAppState();

  return (
    <RequireRole role="developer">
      <div className="min-h-screen bg-slate-50/90 lg:flex">
        <aside className="border-b border-slate-200 bg-white lg:w-56 lg:flex-shrink-0 lg:border-b-0 lg:border-r lg:border-slate-200/90">
          <div className="flex flex-col gap-6 p-4 lg:min-h-screen">
            <div className="flex justify-center pt-2 lg:pt-4">
              <BrandLogo href="/developer" size="lg" />
            </div>
            <nav className="flex flex-wrap gap-1 lg:flex-col lg:gap-0.5">
              {nav.map((item) => {
                const active = navActive(pathname, item.href, item.match);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-brand-50 font-semibold text-brand-900 shadow-sm"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-auto hidden lg:block">
              <p className="truncate text-center text-xs text-slate-500">
                {currentUser?.email}
              </p>
              <Button
                variant="ghost"
                className="mt-2 w-full justify-center px-3 text-slate-600"
                onClick={() => {
                  logout();
                  window.location.href = "/login";
                }}
              >
                Log out
              </Button>
            </div>
          </div>
        </aside>
        <main className="flex-1 p-6 lg:p-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
        <div className="border-t border-slate-200 bg-white p-4 lg:hidden">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => {
              logout();
              window.location.href = "/login";
            }}
          >
            Log out
          </Button>
        </div>
      </div>
    </RequireRole>
  );
}
