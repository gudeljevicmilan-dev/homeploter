import { DevShell } from "@/components/developer/DevShell";

export default function DeveloperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DevShell>{children}</DevShell>;
}
