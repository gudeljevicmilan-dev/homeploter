"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAppState } from "@/context/AppStateContext";
import type { UserRole } from "@/lib/types";

export function RequireRole({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const { currentUser, session } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (!session) {
      router.replace("/login");
      return;
    }
    if (!currentUser || currentUser.role !== role) {
      router.replace(currentUser?.role === "developer" ? "/developer" : "/buyer");
    }
  }, [session, currentUser, role, router]);

  if (!session || !currentUser || currentUser.role !== role) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-slate-500">
        Loading…
      </div>
    );
  }

  return <>{children}</>;
}
