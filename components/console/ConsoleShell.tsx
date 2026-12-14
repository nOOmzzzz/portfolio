"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useReducedMotion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioContent, type SectionId } from "@/data/portfolio-data";
import { ConsoleOutput } from "@/components/console/ConsoleOutput";
import { TerminalBoot } from "@/components/console/TerminalBoot";
import { ResumeModal } from "@/components/ResumeModal";

export function ConsoleShell() {
  const { language, setLanguage, toggleLanguage } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const content = portfolioContent[language];
  const [isBooting, setIsBooting] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>("about");
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [commandInput, setCommandInput] = useState("");
  const [commandFeedback, setCommandFeedback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Staggered terminal print state for the main shell
  const fullNameText = content.identity.fullName;
  const degreeText = `${content.identity.degree} · ${content.identity.university}`;

  const [typedNameLen, setTypedNameLen] = useState(0);
  const [typedDegreeLen, setTypedDegreeLen] = useState(0);
  const [showMenuBox, setShowMenuBox] = useState(false);
  const [visibleSectionsCount, setVisibleSectionsCount] = useState(0);
  const [introDone, setIntroDone] = useState(false);

  const handleBootComplete = useCallback(() => {
    setIsBooting(false);
  }, []);

  const finishIntroImmediately = useCallback(() => {
    setTypedNameLen(fullNameText.length);
    setTypedDegreeLen(degreeText.length);
    setShowMenuBox(true);
    setVisibleSectionsCount(content.sections.length);
    setIntroDone(true);
  }, [fullNameText.length, degreeText.length, content.sections.length]);

  useEffect(() => {
    if (isBooting) return;

    if (prefersReducedMotion) {
      finishIntroImmediately();
      return;
    }

    setTypedNameLen(0);
    setTypedDegreeLen(0);
    setShowMenuBox(false);
    setVisibleSectionsCount(0);
    setIntroDone(false);

    const timeouts: number[] = [];

    // 1. Type full name
    for (let i = 1; i <= fullNameText.length; i++) {
      timeouts.push(
        window.setTimeout(() => setTypedNameLen(i), i * 16)
      );
    }

    const afterNameMs = fullNameText.length * 16 + 80;

    // 2. Type degree line
    for (let i = 1; i <= degreeText.length; i++) {
      timeouts.push(
        window.setTimeout(() => setTypedDegreeLen(i), afterNameMs + i * 12)
      );
    }

    const afterDegreeMs = afterNameMs + degreeText.length * 12 + 100;

    // 3. Draw framed menu box & stream section entries line by line
    timeouts.push(
      window.setTimeout(() => setShowMenuBox(true), afterDegreeMs)
    );

    content.sections.forEach((_, idx) => {
      timeouts.push(
        window.setTimeout(
          () => setVisibleSectionsCount(idx + 1),
          afterDegreeMs + 80 + idx * 65
        )
      );
    });

    const afterMenuMs =
      afterDegreeMs + 80 + content.sections.length * 65 + 60;

    timeouts.push(
      window.setTimeout(() => setIntroDone(true), afterMenuMs)
    );

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [
    isBooting,
    prefersReducedMotion,
    fullNameText,
    degreeText,
    content.sections.length,
    finishIntroImmediately,
  ]);

  const sectionIds = content.sections.map((s) => s.id);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isBooting || isResumeOpen) return;

      const target = event.target as HTMLElement | null;
      const isTypingInInput =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";

      if (isTypingInInput) return;

      if (!introDone && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        finishIntroImmediately();
        return;
      }

      if (event.key === "ArrowDown" || event.key === "j") {
        event.preventDefault();
        setActiveSection((prev) => {
          const idx = sectionIds.indexOf(prev);
          return sectionIds[(idx + 1) % sectionIds.length];
        });
      } else if (event.key === "ArrowUp" || event.key === "k") {
        event.preventDefault();
        setActiveSection((prev) => {
          const idx = sectionIds.indexOf(prev);
          return sectionIds[(idx - 1 + sectionIds.length) % sectionIds.length];
        });
      } else if (event.key >= "1" && event.key <= "6") {
        const index = Number(event.key) - 1;
        if (sectionIds[index]) {
          setActiveSection(sectionIds[index]);
        }
      } else if (event.key === "/") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isBooting, isResumeOpen, introDone, sectionIds, finishIntroImmediately]);

  const handleCommandSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const raw = commandInput.trim().toLowerCase();
    setCommandInput("");

    if (!raw) return;

    if (raw === "help" || raw === "?") {
      setCommandFeedback(content.chrome.helpOutput);
      return;
    }
    if (raw === "clear" || raw === "cls") {
      setCommandFeedback(null);
      return;
    }
    if (raw === "about" || raw === "1" || raw === "sobre-mi") {
      setActiveSection("about");
      setCommandFeedback(null);
      return;
    }
    if (
      raw === "exp" ||
      raw === "experience" ||
      raw === "experiencia" ||
      raw === "work" ||
      raw === "2"
    ) {
      setActiveSection("work");
      setCommandFeedback(null);
      return;
    }
    if (raw === "skills" || raw === "conocimientos" || raw === "3") {
      setActiveSection("skills");
      setCommandFeedback(null);
      return;
    }
    if (raw === "projects" || raw === "proyectos" || raw === "4") {
      setActiveSection("projects");
      setCommandFeedback(null);
      return;
    }
    if (
      raw === "hack" ||
      raw === "hackathons" ||
      raw === "hackatones" ||
      raw === "certs" ||
      raw === "5"
    ) {
      setActiveSection("hackathons");
      setCommandFeedback(null);
      return;
    }
    if (raw === "contact" || raw === "contacto" || raw === "6") {
      setActiveSection("contact");
      setCommandFeedback(null);
      return;
    }
    if (raw === "cv" || raw === "resume") {
      setIsResumeOpen(true);
      setCommandFeedback(null);
      return;
    }
    if (raw === "lang" || raw === "en" || raw === "es") {
      if (raw === "en" || raw === "es") {
        setLanguage(raw);
      } else {
        toggleLanguage();
      }
      setCommandFeedback(null);
      return;
    }
    if (raw === "reboot" || raw === "restart") {
      setCommandFeedback(null);
      setIsBooting(true);
      return;
    }

    setCommandFeedback(content.chrome.unknownCommand);
  };

  if (isBooting) {
    return (
      <TerminalBoot language={language} onComplete={handleBootComplete} />
    );
  }

  const isTypingName = typedNameLen < fullNameText.length;
  const isTypingDegree =
    !isTypingName && typedDegreeLen < degreeText.length;

  return (
    <div
      onClick={!introDone ? finishIntroImmediately : undefined}
      className="min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden bg-[#0c0c0c] text-[#e5e5e5] font-mono flex flex-col"
    >
      {/* Main Full-Bleed Terminal Canvas */}
      <main className="flex-1 min-h-0 flex flex-col px-5 sm:px-8 lg:px-10 pt-5 sm:pt-7 pb-4 gap-6">
        {/* Top Row: Identity (Left, typed in like terminal) + Minimal CLI Controls (Right) */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1 min-h-[68px]">
            <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-white uppercase leading-tight">
              {fullNameText.slice(0, typedNameLen)}
              {isTypingName && (
                <span
                  className="inline-block w-2.5 h-7 bg-[#e5e5e5] align-middle ml-1"
                  aria-hidden="true"
                />
              )}
            </h1>
            {!isTypingName && (
              <p className="text-xs sm:text-sm text-[#a3a3a3] flex items-center gap-2">
                <span className="text-[#4ade80]" aria-hidden="true">
                  &gt;
                </span>
                <span>{degreeText.slice(0, typedDegreeLen)}</span>
                <span
                  className={`inline-block w-2 h-4 bg-[#e5e5e5] ${
                    isTypingDegree ? "" : "terminal-cursor"
                  }`}
                  aria-hidden="true"
                />
              </p>
            )}
          </div>

          {/* Inline raw terminal actions */}
          <div
            className={`flex items-center gap-3 text-xs text-[#a3a3a3] shrink-0 transition-opacity duration-150 ${
              showMenuBox ? "opacity-100" : "opacity-0"
            }`}
          >
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="hover:text-[#4ade80] transition-colors cursor-pointer"
            >
              [{content.chrome.cvButton}]
            </button>
            <span className="text-[#3a3a3a]">|</span>
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLanguage("es")}
                className={`px-1.5 py-0.5 cursor-pointer transition-colors ${
                  language === "es"
                    ? "bg-[#e5e5e5] text-[#0c0c0c] font-bold"
                    : "text-[#8a8a8a] hover:text-white"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-1.5 py-0.5 cursor-pointer transition-colors ${
                  language === "en"
                    ? "bg-[#e5e5e5] text-[#0c0c0c] font-bold"
                    : "text-[#8a8a8a] hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </header>

        {/* Split Terminal Workspace: Left Framed Box (Sketch) + Right Raw Output */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left Framed Sections Box (Directly from Sketch) */}
          <nav
            aria-label="Secciones del portafolio"
            role="tablist"
            aria-orientation="vertical"
            className={`lg:col-span-5 min-h-0 border bg-[#0c0c0c] p-5 sm:p-6 flex flex-col justify-between overflow-y-auto term-scroll transition-colors duration-150 ${
              showMenuBox ? "border-[#525252]" : "border-transparent"
            }`}
          >
            <div className="flex flex-col gap-3 sm:gap-4">
              {content.sections
                .slice(0, visibleSectionsCount)
                .map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      id={`tab-${section.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${section.id}`}
                      onClick={() => {
                        setActiveSection(section.id);
                        setCommandFeedback(null);
                      }}
                      className={`w-full text-left px-3 py-3 transition-colors cursor-pointer flex items-baseline justify-between gap-3 ${
                        isActive
                          ? "bg-[#e5e5e5] text-[#0c0c0c] font-bold"
                          : "text-[#d4d4d4] hover:bg-[#1a1a1a] hover:text-white"
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span
                          className={`text-xs shrink-0 ${
                            isActive ? "text-[#0c0c0c]" : "text-[#4ade80]"
                          }`}
                        >
                          {isActive ? ">" : " "}
                        </span>
                        <span className="text-sm sm:text-base truncate">
                          {section.label}
                        </span>
                      </div>

                      <span
                        className={`text-[11px] shrink-0 hidden sm:inline ${
                          isActive ? "text-[#262626]" : "text-[#666666]"
                        }`}
                      >
                        [{section.index}]
                      </span>
                    </button>
                  );
                })}
            </div>

            {visibleSectionsCount >= content.sections.length && (
              <div className="pt-4 mt-4 border-t border-[#262626] flex items-center justify-between text-[11px] text-[#737373]">
                <span>{content.chrome.navHint}</span>
                <span>{content.identity.location}</span>
              </div>
            )}
          </nav>

          {/* Right Raw Terminal Output */}
          <div className="lg:col-span-7 min-h-0 flex flex-col">
            {introDone && (
              <ConsoleOutput
                activeSection={activeSection}
                content={content}
                onOpenResume={() => setIsResumeOpen(true)}
              />
            )}
          </div>
        </div>
      </main>

      {/* Bottom Raw PowerShell/Terminal Prompt */}
      <footer
        className={`border-t border-[#262626] px-5 sm:px-8 lg:px-10 py-3 bg-[#0c0c0c] transition-opacity duration-150 ${
          introDone ? "opacity-100" : "opacity-0"
        }`}
      >
        {commandFeedback && (
          <p className="text-xs text-[#4ade80] mb-1.5">{commandFeedback}</p>
        )}
        <form
          onSubmit={handleCommandSubmit}
          className="flex items-center gap-2 text-xs sm:text-sm"
        >
          <label
            htmlFor="console-command-input"
            className="text-[#4ade80] shrink-0 select-none"
          >
            PS C:\axel\portfolio&gt;
          </label>
          <input
            ref={inputRef}
            id="console-command-input"
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder={content.chrome.commandPlaceholder}
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-[#e5e5e5] placeholder-[#525252] focus:outline-none"
          />
        </form>
      </footer>

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
