"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAppState } from "@/context/AppStateContext";

export function HomeRedirect() {
  const { session, currentUser } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (!session || !currentUser) {
      router.replace("/login");
      return;
    }
    router.replace(currentUser.role === "developer" ? "/developer" : "/buyer");
  }, [session, currentUser, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-500">
      Opening HomePloter…
    </div>
  );
}
