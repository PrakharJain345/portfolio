"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github, Search, X, Sparkles, Terminal } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import RevealOnScroll from "@/components/RevealOnScroll";

interface ProjectItem {
  name: string;
  category: string;
  filterTags: string[];
  period: string;
  tagline: string;
  tech: string[];
  points: string[];
  github: string;
}

export default function ProjectsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const projects: ProjectItem[] = [
    {
      name: "SeatSnap",
      category: "Distributed Systems & High Concurrency",
      filterTags: ["distributed", "fullstack"],
      period: "Apr 2026",
      tagline: "High-Concurrency Ticket Booking Engine with Zero Double-Booking Guarantee",
      tech: [
        "Node.js",
        "Express",
        "TypeScript",
        "PostgreSQL",
        "Redis 7 (Lua)",
        "BullMQ",
        "React 18",
        "Docker",
        "HMAC-SHA256",
      ],
      points: [
        "Engineered a zero double-booking reservation engine under extreme flash-sale concurrency using atomic Redis Lua scripts with 5-minute TTL locks, backed by PostgreSQL partial unique constraints (uq_active_seat).",
        "Architected an event-driven microservices ecosystem (API Gateway, Booking Core, Payment Service, Notification Service) with BullMQ on Redis for asynchronous webhook processing and payment idempotency.",
        "Designed an interactive 3D stadium amphitheater seat picker with live camera pitch/zoom controls, color-coded pricing tiers, and 3-second stateless status polling.",
        "Implemented an automated 30-second hold-expiry sweeper job and generated cryptographically signed HMAC-SHA256 QR passes with atomic gate check-in verification.",
      ],
      github: "https://github.com/PrakharJain345/Seat-Snap",
    },
    {
      name: "TabMind",
      category: "GenAI & Productivity Tool",
      filterTags: ["genai", "fullstack"],
      period: "Mar 2026",
      tagline: "AI-Powered Browsing-Intent Classifier & Productivity Dashboard",
      tech: [
        "Llama 3.1",
        "Groq API",
        "Prompt Design",
        "React.js",
        "MERN Stack",
        "Chrome Extension",
        "Shadow DOM",
        "Socket.io",
        "Tailwind CSS",
        "Recharts",
      ],
      points: [
        "Built an AI-powered browsing-intent classifier integrating Llama 3.1 via Groq API for near real-time categorization, using custom prompt design for consistent intent labels.",
        "Developed a React-based Chrome Extension and dashboard using the MERN stack, Shadow DOM overlays, Socket.io, and MongoDB to capture and synchronize real-time browsing activity.",
        "Built a responsive Tailwind CSS dashboard with Recharts to visualize productivity trends and generate weekly focus insights from AI-categorized data.",
      ],
      github: "https://github.com/PrakharJain345/Tabmind",
    },
    {
      name: "FinTrack",
      category: "Full-Stack FinTech Suite",
      filterTags: ["fullstack"],
      period: "May 2026",
      tagline: "Personal Finance Tracker with Optimistic UI & Row Level Security",
      tech: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Row Level Security",
        "Tailwind CSS",
        "Recharts",
      ],
      points: [
        "Developed a responsive web application using Next.js, TypeScript, Tailwind CSS, and Recharts for tracking income, expenses, budgets, and category-wise spending.",
        "Implemented full CRUD functionality and multi-criteria filtering by keyword, transaction type, category, and date range for efficient expense management.",
        "Engineered an Optimistic UI workflow for instant updates across charts and tables, backed by Supabase (PostgreSQL) with Row Level Security.",
      ],
      github: "https://github.com/PrakharJain345/Personal-Finance-Tracker",
    },
    {
      name: "PlanMind AI",
      category: "Adaptive Systems & Constraint Solvers",
      filterTags: ["distributed", "genai", "fullstack"],
      period: "Oct 2026",
      tagline: "Adaptive University Study Planner & Deterministic Timetable Engine with Automated Buffer Recovery",
      tech: [
        "TypeScript",
        "React 18",
        "Vite",
        "Node.js",
        "Express",
        "Zod",
        "Deterministic Algorithms",
        "Tailwind CSS",
        "npm workspaces",
      ],
      points: [
        "Architected an npm workspaces monorepo decoupling an Express REST API, React 18 + Vite client, shared Zod domain contracts, and a pure TypeScript deterministic scheduling engine.",
        "Engineered a constraint-solver timetable algorithm matching study allocations against student availability windows using energy-curve heuristics and subject interleaving to prevent cognitive fatigue.",
        "Eliminated the calendar 'cascade failure problem' with automated dynamic buffer recovery (15–20% capacity reservation) and 1-click re-planning that redistributes missed hours with zero deadline slips.",
        "Integrated LLM curriculum synthesis to extract topics with difficulty calibrations (1–5), spaced revision schedules (+1, +3, +7 days), and interactive Pomodoro focus sessions with duration logging.",
      ],
      github: "https://github.com/PrakharJain345/StudyPlanner",
    },
    {
      name: "CodeCollab",
      category: "Distributed Real-Time System",
      filterTags: ["distributed", "fullstack"],
      period: "Feb 2026",
      tagline: "Real-Time Collaborative Cloud IDE with CRDTs & Video Conference",
      tech: [
        "React.js",
        "Node.js",
        "WebSockets",
        "Yjs (CRDTs)",
        "Monaco Editor",
        "MongoDB",
        "JWT",
        "Jitsi Meet",
      ],
      points: [
        "Developed a real-time collaborative IDE using React.js, Node.js, WebSockets, and Yjs (CRDTs), enabling conflict-free concurrent editing and terminal streaming.",
        "Implemented JWT-based room access control for secure, isolated coding sessions, with a Node.js/Express backend and MongoDB for persistent session management.",
        "Integrated Jitsi video conferencing, team chat, and an interactive whiteboard into a unified workspace for collaborative coding sessions.",
      ],
      github: "https://github.com/PrakharJain345/CodeCollab",
    },
  ];

  const ossItems = [
    {
      title: "Kubernetes SIGs / Headlamp (CNCF)",
      desc: "7 merged pull requests upstream in the Kubernetes SIGs ecosystem. Resolved Node Details drain polling memory leak, strengthened WebSocket multiplexer stability, handled Windows path differences & tests, added OIDCAuth unit test coverage, and enabled plugin accessibility E2E tests.",
      prs: [
        { label: "#6268", title: "frontend: oidcauth: Add unit tests for OIDCAuth component", url: "https://github.com/kubernetes-sigs/headlamp/pull/6268" },
        { label: "#6213", title: "e2e-tests: pluginSetting: Enable accessibility checks", url: "https://github.com/kubernetes-sigs/headlamp/pull/6213" },
        { label: "#5710", title: "frontend: NodeDetails: Fix drain status polling leak", url: "https://github.com/kubernetes-sigs/headlamp/pull/5710" },
        { label: "#5343", title: "multiplexer: Improve WebSocket stability", url: "https://github.com/kubernetes-sigs/headlamp/pull/5343" },
        { label: "#5341", title: "backend: spa: Fix Windows path handling using path.Join", url: "https://github.com/kubernetes-sigs/headlamp/pull/5341" },
        { label: "#5340", title: "backend: Fix Windows test failures and update Kubeconfig signatures", url: "https://github.com/kubernetes-sigs/headlamp/pull/5340" },
        { label: "#5339", title: "frontend: Home/Chooser: Fix hooks and accessibility issues", url: "https://github.com/kubernetes-sigs/headlamp/pull/5339" },
      ],
      link: "https://github.com/kubernetes-sigs/headlamp",
    },
    {
      title: "Tracer-Cloud / OpenSRE",
      desc: "6 merged pull requests in the OpenSRE distributed reliability framework. Fixed REPL /remote command hang in scripted/non-TTY environments, corrected Hermes CLI command help, revamped incident-first stream rendering, and added unit tests for Grafana config normalization & server helpers.",
      prs: [
        { label: "#2722", title: "Fix: REPL /remote command hang in scripted/non-TTY environment", url: "https://github.com/Tracer-Cloud/opensre/pull/2722" },
        { label: "#2429", title: "Fix bare hermes command help", url: "https://github.com/Tracer-Cloud/opensre/pull/2429" },
        { label: "#1415", title: "feat(cli): restructure remote stream renderer around incident-first UX", url: "https://github.com/Tracer-Cloud/opensre/pull/1415" },
        { label: "#1186", title: "test: add direct unit tests for grafana config normalization and auth", url: "https://github.com/Tracer-Cloud/opensre/pull/1186" },
        { label: "#1158", title: "test: add _id_to_iso helper coverage in remote server tests", url: "https://github.com/Tracer-Cloud/opensre/pull/1158" },
        { label: "#1152", title: "docs: add troubleshooting block to quickstart", url: "https://github.com/Tracer-Cloud/opensre/pull/1152" },
      ],
      link: "https://github.com/Tracer-Cloud/opensre",
    },
  ];

  const filterTabs = [
    { id: "all", label: "All Projects", count: projects.length },
    { id: "distributed", label: "Distributed & Systems", count: 3 },
    { id: "genai", label: "GenAI & LLMs", count: 2 },
    { id: "fullstack", label: "Full-Stack Web", count: 5 },
    { id: "oss", label: "Open Source (13 PRs)", count: 13 },
  ];

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "oss") return [];

    return projects.filter((proj) => {
      const matchesFilter =
        selectedFilter === "all" || proj.filterTags.includes(selectedFilter);

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesFilter;

      const matchesSearch =
        proj.name.toLowerCase().includes(q) ||
        proj.tagline.toLowerCase().includes(q) ||
        proj.category.toLowerCase().includes(q) ||
        proj.tech.some((t) => t.toLowerCase().includes(q)) ||
        proj.points.some((p) => p.toLowerCase().includes(q));

      return matchesFilter && matchesSearch;
    });
  }, [projects, selectedFilter, searchQuery]);

  return (
    <div className="w-full px-6 md:px-20 py-16 md:py-24 pb-36 max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <RevealOnScroll variant="fade-up">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors group mb-8"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            Selected Projects
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl">
            A showcase of full-stack applications, high-concurrency distributed engines, LLM-powered tools, and cloud-native open source contributions.
          </p>
        </div>
      </RevealOnScroll>

      {/* Filter & Search Bar */}
      <RevealOnScroll variant="fade-up" delay={100}>
        <div className="space-y-4 pt-2">
          {/* Search input */}
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, tech, or concept (e.g. Redis, CRDT, Llama)..."
              className="w-full pl-10 pr-9 py-2 rounded-full border border-border bg-muted/20 focus:bg-background text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-1 focus:ring-foreground transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const isActive = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 active:scale-95 ${
                    isActive
                      ? "bg-foreground text-background font-semibold shadow-sm"
                      : "border border-border bg-muted/20 hover:bg-muted/50 text-foreground/80 hover:text-foreground"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-background/20 text-background"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Status indicator */}
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground pt-1">
            {selectedFilter === "oss" ? (
              <span>Displaying 13 merged PRs across 2 open-source ecosystems</span>
            ) : (
              <span>
                Showing {filteredProjects.length} of {projects.length} project
                {filteredProjects.length !== 1 ? "s" : ""}
                {searchQuery ? ` matching "${searchQuery}"` : ""}
              </span>
            )}
            {(selectedFilter !== "all" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedFilter("all");
                  setSearchQuery("");
                }}
                className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
              >
                Reset all filters
              </button>
            )}
          </div>
        </div>
      </RevealOnScroll>

      {/* Projects List */}
      {selectedFilter !== "oss" && (
        <div className="space-y-10">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((proj) => (
              <SpotlightCard
                key={proj.name}
                innerClassName="p-6 sm:p-8 space-y-6"
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                        {proj.name}
                      </h2>
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full border border-border bg-background text-muted-foreground">
                        {proj.category}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {proj.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-foreground/85">
                      {proj.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background/80 hover:bg-foreground hover:text-background hover:scale-105 active:scale-95 font-mono text-xs text-foreground transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm hover:shadow-md"
                    >
                      <Github className="size-4" />
                      Source Code
                      <ArrowUpRight className="size-3 text-muted-foreground transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:text-background group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5 text-sm text-foreground/80 leading-relaxed">
                  {proj.points.map((pt, i) => (
                    <li key={i} className="flex gap-2.5 items-start">
                      <span className="text-muted-foreground mt-0.5 select-none font-mono">
                        →
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/50">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-background border border-border text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))
          ) : (
            <div className="text-center py-16 p-6 rounded-3xl border border-dashed border-border space-y-3">
              <p className="font-mono text-sm text-foreground">
                No projects matched your search criteria.
              </p>
              <p className="text-xs text-muted-foreground">
                Try searching for technologies like &ldquo;TypeScript&rdquo;, &ldquo;Redis&rdquo;, &ldquo;React&rdquo;, or reset filters.
              </p>
              <button
                onClick={() => {
                  setSelectedFilter("all");
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-background font-mono text-xs text-foreground hover:bg-muted hover:scale-105 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] mt-2"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Open Source Contributions */}
      {(selectedFilter === "all" || selectedFilter === "oss") && (
        <RevealOnScroll variant="fade-up">
          <div className="space-y-6 pt-6 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  // Open Source
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                  CNCF &amp; Community Contributions
                </h2>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                13 Merged Pull Requests
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ossItems.map((oss, i) => (
                <SpotlightCard
                  key={i}
                  innerClassName="p-6 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-foreground">
                        {oss.title}
                      </h3>
                      <a
                        href={oss.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/oss text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-full hover:scale-110 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] p-1.5"
                      >
                        <ArrowUpRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/oss:translate-x-0.5 group-hover/oss:-translate-y-0.5" />
                      </a>
                    </div>
                    <p className="text-xs text-foreground/80 leading-relaxed">
                      {oss.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {oss.prs.map((pr) => (
                      <a
                        key={pr.label}
                        href={pr.url}
                        title={pr.title}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-2 py-0.5 rounded-full text-xs font-mono bg-background border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 hover:scale-105 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      >
                        {pr.label}
                      </a>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      )}
    </div>
  );
}
