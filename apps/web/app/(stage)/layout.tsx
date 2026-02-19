import { ConsoleShell } from "@/components/layout/ConsoleShell";

export default function StageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConsoleShell>
      {children}
    </ConsoleShell>
  );
}