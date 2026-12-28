"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { IconAction } from "@/components/icon-action";
import { useHydrated } from "@/hooks/use-hydrated";

const THEME_OPTIONS = [
  { id: "light", label: "Light theme", icon: Sun },
  { id: "dark", label: "Dark theme", icon: Moon },
  { id: "system", label: "System theme", icon: Monitor },
];

export function ThemeToggle() {
  const hydrated = useHydrated();
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme"
      className="flex items-center gap-1 rounded-full bg-muted p-1"
    >
      {THEME_OPTIONS.map(({ id, label, icon: Icon }) => {
        const isActive = hydrated && theme === id;
        return (
          <IconAction
            key={id}
            label={label}
            size="icon-sm"
            variant={isActive ? "default" : "ghost"}
            aria-pressed={isActive}
            onClick={() => setTheme(id)}
          >
            <Icon aria-hidden="true" />
          </IconAction>
        );
      })}
    </div>
  );
}
