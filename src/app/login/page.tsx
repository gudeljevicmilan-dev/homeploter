"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button, Card, Input } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";

export default function LoginPage() {
  const { login, session, currentUser } = useAppState();
  const router = useRouter();
  const [email, setEmail] = useState("developer@homeploter.local");
  const [password, setPassword] = useState("demo");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (session && currentUser) {
      router.replace(
        currentUser.role === "developer" ? "/developer" : "/buyer"
      );
    }
  }, [session, currentUser, router]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const r = login(email, password);
    if (!r.ok) {
      setError(r.error ?? "Login failed");
      return;
    }
    const role =
      email.trim().toLowerCase() === "developer@homeploter.local"
        ? "developer"
        : "buyer";
    router.replace(role === "developer" ? "/developer" : "/buyer");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-50 px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <BrandLogo href="/login" size="lg" />
        </div>
        <Card>
          <h1 className="text-xl font-semibold text-slate-900">Sign in</h1>
          <p className="mt-1 text-sm text-slate-600">
            Mock login for MVP demo. Password for all accounts:{" "}
            <code className="rounded bg-slate-100 px-1">demo</code>
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error ? (
              <p className="text-sm text-red-600" role="alert">
                {error}
              </p>
            ) : null}
            <Button type="submit" className="w-full">
              Continue
            </Button>
          </form>
          <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <p className="font-medium text-slate-700">Demo accounts</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>
                Developer:{" "}
                <code className="rounded bg-slate-100 px-1">
                  developer@homeploter.local
                </code>
              </li>
              <li>
                Buyer (Ana Kovač):{" "}
                <code className="rounded bg-slate-100 px-1">ana@example.com</code>
              </li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
