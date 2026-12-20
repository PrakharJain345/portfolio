import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GraduationCap, FileText } from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import SpotlightCard from "@/components/SpotlightCard";

// Map of PR number → URL for clickable links
const PR_LINKS: Record<string, string> = {
  // Kubernetes SIGs / Headlamp (7 merged PRs)
  "#6268": "https://github.com/kubernetes-sigs/headlamp/pull/6268",
  "#6213": "https://github.com/kubernetes-sigs/headlamp/pull/6213",
  "#5710": "https://github.com/kubernetes-sigs/headlamp/pull/5710",
  "#5715": "https://github.com/kubernetes-sigs/headlamp/pull/5715",
  "#5343": "https://github.com/kubernetes-sigs/headlamp/pull/5343",
  "#5341": "https://github.com/kubernetes-sigs/headlamp/pull/5341",
  "#5340": "https://github.com/kubernetes-sigs/headlamp/pull/5340",
  "#5339": "https://github.com/kubernetes-sigs/headlamp/pull/5339",
  // Tracer-Cloud / opensre (6 merged PRs)
  "#2722": "https://github.com/Tracer-Cloud/opensre/pull/2722",
  "#2429": "https://github.com/Tracer-Cloud/opensre/pull/2429",
  "#1415": "https://github.com/Tracer-Cloud/opensre/pull/1415",
  "#1186": "https://github.com/Tracer-Cloud/opensre/pull/1186",
  "#1158": "https://github.com/Tracer-Cloud/opensre/pull/1158",
  "#1152": "https://github.com/Tracer-Cloud/opensre/pull/1152",
};

function renderPointWithLinks(text: string) {
  const parts = text.split(/(#\d+)/g);
  return parts.map((part, i) =>
    PR_LINKS[part] ? (
      <a
        key={i}
        href={PR_LINKS[part]}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-foreground transition-colors font-mono"
      >
        {part}
      </a>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function ExperiencePage() {
  const experiences = [
    {
      company: "Coral Telecom Limited",
      role: "Research and Developer Intern",
      period: "Jun 2026 – Sep 2026",
      location: "Noida, Uttar Pradesh",
      type: "Internship",
      points: [
        "Tested and validated software functionality using Linux-based tools and protocol analysis, debugging implementation issues across the software stack and preparing technical documentation.",
        "Implemented S10 interface support in the Open5GS MME and debugged C-based protocol handling for LTE mobility management.",
        "Built a full-stack internal admin panel using React.js, Node.js/Express.js, and RESTful HTTP/JSON APIs for managing users, devices, and network configurations.",
      ],
      tags: ["React.js", "Node.js", "Express.js", "Linux", "Open5GS", "C", "REST APIs", "LTE Protocols"],
    },
    {
      company: "CNCF / Kubernetes (Headlamp) · Tracer-Cloud (OpenSRE)",
      role: "Open Source Contributor",
      period: "Apr 2026 – Jun 2026",
      location: "Remote / Global",
      type: "Open Source",
      points: [
        "Kubernetes SIGs (Headlamp): Debugged and fixed memory leak in Node Details drain-status polling (#5710), resolved Windows path-handling and test failures (#5340, #5341), improved WebSocket multiplexer stability (#5343), resolved Home/Chooser hooks & accessibility (#5339), added OIDCAuth unit test suite (#6268), and enabled plugin settings accessibility E2E tests (#6213).",
        "Tracer-Cloud (OpenSRE): Resolved REPL remote command hang in scripted/non-TTY environments (#2722), corrected hermes CLI command help (#2429), restructured incident-first stream renderer (#1415), added direct unit tests for Grafana config normalization (#1186), improved remote server helper test coverage (#1158), and authored quickstart troubleshooting docs (#1152).",
      ],
      tags: ["TypeScript", "Kubernetes", "WebSockets", "Node.js", "Grafana", "Go", "Linux"],
    },
  ];

  const skillCategories = [
    {
      title: "Languages & Core",
      skills: ["Python", "C++", "JavaScript", "TypeScript", "SQL", "DSA", "OOP", "DBMS", "SDLC"],
    },
    {
      title: "Frontend & Full-Stack",
      skills: ["React.js", "Next.js", "Tailwind CSS", "Recharts", "Chrome Extension", "Shadow DOM"],
    },
    {
      title: "Backend & Databases",
      skills: ["Node.js", "Express.js", "REST APIs", "WebSockets", "MongoDB", "PostgreSQL", "Supabase"],
    },
    {
      title: "GenAI & Developer Tools",
      skills: ["Groq API", "Llama 3.1", "Prompt Design", "GitHub Copilot", "Cursor", "Claude", "Git", "Linux", "Postman"],
    },
  ];

  return (
    <div className="w-full px-6 md:px-20 py-16 md:py-24 pb-36 max-w-5xl mx-auto space-y-16">
      {/* Back button & Header */}
      <RevealOnScroll variant="fade-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors group mb-6"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </Link>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
              The Journey So Far
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl">
              Building full-stack software, implementing telecommunication core protocols, and collaborating
              with maintainers across the Cloud Native Computing Foundation (CNCF) ecosystem.
            </p>
          </div>

          <a
            href="/resume/prakhar-jain-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background hover:bg-foreground hover:text-background hover:scale-105 active:scale-95 font-mono text-xs font-medium text-foreground transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm self-start sm:self-auto shrink-0"
          >
            <FileText className="size-4" />
            Download Resume
          </a>
        </div>
      </RevealOnScroll>

      {/* Experience Timeline */}
      <div className="space-y-10">
        <RevealOnScroll variant="fade-up">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            // Work Experience &amp; Contributions
          </h2>
        </RevealOnScroll>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <RevealOnScroll key={index} variant="fade-up" delay={index * 150}>
              <SpotlightCard innerClassName="p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                        {exp.role}
                      </h3>
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full border border-border bg-background text-muted-foreground">
                        {exp.type}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-mono text-muted-foreground">
                      {exp.company} · {exp.location}
                    </div>
                  </div>

                  <span className="font-mono text-xs px-3 py-1 rounded-full border border-border bg-background/80 text-muted-foreground self-start sm:self-auto">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm text-foreground/80 leading-relaxed">
                  {exp.points.map((pt, i) => (
                    <li key={i} className="flex gap-2.5 items-start">
                      <span className="text-muted-foreground mt-0.5 select-none font-mono">→</span>
                      <span>{renderPointWithLinks(pt)}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/50">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-background border border-border text-foreground/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="space-y-6 pt-6 border-t border-border">
        <RevealOnScroll variant="fade-up">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            // Education
          </h2>
        </RevealOnScroll>

        <RevealOnScroll variant="fade-up" delay={100}>
          <SpotlightCard innerClassName="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="size-6 text-foreground" />
                <h3 className="text-xl font-bold text-foreground">
                  B.Tech in Computer Science &amp; Engineering
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                ABES Engineering College, AKTU · Ghaziabad, Uttar Pradesh
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                Oct 2023 – Jul 2027
              </p>
            </div>

            <div className="sm:text-right">
              <div className="text-3xl font-bold font-mono text-foreground">
                7.8
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                CGPA / 10
              </div>
            </div>
          </SpotlightCard>
        </RevealOnScroll>
      </div>

      {/* Technical Skills Matrix */}
      <div className="space-y-6 pt-6 border-t border-border">
        <RevealOnScroll variant="fade-up">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            // Technical Skills Matrix
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skillCategories.map((cat, idx) => (
            <RevealOnScroll key={idx} variant="fade-up" delay={idx * 80}>
              <div
                className="p-6 rounded-2xl border border-border bg-muted/20 backdrop-blur-sm space-y-3 h-full"
              >
                <h3 className="font-mono text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-background border border-border text-foreground/85"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
