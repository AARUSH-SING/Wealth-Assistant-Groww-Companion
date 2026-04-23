import { useUserStore } from "@/store/useUserStore";
import { ThemeToggle } from "./ThemeToggle";
import { Bell } from "lucide-react";

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export const Header = ({ title, subtitle }: HeaderProps) => {
  const user = useUserStore((s) => s.user);
  const hour = new Date().getHours();
  const part = hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";

  return (
    <header className="flex items-center justify-between px-5 pt-6 pb-3">
      <div>
        <p className="text-xs font-medium text-muted-foreground tracking-wide">
          {subtitle ?? `Good ${part}`}
        </p>
        <h1 className="font-display text-xl font-semibold text-foreground mt-0.5">
          {title ?? user.name}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button aria-label="Notifications" className="h-10 w-10 grid place-items-center rounded-full bg-secondary hover:bg-accent transition-smooth">
          <Bell className="h-4 w-4 text-foreground" />
        </button>
      </div>
    </header>
  );
};
