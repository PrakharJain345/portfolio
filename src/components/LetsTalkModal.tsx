"use client";

import { useState, useRef, useEffect } from "react";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export default function LetsTalkModal() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="px-5 py-2.5 bg-foreground text-background tracking-wider cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 active:scale-95 rounded-full font-mono text-sm sm:text-base font-semibold shadow-md hover:shadow-lg hover:opacity-95 flex items-center gap-2"
      >
        Let&apos;s Talk
      </button>

      {/* Popover */}
      <div
        className={`absolute -top-16 left-1/2 -translate-x-1/2 z-50 transition-all duration-200 ease-out flex flex-col items-center pointer-events-auto ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-2 scale-90 pointer-events-none"
        }`}
      >
        <div className="rounded-full bg-background/95 dark:bg-neutral-800 border border-border px-4 py-2 font-semibold tracking-wider text-foreground text-sm shadow-xl backdrop-blur-md whitespace-nowrap font-mono flex items-center gap-4">
          <a
            href="https://linkedin.com/in/prakhar-jain18"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0A66C2] hover:scale-[1.2] active:scale-95 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
            title="LinkedIn"
          >
            <Linkedin className="size-5" />
          </a>
          <a
            href="https://wa.me/919910478932"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#25D366] hover:scale-[1.2] active:scale-95 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
            title="WhatsApp"
          >
            <Phone className="size-5" />
          </a>
          <a
            href="mailto:jainprakhar223@gmail.com"
            className="text-[#EA4335] hover:scale-[1.2] active:scale-95 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
            title="Email"
          >
            <Mail className="size-5" />
          </a>
          <a
            href="https://github.com/PrakharJain345"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:scale-[1.2] active:scale-95 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
            title="GitHub"
          >
            <Github className="size-5" />
          </a>
        </div>
        <div className="-mt-1 h-2 w-2 rotate-45 bg-background dark:bg-neutral-800 border-r border-b border-border" />
      </div>
    </div>
  );
}
