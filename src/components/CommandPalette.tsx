"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Search,
  Home,
  Briefcase,
  FolderGit2,
  FileText,
  Mail,
  Check,
  Github,
  Linkedin,
  Sun,
  Moon,
  ExternalLink,
  Code2,
  GitPullRequest,
  Sparkles,
  Layers,
  ArrowRight,
  MessageCircle,
  Terminal,
} from "lucide-react";

interface CommandItem {
  id: string;
  title: string;
  subtitle?: string;
  category: "Navigation" | "Projects" | "Open Source" | "Actions" | "Connect";
  icon: any;
  action: () => void;
  keywords?: string[];
  external?: boolean;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Global keyboard listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const copyEmail = () => {
    navigator.clipboard.writeText("jainprakhar223@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
      setIsOpen(false);
    }, 900);
  };

  const commands: CommandItem[] = useMemo(
    () => [
      // Navigation
      {
        id: "nav-home",
        title: "Home",
        subtitle: "Overview, interactive hero shader, bio & stats",
        category: "Navigation",
        icon: Home,
        keywords: ["hero", "about", "main", "start"],
        action: () => {
          router.push("/");
          setIsOpen(false);
        },
      },
      {
        id: "nav-experience",
        title: "Experience & Journey",
        subtitle: "Internships, CNCF contributions & skills matrix",
        category: "Navigation",
        icon: Briefcase,
        keywords: ["career", "work", "coral", "telecom", "headlamp", "opensre"],
        action: () => {
          router.push("/experience");
          setIsOpen(false);
        },
      },
      {
        id: "nav-projects",
        title: "Projects & Demos",
        subtitle: "Explore all 5 engineering projects with filters",
        category: "Navigation",
        icon: FolderGit2,
        keywords: ["works", "portfolio", "code", "software"],
        action: () => {
          router.push("/projects");
          setIsOpen(false);
        },
      },

      // Projects Direct Jump
      {
        id: "proj-seatsnap",
        title: "SeatSnap",
        subtitle: "Ticket Engine · Redis Lua 5m TTL · BullMQ · PostgreSQL",
        category: "Projects",
        icon: Layers,
        keywords: ["distributed", "tickets", "booking", "concurrency", "redis", "lock"],
        action: () => {
          window.open("https://github.com/PrakharJain345/Seat-Snap", "_blank");
          setIsOpen(false);
        },
        external: true,
      },
      {
        id: "proj-tabmind",
        title: "TabMind",
        subtitle: "GenAI Chrome Extension · Llama 3.1 Groq · Socket.io",
        category: "Projects",
        icon: Sparkles,
        keywords: ["ai", "llama", "groq", "extension", "tabs", "productivity"],
        action: () => {
          window.open("https://github.com/PrakharJain345/Tabmind", "_blank");
          setIsOpen(false);
        },
        external: true,
      },
      {
        id: "proj-fintrack",
        title: "FinTrack",
        subtitle: "Finance Suite · Next.js · Supabase RLS · Optimistic UI",
        category: "Projects",
        icon: Code2,
        keywords: ["finance", "money", "supabase", "postgres", "charts"],
        action: () => {
          window.open("https://github.com/PrakharJain345/Personal-Finance-Tracker", "_blank");
          setIsOpen(false);
        },
        external: true,
      },
      {
        id: "proj-codecollab",
        title: "CodeCollab",
        subtitle: "Real-Time Cloud IDE · Yjs CRDTs · Monaco · WebSockets",
        category: "Projects",
        icon: Code2,
        keywords: ["ide", "editor", "crdt", "monaco", "realtime", "collab"],
        action: () => {
          window.open("https://github.com/PrakharJain345/CodeCollab", "_blank");
          setIsOpen(false);
        },
        external: true,
      },
      {
        id: "proj-planmind",
        title: "PlanMind AI",
        subtitle: "Adaptive Study Planner · Groq LLM · Full-Stack Next.js",
        category: "Projects",
        icon: Sparkles,
        keywords: ["study", "planner", "education", "schedule", "ai"],
        action: () => {
          window.open("https://github.com/PrakharJain345/StudyPlanner", "_blank");
          setIsOpen(false);
        },
        external: true,
      },

      // Open Source
      {
        id: "oss-headlamp",
        title: "Headlamp (Kubernetes SIGs)",
        subtitle: "7 Merged PRs · Drain leak, WebSockets, Windows, OIDC",
        category: "Open Source",
        icon: GitPullRequest,
        keywords: ["cncf", "k8s", "kubernetes", "cloud", "pr", "pull request"],
        action: () => {
          window.open(
            "https://github.com/kubernetes-sigs/headlamp/pulls?q=is%3Apr+author%3APrakharJain345+state%3Aclosed",
            "_blank"
          );
          setIsOpen(false);
        },
        external: true,
      },
      {
        id: "oss-opensre",
        title: "OpenSRE (Tracer-Cloud)",
        subtitle: "6 Merged PRs · REPL hang, incident stream, Grafana config",
        category: "Open Source",
        icon: GitPullRequest,
        keywords: ["sre", "tracer", "cli", "telemetry", "pr"],
        action: () => {
          window.open(
            "https://github.com/Tracer-Cloud/opensre/pulls?q=is%3Apr+author%3APrakharJain345",
            "_blank"
          );
          setIsOpen(false);
        },
        external: true,
      },

      // Actions
      {
        id: "act-resume",
        title: "Download Resume",
        subtitle: "Prakhar_Jain_Resume.pdf (Latest version)",
        category: "Actions",
        icon: FileText,
        keywords: ["cv", "pdf", "hire", "job"],
        action: () => {
          const a = document.createElement("a");
          a.href = "/resume/prakhar-jain-resume.pdf";
          a.download = "Prakhar_Jain_Resume.pdf";
          a.click();
          setIsOpen(false);
        },
      },
      {
        id: "act-email",
        title: copiedEmail ? "Copied to clipboard!" : "Copy Email Address",
        subtitle: "jainprakhar223@gmail.com",
        category: "Actions",
        icon: copiedEmail ? Check : Mail,
        keywords: ["mail", "contact", "message"],
        action: copyEmail,
      },
      {
        id: "act-terminal",
        title: "Open Interactive Terminal",
        subtitle: "Launch developer shell · zsh playground (` or ~)",
        category: "Actions",
        icon: Terminal,
        keywords: ["terminal", "bash", "shell", "cli", "cmd", "console"],
        action: () => {
          setIsOpen(false);
          setTimeout(() => window.dispatchEvent(new Event("open-terminal-drawer")), 100);
        },
      },
      {
        id: "act-theme",
        title: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        subtitle: `Currently using ${theme || "dark"} theme`,
        category: "Actions",
        icon: theme === "dark" ? Sun : Moon,
        keywords: ["theme", "mode", "color", "dark", "light"],
        action: () => {
          setTheme(theme === "dark" ? "light" : "dark");
          setIsOpen(false);
        },
      },

      // Connect
      {
        id: "social-github",
        title: "GitHub Profile",
        subtitle: "github.com/PrakharJain345",
        category: "Connect",
        icon: Github,
        keywords: ["git", "code", "repos"],
        action: () => {
          window.open("https://github.com/PrakharJain345", "_blank");
          setIsOpen(false);
        },
        external: true,
      },
      {
        id: "social-linkedin",
        title: "LinkedIn Profile",
        subtitle: "linkedin.com/in/prakhar-jain18",
        category: "Connect",
        icon: Linkedin,
        keywords: ["network", "profile", "connect"],
        action: () => {
          window.open("https://linkedin.com/in/prakhar-jain18", "_blank");
          setIsOpen(false);
        },
        external: true,
      },
      {
        id: "social-whatsapp",
        title: "WhatsApp Chat",
        subtitle: "+91 9910478932",
        category: "Connect",
        icon: MessageCircle,
        keywords: ["chat", "phone", "whatsapp"],
        action: () => {
          window.open("https://wa.me/919910478932", "_blank");
          setIsOpen(false);
        },
        external: true,
      },
    ],
    [router, theme, setTheme, copiedEmail]
  );

  // Filter commands by search query
  const filteredCommands = useMemo(() => {
    if (!search.trim()) return commands;
    const q = search.toLowerCase().trim();
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle?.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.keywords?.some((k) => k.toLowerCase().includes(q))
    );
  }, [commands, search]);

  // Keyboard navigation inside list
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev === 0 ? Math.max(0, filteredCommands.length - 1) : prev - 1
      );
    } else if (e.key === "Enter" && filteredCommands.length > 0) {
      e.preventDefault();
      const target = filteredCommands[selectedIndex];
      if (target) {
        target.action();
      }
    }
  };

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector<HTMLElement>(`[data-index="${selectedIndex}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] sm:pt-[16vh] px-4 bg-black/40 dark:bg-black/75 backdrop-blur-sm transition-opacity duration-200 animate-in fade-in"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#121214] shadow-2xl backdrop-blur-xl animate-in zoom-in-95 duration-200 text-neutral-900 dark:text-neutral-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-neutral-200/80 dark:border-neutral-800 px-4 py-3.5 bg-white dark:bg-[#121214]">
          <Search className="size-4 text-neutral-400 dark:text-neutral-500 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Type a command, project, or destination..."
            className="w-full bg-transparent text-sm sm:text-base text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none font-sans"
          />
          <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div
          ref={listRef}
          className="max-h-[380px] overflow-y-auto p-2 space-y-1 divide-y-0 scrollbar-hide bg-white dark:bg-[#121214]"
        >
          {filteredCommands.length > 0 ? (
            filteredCommands.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;

              // Check if we should render category header
              const showCategory =
                index === 0 || filteredCommands[index - 1].category !== item.category;

              return (
                <div key={item.id}>
                  {showCategory && (
                    <div className="px-3 pt-3 pb-1 font-mono text-[10px] uppercase tracking-wider font-semibold text-neutral-400 dark:text-neutral-500">
                      {item.category}
                    </div>
                  )}

                  <button
                    data-index={index}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => item.action()}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 ${
                      isSelected
                        ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm"
                        : "text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/70"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`size-7 rounded-lg flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-white/10 dark:bg-black/10 border-transparent text-white dark:text-neutral-900"
                            : "bg-neutral-100 dark:bg-neutral-800/80 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300"
                        }`}
                      >
                        <Icon className="size-3.5" />
                      </div>

                      <div className="min-w-0 truncate">
                        <div className="text-xs sm:text-sm font-semibold truncate flex items-center gap-1.5">
                          <span>{item.title}</span>
                          {item.external && (
                            <ExternalLink
                              className={`size-3 shrink-0 ${
                                isSelected
                                  ? "text-white/70 dark:text-neutral-900/70"
                                  : "text-neutral-400 dark:text-neutral-500"
                              }`}
                            />
                          )}
                        </div>
                        {item.subtitle && (
                          <div
                            className={`text-[11px] truncate font-mono ${
                              isSelected
                                ? "text-neutral-300 dark:text-neutral-600"
                                : "text-neutral-500 dark:text-neutral-400"
                            }`}
                          >
                            {item.subtitle}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-1">
                      {isSelected ? (
                        <kbd className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/20 dark:bg-black/10 text-white dark:text-neutral-900">
                          <span>↵</span>
                        </kbd>
                      ) : (
                        <ArrowRight className="size-3 text-neutral-400 dark:text-neutral-600 opacity-0 group-hover:opacity-100" />
                      )}
                    </div>
                  </button>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm text-neutral-500 dark:text-neutral-400">No commands found for &quot;{search}&quot;</p>
              <p className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                Try searching for projects, resume, theme, or CNCF
              </p>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="border-t border-neutral-200/80 dark:border-neutral-800 px-4 py-2 bg-neutral-50/90 dark:bg-[#161619] flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">↑</kbd>
              <kbd className="px-1 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">↓</kbd> Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">↵</kbd> Select
            </span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">⌘K</kbd> / <kbd className="px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">Ctrl+K</kbd>
          </div>
        </div>
      </div>
    </div>
  );
}
