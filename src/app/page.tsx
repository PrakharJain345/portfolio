import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import HeroShaderCanvas from "@/components/HeroShaderCanvas";
import LetsTalkModal from "@/components/LetsTalkModal";
import SpotlightCard from "@/components/SpotlightCard";
import RevealOnScroll from "@/components/RevealOnScroll";
import SpaceBackdrop from "@/components/SpaceBackdrop";

export default function Home() {
  return (
    <div className="w-full relative">
      {/* ===== HERO SECTION ===== */}
      <section className="relative w-full h-dvh min-h-[640px] flex justify-center items-center overflow-hidden">
        {/* Three.js interactive shader canvas */}
        <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-auto">
          <div className="relative h-full w-full bg-background overflow-hidden">
            <HeroShaderCanvas />
          </div>
        </div>

        {/* Gradient edge masks matching reference site */}
        <div className="absolute h-40 w-full bg-gradient-to-t from-background to-transparent bottom-0 pointer-events-none z-10" />
        <div className="hidden md:block absolute h-full w-60 bg-gradient-to-r from-25% from-background to-transparent -left-1 pointer-events-none z-10" />
        <div className="hidden md:block absolute h-full w-60 bg-gradient-to-l from-25% from-background to-transparent -right-1 pointer-events-none z-10" />

        {/* Hero Content - pinned to top-left like reference site */}
        <div className="absolute inset-0 z-20 pointer-events-none text-foreground">
          <div className="pt-12 sm:pt-16 md:pt-20 md:px-20 px-6 space-y-3 md:space-y-4 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-mono tracking-tight text-foreground">
              Full-Stack Developer &amp; Product Builder
            </h1>

            <p className="w-[95%] sm:w-[85%] md:w-[70%] text-sm sm:text-base text-foreground/80 leading-relaxed font-sans">
              Hey, I&apos;m{" "}
              <span className="font-hand text-2xl sm:text-3xl text-foreground font-bold tracking-wide">
                Prakhar Jain
              </span>
              . I build reliable full-stack web applications, craft end-to-end products,
              and contribute to cloud-native open source like Kubernetes (Headlamp).{" "}
              <span className="inline-block border border-border rounded-full font-medium text-xs text-foreground/75 px-2.5 py-0.5 font-mono ml-1">
                ( Open to work )
              </span>
            </p>

            {/* Action buttons */}
            <div className="pointer-events-auto flex items-center gap-3 pt-2 flex-wrap">
              <LetsTalkModal />

              {/* GitHub Button with Tooltip */}
              <div className="relative group">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/PrakharJain345"
                  className="text-foreground tracking-wider cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 flex items-center justify-center size-10 rounded-full border border-border bg-background/80 backdrop-blur-md shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <Github className="size-5 text-foreground" />
                </a>

                <div className="absolute -top-11 left-1/2 -translate-x-1/2 pointer-events-none z-50 opacity-0 translate-y-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out flex flex-col items-center">
                  <div className="rounded-full bg-background dark:bg-neutral-800 border border-border px-3 py-1 font-semibold tracking-wider text-foreground text-xs shadow-lg backdrop-blur-md whitespace-nowrap font-mono">
                    GitHub
                  </div>
                  <div className="-mt-1 h-2 w-2 rotate-45 bg-background dark:bg-neutral-800 border-r border-b border-border" />
                </div>
              </div>

              {/* LinkedIn Button with Tooltip */}
              <div className="relative group">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://linkedin.com/in/prakhar-jain18"
                  className="text-foreground tracking-wider cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 flex items-center justify-center size-10 rounded-full border border-border bg-background/80 backdrop-blur-md shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="size-5 text-[#0A66C2]" />
                </a>

                <div className="absolute -top-11 left-1/2 -translate-x-1/2 pointer-events-none z-50 opacity-0 translate-y-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out flex flex-col items-center">
                  <div className="rounded-full bg-background dark:bg-neutral-800 border border-border px-3 py-1 font-semibold tracking-wider text-foreground text-xs shadow-lg backdrop-blur-md whitespace-nowrap font-mono">
                    LinkedIn
                  </div>
                  <div className="-mt-1 h-2 w-2 rotate-45 bg-background dark:bg-neutral-800 border-r border-b border-border" />
                </div>
              </div>

              {/* Resume Download Button */}
              <a
                href="/resume/prakhar-jain-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-background/80 backdrop-blur-md font-mono text-xs font-medium text-foreground hover:bg-foreground hover:text-background hover:scale-105 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm"
              >
                <FileText className="size-3.5" />
                Resume
              </a>

              {/* Projects Quick Link */}
              <Link
                href="/projects"
                className="font-mono text-xs sm:text-sm text-foreground/80 hover:text-foreground transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] active:scale-95 flex items-center gap-1 group ml-1"
              >
                Explore Projects
                <ArrowUpRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll hint indicator at bottom center */}
        <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 pointer-events-none z-20 flex flex-col items-center gap-1 opacity-60">
          <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">Scroll</span>
          <ChevronDown className="size-4 text-muted-foreground animate-bounce" />
        </div>
      </section>

      {/* ===== BELOW-HERO SPACE ATMOSPHERE ===== */}
      <div className="relative overflow-hidden bg-background">
        <SpaceBackdrop />

        <div className="relative z-10">
          {/* ===== ABOUT SECTION ===== */}
          <section id="about" className="relative px-6 md:px-20 py-20 bg-transparent">
        <div className="max-w-5xl mx-auto space-y-12">
          <RevealOnScroll variant="fade-up">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                // 01 About
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Engineering Clean Web Architecture &amp; Intelligence
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <RevealOnScroll variant="fade-up" delay={100} className="md:col-span-2">
              <div className="space-y-4 text-foreground/80 text-sm sm:text-base leading-relaxed">
                <p>
                  I&apos;m a Computer Science undergraduate (B.Tech &apos;27) at ABES Engineering College
                  (AKTU), Ghaziabad. I have a strong foundation in <strong className="text-foreground">data structures and algorithms</strong>,
                  object-oriented programming, and real-time distributed web systems.
                </p>
                <p>
                  My stack spans <strong className="text-foreground">React.js, Next.js, Node.js, and Express.js</strong>,
                  paired with databases like PostgreSQL and MongoDB. I actively integrate LLMs (Groq API, Llama 3.1)
                  into real-world interfaces with tailored prompt design.
                </p>
                <p>
                  As an open-source contributor to <strong className="text-foreground">CNCF / Kubernetes (Headlamp)</strong> and{" "}
                  <strong className="text-foreground">Tracer-Cloud (OpenSRE)</strong>,
                  I&apos;ve merged 10+ pull requests across both codebases — resolving memory leaks, stabilizing WebSocket multiplexers, fixing Windows test suites, and enhancing observability pipelines.
                </p>
              </div>
            </RevealOnScroll>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3">
              <RevealOnScroll variant="fade-up" delay={150}>
                <div className="p-4 rounded-2xl border border-border bg-muted/20 backdrop-blur-sm">
                  <div className="text-2xl font-bold font-mono text-foreground">5+</div>
                  <div className="text-xs text-muted-foreground mt-1">Full-Stack Apps</div>
                </div>
              </RevealOnScroll>
              <RevealOnScroll variant="fade-up" delay={250}>
                <div className="p-4 rounded-2xl border border-border bg-muted/20 backdrop-blur-sm">
                  <div className="text-2xl font-bold font-mono text-foreground">10+</div>
                  <div className="text-xs text-muted-foreground mt-1">Merged OSS PRs</div>
                </div>
              </RevealOnScroll>
              <RevealOnScroll variant="fade-up" delay={350}>
                <div className="p-4 rounded-2xl border border-border bg-muted/20 backdrop-blur-sm">
                  <div className="text-2xl font-bold font-mono text-foreground">DSA</div>
                  <div className="text-xs text-muted-foreground mt-1">Core CS &amp; Systems</div>
                </div>
              </RevealOnScroll>
              <RevealOnScroll variant="fade-up" delay={450}>
                <div className="p-4 rounded-2xl border border-border bg-muted/20 backdrop-blur-sm">
                  <div className="text-2xl font-bold font-mono text-foreground">&apos;27</div>
                  <div className="text-xs text-muted-foreground mt-1">Graduation</div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE SECTION PREVIEW ===== */}
      <section id="experience" className="relative px-6 md:px-20 py-20 bg-transparent">
        <div className="max-w-5xl mx-auto space-y-12">
          <RevealOnScroll variant="fade-up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  // 02 Experience
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Work Experience &amp; Contributions
                </h2>
              </div>
              <Link
                href="/experience"
                className="inline-flex items-center gap-1 font-mono text-xs text-foreground/80 hover:text-foreground hover:scale-[1.03] active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group"
              >
                Full Journey Details
                <ArrowUpRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Coral Telecom */}
            <RevealOnScroll variant="fade-up" delay={100} className="h-full">
              <SpotlightCard className="h-full" innerClassName="p-6 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">Jun 2026 – Sep 2026</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full border border-border bg-muted/40 font-mono">Noida, UP</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Research and Developer Intern</h3>
                  <div className="font-mono text-xs text-muted-foreground">Coral Telecom Limited</div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Implemented S10 interface support in Open5GS MME, debugged C-based protocol handling for LTE mobility, and built a full-stack admin panel with React.js, Node.js/Express, and REST APIs.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
                  {["React.js", "Node.js", "Express.js", "Open5GS", "Linux", "C"].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-xs font-mono bg-muted/40 border border-border text-foreground/75">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>

            {/* CNCF Kubernetes */}
            <RevealOnScroll variant="fade-up" delay={200} className="h-full">
              <SpotlightCard className="h-full" innerClassName="p-6 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">Apr 2026 – Jun 2026</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full border border-border bg-muted/40 font-mono">Remote</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Open Source Contributor</h3>
                  <div className="font-mono text-xs text-muted-foreground">CNCF / Kubernetes (Headlamp) · Tracer-Cloud (OpenSRE)</div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Merged 13 PRs across Kubernetes SIGs Headlamp (drain leak fix, WebSocket stability, Windows paths, OIDC tests) and Tracer-Cloud OpenSRE (REPL hang fix, incident renderer, Grafana normalization).
                  </p>
                  <div className="space-y-1.5 pt-1 text-xs font-mono">
                    <div className="text-muted-foreground flex flex-wrap items-center gap-1.5">
                      <span className="text-foreground font-semibold">Headlamp:</span>
                      {[
                        { id: "#6268", url: "https://github.com/kubernetes-sigs/headlamp/pull/6268" },
                        { id: "#6213", url: "https://github.com/kubernetes-sigs/headlamp/pull/6213" },
                        { id: "#5710", url: "https://github.com/kubernetes-sigs/headlamp/pull/5710" },
                        { id: "#5343", url: "https://github.com/kubernetes-sigs/headlamp/pull/5343" },
                        { id: "#5341", url: "https://github.com/kubernetes-sigs/headlamp/pull/5341" },
                        { id: "#5340", url: "https://github.com/kubernetes-sigs/headlamp/pull/5340" },
                        { id: "#5339", url: "https://github.com/kubernetes-sigs/headlamp/pull/5339" },
                      ].map((pr, idx, arr) => (
                        <span key={pr.id}>
                          <a href={pr.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground transition-colors">
                            {pr.id}
                          </a>
                          {idx < arr.length - 1 && ","}
                        </span>
                      ))}
                    </div>
                    <div className="text-muted-foreground flex flex-wrap items-center gap-1.5">
                      <span className="text-foreground font-semibold">OpenSRE:</span>
                      {[
                        { id: "#2722", url: "https://github.com/Tracer-Cloud/opensre/pull/2722" },
                        { id: "#2429", url: "https://github.com/Tracer-Cloud/opensre/pull/2429" },
                        { id: "#1415", url: "https://github.com/Tracer-Cloud/opensre/pull/1415" },
                        { id: "#1186", url: "https://github.com/Tracer-Cloud/opensre/pull/1186" },
                        { id: "#1158", url: "https://github.com/Tracer-Cloud/opensre/pull/1158" },
                        { id: "#1152", url: "https://github.com/Tracer-Cloud/opensre/pull/1152" },
                      ].map((pr, idx, arr) => (
                        <span key={pr.id}>
                          <a href={pr.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground transition-colors">
                            {pr.id}
                          </a>
                          {idx < arr.length - 1 && ","}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
                  {["TypeScript", "Kubernetes", "WebSockets", "Node.js", "Grafana"].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-xs font-mono bg-muted/40 border border-border text-foreground/75">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS SECTION ===== */}
      <section id="projects" className="relative px-6 md:px-20 py-20 bg-transparent">
        <div className="max-w-5xl mx-auto space-y-12">
          <RevealOnScroll variant="fade-up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  // 03 Projects
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Featured Engineering Work
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 font-mono text-xs text-foreground/80 hover:text-foreground hover:scale-[1.03] active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group"
              >
                All Projects &amp; Demos
                <ArrowUpRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* SeatSnap */}
            <RevealOnScroll variant="fade-up" delay={50} className="h-full">
              <SpotlightCard className="h-full" innerClassName="p-6 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">Apr 2026</span>
                    <a
                      href="https://github.com/PrakharJain345/Seat-Snap"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-full hover:scale-110 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] p-1.5"
                      title="View SeatSnap Repository"
                    >
                      <Github className="size-4" />
                    </a>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">SeatSnap</h3>
                  <p className="text-xs font-medium text-foreground/80">High-Concurrency Ticket Engine with Zero Double-Booking</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Engineered atomic Redis Lua holds with 5-minute TTL and PostgreSQL partial unique constraints. Event-driven microservices with BullMQ, 3D stadium seat selection, and cryptographically signed HMAC-SHA256 QR passes.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                  {["Node.js", "TypeScript", "PostgreSQL", "Redis 7 (Lua)", "BullMQ", "Docker"].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-xs font-mono bg-background border border-border text-foreground/75">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>

            {/* TabMind */}
            <RevealOnScroll variant="fade-up" delay={150} className="h-full">
              <SpotlightCard className="h-full" innerClassName="p-6 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">Mar 2026</span>
                    <a
                      href="https://github.com/PrakharJain345/Tabmind"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-full hover:scale-110 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] p-1.5"
                      title="View TabMind Repository"
                    >
                      <Github className="size-4" />
                    </a>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">TabMind</h3>
                  <p className="text-xs font-medium text-foreground/80">AI Browsing-Intent Classifier &amp; Dashboard</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Integrates Llama 3.1 via Groq API for near real-time categorization. Built with Chrome Extension (Shadow DOM), Socket.io, and Tailwind CSS dashboard with Recharts.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                  {["Llama 3.1", "Groq API", "React.js", "Chrome Ext", "Socket.io", "MERN"].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-xs font-mono bg-background border border-border text-foreground/75">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>

            {/* FinTrack */}
            <RevealOnScroll variant="fade-up" delay={250} className="h-full">
              <SpotlightCard className="h-full" innerClassName="p-6 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">May 2026</span>
                    <a
                      href="https://github.com/PrakharJain345/Personal-Finance-Tracker"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-full hover:scale-110 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] p-1.5"
                      title="View Personal Finance Tracker Repository"
                    >
                      <Github className="size-4" />
                    </a>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">FinTrack</h3>
                  <p className="text-xs font-medium text-foreground/80">Finance Suite with Optimistic UI</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Next.js, TypeScript, and Supabase (PostgreSQL) app with Row Level Security. Multi-criteria filtering and instant chart updates with optimistic mutation workflows.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                  {["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Recharts"].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-xs font-mono bg-background border border-border text-foreground/75">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>

            {/* CodeCollab */}
            <RevealOnScroll variant="fade-up" delay={350} className="h-full">
              <SpotlightCard className="h-full" innerClassName="p-6 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">Feb 2026</span>
                    <a
                      href="https://github.com/PrakharJain345/CodeCollab"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded-full hover:scale-110 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] p-1.5"
                      title="View CodeCollab Repository"
                    >
                      <Github className="size-4" />
                    </a>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">CodeCollab</h3>
                  <p className="text-xs font-medium text-foreground/80">Real-Time Collaborative Cloud IDE</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Concurrent editing powered by Yjs (CRDTs) in Monaco Editor with terminal streaming, JWT isolated sessions, Jitsi video conferencing, and shared canvas whiteboard.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                  {["React.js", "Node.js", "WebSockets", "Yjs CRDTs", "Monaco"].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full text-xs font-mono bg-background border border-border text-foreground/75">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section id="skills" className="relative px-6 md:px-20 py-20 bg-transparent">
        <div className="max-w-5xl mx-auto space-y-12">
          <RevealOnScroll variant="fade-up">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                // 04 Skills
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Technical Arsenal
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <RevealOnScroll variant="fade-up" delay={50} className="h-full">
              <div className="p-6 rounded-2xl border border-border bg-background/80 backdrop-blur-sm space-y-3 h-full">
                <div className="font-mono text-xs uppercase text-muted-foreground tracking-wider">Languages &amp; Core</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Python", "C++", "JavaScript", "TypeScript", "SQL", "DSA", "OOP", "DBMS", "SDLC"].map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-full text-xs font-mono bg-muted/40 border border-border text-foreground/80">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={150} className="h-full">
              <div className="p-6 rounded-2xl border border-border bg-background/80 backdrop-blur-sm space-y-3 h-full">
                <div className="font-mono text-xs uppercase text-muted-foreground tracking-wider">GenAI &amp; Developer Tools</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Groq API", "Llama 3.1", "Prompt Design", "GitHub Copilot", "Cursor", "Claude", "Git", "Linux", "Postman"].map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-full text-xs font-mono bg-muted/40 border border-border text-foreground/80">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={250} className="h-full">
              <div className="p-6 rounded-2xl border border-border bg-background/80 backdrop-blur-sm space-y-3 h-full">
                <div className="font-mono text-xs uppercase text-muted-foreground tracking-wider">Web &amp; Databases</div>
                <div className="flex flex-wrap gap-1.5">
                  {["React.js", "Node.js", "Express.js", "Next.js", "REST APIs", "WebSockets", "MongoDB", "PostgreSQL", "Supabase"].map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-full text-xs font-mono bg-muted/40 border border-border text-foreground/80">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" className="relative px-6 md:px-20 py-20 pb-32 bg-transparent">
        <div className="max-w-5xl mx-auto space-y-8">
          <RevealOnScroll variant="fade-up">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                // 05 Connect
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Get in Touch
              </h2>
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="fade-up" delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-3 text-foreground/80 text-sm sm:text-base">
                <p>
                  I&apos;m actively seeking <strong className="text-foreground">Internship Opportunities</strong> and software engineering roles.
                  Whether you have an opening, a technical question, or an interesting collaboration in mind, feel free to reach out!
                </p>
                <div className="pt-2 flex items-center gap-3 flex-wrap">
                  <a
                    href="mailto:jainprakhar223@gmail.com"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background font-mono text-xs sm:text-sm font-semibold hover:scale-105 active:scale-95 hover:shadow-lg hover:opacity-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <Mail className="size-4" />
                    jainprakhar223@gmail.com
                  </a>
                  <a
                    href="/resume/prakhar-jain-resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border bg-background hover:bg-foreground hover:text-background hover:scale-105 active:scale-95 font-mono text-xs sm:text-sm font-medium text-foreground transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <FileText className="size-4" />
                    Download Resume
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-3xl border border-border bg-muted/20 backdrop-blur-sm space-y-3">
                <div className="font-mono text-xs text-muted-foreground">Social Channels</div>
                <div className="space-y-2">
                  <a
                    href="https://linkedin.com/in/prakhar-jain18"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-xs sm:text-sm text-foreground/80 hover:text-foreground hover:translate-x-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group font-mono"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
                  </a>
                  <a
                    href="https://github.com/PrakharJain345"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-xs sm:text-sm text-foreground/80 hover:text-foreground hover:translate-x-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group font-mono"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
                  </a>
                  <a
                    href="https://wa.me/919910478932"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-xs sm:text-sm text-foreground/80 hover:text-foreground hover:translate-x-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group font-mono"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
        </div>
      </div>
    </div>
  );
}
