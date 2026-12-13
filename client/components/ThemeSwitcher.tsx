"use client";

import { SegmentedControl } from "glisse";
import { useTheme, type Theme } from "@/components/ThemeProvider";

const themes: {
  value: Theme;
  label: React.ReactNode;
}[] = [
  {
    value: "red",
    label: (
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#d45b5b]" />
        <span className="hidden sm:inline">Red</span>
      </span>
    ),
  },
  {
    value: "sage",
    label: (
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#9caf91]" />
        <span className="hidden sm:inline">Sage</span>
      </span>
    ),
  },
  {
    value: "purple",
    label: (
      <span className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#a78bca]" />
        <span className="hidden sm:inline">Purple</span>
      </span>
    ),
  },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <SegmentedControl
      aria-label="Choose color palette"
      items={themes}
      value={theme}
      onValueChange={(value) => setTheme(value as Theme)}
      size="md"
    />
  );
}
