import { ConsoleShell } from "@/components/layout/ConsoleShell";

export default function OnboardingLayout({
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