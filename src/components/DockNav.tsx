"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Briefcase, FolderGit2, Command, Terminal } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function DockNav() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Experience", href: "/experience", icon: Briefcase },
    { label: "Projects", href: "/projects", icon: FolderGit2 },
  ];

  return (
    <div className="fixed inset-x-0 bottom-3 z-50 pointer-events-none flex justify-center">
      <nav className="relative flex h-14 w-fit items-center justify-center gap-1.5 sm:gap-2 overflow-visible rounded-full bg-background/85 px-4 py-2 border border-border shadow-dock backdrop-blur-2xl pointer-events-auto transition-all duration-300 ease-out">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <div key={item.href} className="flex items-center">
              {idx === 1 && (
                <div className="my-auto mr-1.5 sm:mr-2 h-6 w-px shrink-0 bg-muted-foreground/20" />
              )}
              <div className="relative group flex items-center justify-center">
                {/* Tooltip */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none z-50 opacity-0 translate-y-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out flex flex-col items-center">
                  <div className="rounded-full bg-background dark:bg-neutral-800 border border-border px-3 py-1 font-mono text-xs font-semibold tracking-wider text-foreground shadow-lg backdrop-blur-md whitespace-nowrap">
                    {item.label}
                  </div>
                  <div className="-mt-1 h-2 w-2 rotate-45 bg-background dark:bg-neutral-800 border-r border-b border-border" />
                </div>

                <Link
                  href={item.href}
                  className={`flex size-10 hover:size-12 items-center justify-center rounded-full transition-all duration-200 ease-out active:scale-95 ${
                    isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                  aria-label={item.label}
                >
                  <Icon
                    className={`size-5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.15] ${
                      isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  />
                </Link>
              </div>
            </div>
          );
        })}

        <div className="my-auto h-6 w-px shrink-0 bg-muted-foreground/20" />

        {/* Command Palette Trigger */}
        <div className="relative group flex items-center justify-center">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none z-50 opacity-0 translate-y-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out flex flex-col items-center">
            <div className="rounded-full bg-background dark:bg-neutral-800 border border-border px-3 py-1 font-mono text-xs font-semibold tracking-wider text-foreground shadow-lg backdrop-blur-md whitespace-nowrap">
              Search (⌘K)
            </div>
            <div className="-mt-1 h-2 w-2 rotate-45 bg-background dark:bg-neutral-800 border-r border-b border-border" />
          </div>

          <button
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="flex size-10 hover:size-12 items-center justify-center rounded-full text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200 ease-out active:scale-95"
            aria-label="Open Command Menu"
          >
            <Command className="size-[18px] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.15] text-muted-foreground group-hover:text-foreground" />
          </button>
        </div>

        {/* Terminal Drawer Trigger */}
        <div className="relative group flex items-center justify-center">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none z-50 opacity-0 translate-y-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out flex flex-col items-center">
            <div className="rounded-full bg-background dark:bg-neutral-800 border border-border px-3 py-1 font-mono text-xs font-semibold tracking-wider text-foreground shadow-lg backdrop-blur-md whitespace-nowrap">
              Terminal (~)
            </div>
            <div className="-mt-1 h-2 w-2 rotate-45 bg-background dark:bg-neutral-800 border-r border-b border-border" />
          </div>

          <button
            onClick={() => window.dispatchEvent(new Event("open-terminal-drawer"))}
            className="flex size-10 hover:size-12 items-center justify-center rounded-full text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200 ease-out active:scale-95"
            aria-label="Open Terminal Drawer"
          >
            <Terminal className="size-[18px] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.15] text-muted-foreground group-hover:text-foreground" />
          </button>
        </div>

        <div className="relative group flex items-center justify-center">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none z-50 opacity-0 translate-y-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out flex flex-col items-center">
            <div className="rounded-full bg-background dark:bg-neutral-800 border border-border px-3 py-1 font-mono text-xs font-semibold tracking-wider text-foreground shadow-lg backdrop-blur-md whitespace-nowrap">
              Theme
            </div>
            <div className="-mt-1 h-2 w-2 rotate-45 bg-background dark:bg-neutral-800 border-r border-b border-border" />
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}
