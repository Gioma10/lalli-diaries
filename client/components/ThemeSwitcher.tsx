"use client";

import { Button, Glass } from "glisse";
import { useTheme, type Theme } from "@/components/ThemeProvider";

const themes: {
  value: Theme;
  color: string;
  label: string;
}[] = [
  { value: "red", color: "#d45b5b", label: "Red" },
  { value: "sage", color: "#9caf91", label: "Sage" },
  { value: "purple", color: "#a78bca", label: "Purple" },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <Glass
      interactive
      className="flex w-fit items-center gap-2 rounded-full p-2"
    >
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
            className={`!h-7 !w-7 !min-w-7 !rounded-full !p-0 ${
              selected ? "!ring-2  !ring-offset-2 !ring-offset-transparent" : ""
            }`}
            icon={
              <span
                className="block h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
            }
          />
        );
      })}
    </Glass>
  );
}
