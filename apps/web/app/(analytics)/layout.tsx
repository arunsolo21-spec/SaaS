import { ConsoleShell } from "@/components/layout/ConsoleShell";

export default function AnalyticsLayout({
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