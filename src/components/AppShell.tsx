import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface AppShellProps {
  children: ReactNode;
}

export const AppShell = ({ children }: AppShellProps) => (
  <div className="min-h-screen bg-background">
    <div className="mx-auto max-w-md min-h-screen pb-24 relative">
      {children}
      <BottomNav />
    </div>
  </div>
);
