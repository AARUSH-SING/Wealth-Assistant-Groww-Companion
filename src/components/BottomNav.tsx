import { NavLink } from "react-router-dom";
import { Home, MessageCircle, PieChart, Activity, Settings } from "lucide-react";

const items = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/portfolio", icon: PieChart, label: "Portfolio" },
  { to: "/chat", icon: MessageCircle, label: "Chat" },
  { to: "/market-mood", icon: Activity, label: "Mood" },
  { to: "/settings", icon: Settings, label: "Profile" },
];

export const BottomNav = () => (
  <nav className="fixed bottom-0 inset-x-0 z-40 mx-auto max-w-md">
    <div className="mx-3 mb-3 rounded-2xl bg-card/90 backdrop-blur-xl border border-border shadow-elevated">
      <ul className="grid grid-cols-5">
        {items.map((it) => (
          <li key={it.to}>
            <NavLink
              to={it.to}
              end={it.to === "/"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2.5 transition-smooth ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <it.icon className={`h-5 w-5 ${isActive ? "scale-110" : ""} transition-transform`} />
                  <span className="text-[10px] font-medium">{it.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  </nav>
);
