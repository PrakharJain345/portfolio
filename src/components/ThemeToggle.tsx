"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="size-5" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex size-10 hover:size-12 items-center cursor-pointer justify-center rounded-full text-muted-foreground transition-all duration-200 ease-out hover:bg-muted/80 hover:text-foreground active:scale-95"
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun className="size-5 text-foreground transition-transform duration-200 group-hover:scale-110" />
      ) : (
        <Moon className="size-5 text-foreground transition-transform duration-200 group-hover:scale-110" />
      )}
    </button>
  );
}
