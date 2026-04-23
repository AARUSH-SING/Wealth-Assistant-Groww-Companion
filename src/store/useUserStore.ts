import { create } from "zustand";
import { mockRiskProfile, mockUser } from "@/lib/mockData";
import type { UserProfile, UserRiskProfile } from "@/lib/types";

interface UserState {
  user: UserProfile;
  risk: UserRiskProfile;
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
  toggleTheme: () => void;
  updateRisk: (patch: Partial<UserRiskProfile>) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: mockUser,
  risk: mockRiskProfile,
  theme: (typeof window !== "undefined" && localStorage.getItem("theme") as "light" | "dark") || "light",
  setTheme: (t) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", t);
      document.documentElement.classList.toggle("dark", t === "dark");
    }
    set({ theme: t });
  },
  toggleTheme: () =>
    set((s) => {
      const next = s.theme === "light" ? "dark" : "light";
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", next);
        document.documentElement.classList.toggle("dark", next === "dark");
      }
      return { theme: next };
    }),
  updateRisk: (patch) => set((s) => ({ risk: { ...s.risk, ...patch } })),
}));
