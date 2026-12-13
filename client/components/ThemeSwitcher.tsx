"use client";

import { Button, TabBar } from "glisse";
import { useTheme, type Theme } from "@/components/ThemeProvider";

const themes = [
  { value: "red", color: "#d45b5b", label: "Red" },
  { value: "sage", color: "#9caf91", label: "Sage" },
  { value: "purple", color: "#a78bca", label: "Purple" },
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const items = themes.map((item) => ({
    value: item.value,
    label: (
      <span
        className="block h-3 w-3 rounded-full"
        style={{ backgroundColor: item.color }}
      />
    ),
  }));

  return (
    <>
      {/* Desktop */}
      <div className="hidden sm:block">
        <TabBar
          aria-label="Scegli palette"
          items={items}
          value={theme}
          onValueChange={(value) => setTheme(value as Theme)}
        />
      </div>

      {/* Mobile */}
      <div className="flex items-center gap-2 sm:hidden">
        {themes.map((item) => {
          const selected = theme === item.value;

          return (
            <Button
              key={item.value}
              variant="glass"
              size="sm"
              aria-label={`Tema ${item.label}`}
              aria-pressed={selected}
              onClick={() => setTheme(item.value)}
              className={`!h-8 !w-8 !min-w-8 !rounded-full !p-0 transition-all ${
                selected
                  ? "scale-110 shadow-[0_0_10px_2px_var(--theme-color)]"
                  : "opacity-65"
              }`}
              style={{ "--theme-color": item.color } as React.CSSProperties}
              icon={
                <span
                  className="block h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              }
            />
          );
        })}
      </div>
    </>
  );
}
