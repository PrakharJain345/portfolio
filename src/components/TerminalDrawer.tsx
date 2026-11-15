"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft } from "lucide-react";

interface TerminalLine {
  id: string;
  type: "command" | "output" | "error" | "system";
  content: React.ReactNode;
}

export default function TerminalDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const initialBanner: TerminalLine[] = [
    {
      id: "line-welcome",
      type: "system",
      content: (
        <div className="space-y-1 text-xs font-mono text-neutral-400">
          <p className="text-emerald-400 font-bold">
            Prakhar Jain [OS: Linux 6.8.0 / Shell: zsh 5.9]
          </p>
          <p>Type <span className="text-amber-300 font-semibold">&apos;help&apos;</span> to explore available commands or <span className="text-amber-300 font-semibold">&apos;exit&apos;</span> to close.</p>
        </div>
      ),
    },
  ];

  const [lines, setLines] = useState<TerminalLine[]>(initialBanner);

  // Keyboard shortcut listener: Backtick (`) or custom event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger backtick if user is typing in another input/textarea
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const isInput = activeTag === "input" || activeTag === "textarea";

      if (e.key === "`" && !isInput) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => setIsOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-terminal-drawer", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-terminal-drawer", handleCustomOpen);
    };
  }, [isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, lines]);

  const executeCommand = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    // Add to history
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const parts = trimmed.split(" ");
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    const newLines: TerminalLine[] = [
      ...lines,
      {
        id: `cmd-${Date.now()}`,
        type: "command",
        content: (
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-emerald-400 font-semibold">prakhar@dev</span>
            <span className="text-neutral-500">:</span>
            <span className="text-cyan-400">~</span>
            <span className="text-neutral-400">$</span>
            <span className="text-foreground dark:text-neutral-100 font-medium">{trimmed}</span>
          </div>
        ),
      },
    ];

    switch (command) {
      case "help":
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <div className="space-y-1.5 font-mono text-xs text-neutral-300 dark:text-neutral-300 pl-2 border-l-2 border-neutral-700">
              <p className="text-neutral-400 mb-1 font-semibold">AVAILABLE COMMANDS:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                <div><span className="text-emerald-400 font-semibold">whoami</span> - Developer bio &amp; background</div>
                <div><span className="text-emerald-400 font-semibold">projects</span> - Showcase of 5 core projects</div>
                <div><span className="text-emerald-400 font-semibold">skills</span> - Languages, frameworks, tools</div>
                <div><span className="text-emerald-400 font-semibold">cncf</span> - 13 Merged PRs in Kubernetes/OpenSRE</div>
                <div><span className="text-emerald-400 font-semibold">experience</span> - Internship &amp; OSS roles</div>
                <div><span className="text-emerald-400 font-semibold">resume</span> - Download latest resume PDF</div>
                <div><span className="text-emerald-400 font-semibold">contact</span> - Email, phone, socials</div>
                <div><span className="text-emerald-400 font-semibold">theme</span> - Toggle light/dark theme</div>
                <div><span className="text-emerald-400 font-semibold">clear</span> - Clear terminal buffer</div>
                <div><span className="text-emerald-400 font-semibold">exit</span> - Close terminal drawer</div>
              </div>
            </div>
          ),
        });
        break;

      case "whoami":
      case "about":
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <div className="space-y-2 font-mono text-xs text-neutral-300 leading-relaxed">
              <p>
                <strong className="text-emerald-400">Prakhar Jain</strong> - Full-Stack Developer &amp; Product Builder
              </p>
              <p className="text-neutral-400">
                B.Tech in Computer Science &amp; Engineering &apos;27 at ABES Engineering College (CGPA 7.8).
              </p>
              <p>
                Specialized in distributed high-concurrency architectures (Redis Lua, BullMQ, PostgreSQL),
                GenAI workflows (Groq API, Llama 3.1), and cloud-native contributions to CNCF Kubernetes Headlamp.
              </p>
            </div>
          ),
        });
        break;

      case "projects":
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <div className="space-y-3 font-mono text-xs text-neutral-300">
              <div className="p-2 rounded bg-neutral-900/80 border border-neutral-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-400 font-bold">1. SeatSnap</span>
                  <a href="https://github.com/PrakharJain345/Seat-Snap" target="_blank" rel="noreferrer" className="text-cyan-400 underline">github.com/.../Seat-Snap</a>
                </div>
                <p className="text-neutral-400 text-[11px]">Ticket Engine with Zero Double-Booking · Redis 7 Lua 5m locks · BullMQ · PostgreSQL</p>
              </div>

              <div className="p-2 rounded bg-neutral-900/80 border border-neutral-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-400 font-bold">2. TabMind</span>
                  <a href="https://github.com/PrakharJain345/Tabmind" target="_blank" rel="noreferrer" className="text-cyan-400 underline">github.com/.../Tabmind</a>
                </div>
                <p className="text-neutral-400 text-[11px]">AI Browsing-Intent Classifier · Llama 3.1 via Groq API · Chrome Ext · Socket.io</p>
              </div>

              <div className="p-2 rounded bg-neutral-900/80 border border-neutral-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-400 font-bold">3. FinTrack</span>
                  <a href="https://github.com/PrakharJain345/Personal-Finance-Tracker" target="_blank" rel="noreferrer" className="text-cyan-400 underline">github.com/.../Personal-Finance-Tracker</a>
                </div>
                <p className="text-neutral-400 text-[11px]">Finance Suite · Next.js · Supabase PostgreSQL RLS · Optimistic UI</p>
              </div>

              <div className="p-2 rounded bg-neutral-900/80 border border-neutral-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-400 font-bold">4. CodeCollab</span>
                  <a href="https://github.com/PrakharJain345/CodeCollab" target="_blank" rel="noreferrer" className="text-cyan-400 underline">github.com/.../CodeCollab</a>
                </div>
                <p className="text-neutral-400 text-[11px]">Real-Time Cloud IDE · Yjs CRDTs · Monaco Editor · WebSockets</p>
              </div>

              <div className="p-2 rounded bg-neutral-900/80 border border-neutral-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-400 font-bold">5. PlanMind AI</span>
                  <a href="https://github.com/PrakharJain345/StudyPlanner" target="_blank" rel="noreferrer" className="text-cyan-400 underline">github.com/.../StudyPlanner</a>
                </div>
                <p className="text-neutral-400 text-[11px]">Adaptive Study Planner · Next.js · Groq LLM dynamic scheduling</p>
              </div>
            </div>
          ),
        });
        break;

      case "cncf":
      case "oss":
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <div className="space-y-2 font-mono text-xs text-neutral-300">
              <p className="text-emerald-400 font-bold">// 13 MERGED PULL REQUESTS ACROSS CNCF ECOSYSTEM</p>
              <div className="space-y-1">
                <p className="text-amber-300 font-semibold">Kubernetes SIGs / Headlamp (7 PRs):</p>
                <p className="text-neutral-400 text-[11px]">
                  #6268 (OIDC unit tests), #6213 (a11y E2E), #5710 (drain leak fix), #5343 (WebSocket stability), #5341 &amp; #5340 (Windows paths &amp; tests), #5339 (Home/Chooser hooks)
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-amber-300 font-semibold">Tracer-Cloud / OpenSRE (6 PRs):</p>
                <p className="text-neutral-400 text-[11px]">
                  #2722 (REPL non-TTY hang), #2429 (hermes CLI help), #1415 (incident-first stream), #1186 (Grafana config unit tests), #1158 (remote server test coverage), #1152 (quickstart troubleshooting docs)
                </p>
              </div>
            </div>
          ),
        });
        break;

      case "skills":
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <div className="space-y-2 font-mono text-xs text-neutral-300">
              <p><span className="text-emerald-400 font-semibold">Languages:</span> Python, C++, JavaScript, TypeScript, SQL</p>
              <p><span className="text-cyan-400 font-semibold">Frontend:</span> React.js, Next.js, Tailwind CSS, Monaco Editor, Recharts</p>
              <p><span className="text-amber-400 font-semibold">Backend &amp; DB:</span> Node.js, Express.js, PostgreSQL, MongoDB, Supabase, Redis 7 (Lua)</p>
              <p><span className="text-purple-400 font-semibold">GenAI:</span> Groq API, Llama 3.1, Prompt Design, Copilot, Cursor</p>
              <p><span className="text-rose-400 font-semibold">DevOps &amp; Core:</span> Linux, Docker, Git, WebSockets, BullMQ, CRDTs, Open5GS</p>
            </div>
          ),
        });
        break;

      case "experience":
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <div className="space-y-2 font-mono text-xs text-neutral-300">
              <div className="border-l-2 border-emerald-400 pl-2">
                <div className="font-bold text-emerald-400">Coral Telecom Limited · R&amp;D Intern</div>
                <div className="text-neutral-400 text-[11px]">Jun 2026 – Sep 2026 | Noida, UP</div>
                <p className="text-neutral-300 text-[11px] mt-0.5">S10 interface support in Open5GS MME, LTE mobility debugging, React/Node admin dashboard.</p>
              </div>
              <div className="border-l-2 border-cyan-400 pl-2">
                <div className="font-bold text-cyan-400">CNCF / Kubernetes (Headlamp) &amp; Tracer-Cloud (OpenSRE) · Contributor</div>
                <div className="text-neutral-400 text-[11px]">Apr 2026 – Jun 2026 | Remote / Global</div>
                <p className="text-neutral-300 text-[11px] mt-0.5">13 merged PRs resolving leaks, stabilizing WebSockets, fixing Windows pathing, and unit test suites.</p>
              </div>
            </div>
          ),
        });
        break;

      case "resume":
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <div className="font-mono text-xs text-neutral-300 space-y-1">
              <p className="text-emerald-400 font-semibold">Downloading Prakhar_Jain_Resume.pdf...</p>
              <p className="text-neutral-400">
                Direct link:{" "}
                <a href="/resume/prakhar-jain-resume.pdf" target="_blank" rel="noreferrer" className="text-cyan-400 underline">
                  /resume/prakhar-jain-resume.pdf
                </a>
              </p>
            </div>
          ),
        });
        // Trigger download
        const a = document.createElement("a");
        a.href = "/resume/prakhar-jain-resume.pdf";
        a.download = "Prakhar_Jain_Resume.pdf";
        a.click();
        break;

      case "contact":
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <div className="space-y-1 font-mono text-xs text-neutral-300">
              <p><span className="text-neutral-400">Email:</span> <a href="mailto:jainprakhar223@gmail.com" className="text-cyan-400 underline">jainprakhar223@gmail.com</a></p>
              <p><span className="text-neutral-400">Phone / WhatsApp:</span> +91 9910478932</p>
              <p><span className="text-neutral-400">LinkedIn:</span> <a href="https://linkedin.com/in/prakhar-jain18" target="_blank" rel="noreferrer" className="text-cyan-400 underline">linkedin.com/in/prakhar-jain18</a></p>
              <p><span className="text-neutral-400">GitHub:</span> <a href="https://github.com/PrakharJain345" target="_blank" rel="noreferrer" className="text-cyan-400 underline">github.com/PrakharJain345</a></p>
            </div>
          ),
        });
        break;

      case "theme":
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        newLines.push({
          id: `out-${Date.now()}`,
          type: "output",
          content: (
            <p className="font-mono text-xs text-amber-300">
              Theme switched to: <strong className="uppercase">{nextTheme}</strong>
            </p>
          ),
        });
        break;

      case "clear":
        setLines([]);
        setInputVal("");
        return;

      case "exit":
      case "quit":
        setIsOpen(false);
        return;

      default:
        newLines.push({
          id: `err-${Date.now()}`,
          type: "error",
          content: (
            <p className="font-mono text-xs text-rose-400">
              zsh: command not found: &apos;{trimmed}&apos;. Type <span className="text-amber-300 font-bold">&apos;help&apos;</span> to see available commands.
            </p>
          ),
        });
        break;
    }

    setLines(newLines);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInputVal(history[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex + 1 < history.length) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInputVal(history[nextIndex]);
      } else {
        setHistoryIndex(-1);
        setInputVal("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Autocomplete basic commands
      const commandsList = ["help", "whoami", "projects", "skills", "cncf", "experience", "resume", "contact", "theme", "clear", "exit"];
      const match = commandsList.find((c) => c.startsWith(inputVal.toLowerCase().trim()));
      if (match) {
        setInputVal(match);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-200 animate-in fade-in"
      onClick={() => setIsOpen(false)}
    >
      <div
        className={`relative w-full ${
          isExpanded ? "sm:max-w-4xl h-[85vh]" : "sm:max-w-2xl h-[480px] sm:h-[420px]"
        } flex flex-col rounded-t-2xl sm:rounded-2xl border border-neutral-800 bg-[#0c0d0e]/95 text-neutral-100 shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-8 duration-200 font-mono`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-neutral-900/80 rounded-t-2xl select-none">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="size-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"
              title="Close (ESC)"
            />
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="size-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors"
              title="Expand"
            />
            <div className="size-3 rounded-full bg-green-500/80" />
            <span className="text-[11px] font-mono text-neutral-400 ml-2">prakhar@portfolio: ~</span>
          </div>

          <div className="flex items-center gap-2 text-neutral-400">
            <span className="text-[10px] hidden sm:inline px-1.5 py-0.5 rounded border border-neutral-800 bg-neutral-950">
              Press ` or ESC
            </span>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 hover:text-white transition-colors"
              aria-label="Toggle Fullscreen"
            >
              {isExpanded ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:text-white transition-colors"
              aria-label="Close Terminal"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Output lines buffer */}
        <div
          className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs select-text scrollbar-thin scrollbar-thumb-neutral-800"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((l) => (
            <div key={l.id} className="leading-relaxed">
              {l.content}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Interactive prompt input bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-t border-neutral-800 bg-neutral-950/90 rounded-b-2xl">
          <span className="text-emerald-400 font-semibold text-xs shrink-0 select-none">
            prakhar@dev:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help', 'projects', 'cncf'..."
            className="w-full bg-transparent text-xs text-neutral-100 placeholder:text-neutral-600 focus:outline-none font-mono caret-emerald-400"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            onClick={() => executeCommand(inputVal)}
            className="p-1 text-neutral-500 hover:text-neutral-200 transition-colors"
            title="Run Command"
          >
            <CornerDownLeft className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
