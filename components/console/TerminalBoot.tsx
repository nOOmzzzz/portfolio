"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { Language } from "@/context/LanguageContext";

interface TerminalBootProps {
  language: Language;
  onComplete: () => void;
}

const BOOT_COMMAND = "./portfolio.exe --init";

export function TerminalBoot({ language, onComplete }: TerminalBootProps) {
  const prefersReducedMotion = useReducedMotion();
  const [typedLength, setTypedLength] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);

  const bootLines =
    language === "es"
      ? [
          { tag: "OK", text: "Cargando perfil: Axel Randall Ordoñez Ricaldi" },
          { tag: "OK", text: "Carrera: Ingeniería de Software · UPC (8.º ciclo)" },
          {
            tag: "OK",
            text: "Montando secciones: about, experiencia, conocimientos, proyectos, hackatones, contacto",
          },
          { tag: "OK", text: "Iniciando interfaz de consola..." },
        ]
      : [
          { tag: "OK", text: "Loading profile: Axel Randall Ordoñez Ricaldi" },
          { tag: "OK", text: "Degree: Software Engineering · UPC (8th Term)" },
          {
            tag: "OK",
            text: "Mounting modules: about, experience, skills, projects, hackathons, contact",
          },
          { tag: "OK", text: "Starting console interface..." },
        ];

  const skipHint =
    language === "es"
      ? "[Presiona cualquier tecla o haz clic para saltar]"
      : "[Press any key or click to skip]";

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const timeouts: number[] = [];

    // Phase 1: Type the startup command
    for (let i = 1; i <= BOOT_COMMAND.length; i++) {
      const id = window.setTimeout(() => {
        setTypedLength(i);
      }, 120 + i * 28);
      timeouts.push(id);
    }

    const afterTypingMs = 120 + BOOT_COMMAND.length * 28 + 180;

    // Phase 2: Print boot log lines
    bootLines.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setVisibleLines(idx + 1);
      }, afterTypingMs + idx * 140);
      timeouts.push(id);
    });

    // Phase 3: Enter main terminal UI
    const finishMs = afterTypingMs + bootLines.length * 140 + 280;
    const finishId = window.setTimeout(() => {
      onComplete();
    }, finishMs);
    timeouts.push(finishId);

    const handleSkipKey = () => onComplete();
    window.addEventListener("keydown", handleSkipKey);

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", handleSkipKey);
    };
  }, [prefersReducedMotion, onComplete, bootLines.length]);

  return (
    <div
      onClick={onComplete}
      className="min-h-[100dvh] h-[100dvh] bg-[#0c0c0c] text-[#e5e5e5] font-mono p-5 sm:p-8 lg:p-10 flex flex-col justify-between cursor-pointer select-none"
    >
      <div className="space-y-3 text-xs sm:text-sm leading-relaxed max-w-3xl">
        {/* Typed Prompt Line */}
        <div className="flex items-center flex-wrap">
          <span className="text-[#4ade80] mr-2">PS C:\Users\Axel&gt;</span>
          <span className="text-white">
            {BOOT_COMMAND.slice(0, typedLength)}
          </span>
          {visibleLines === 0 && (
            <span
              className="inline-block w-2 h-4 bg-[#e5e5e5] terminal-cursor ml-0.5"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Boot Lines */}
        {visibleLines > 0 && (
          <div className="space-y-1.5 pt-2">
            {bootLines.slice(0, visibleLines).map((line, index) => (
              <div key={index} className="flex items-start gap-2.5">
                <span className="text-[#4ade80] shrink-0">[{line.tag}]</span>
                <span className="text-[#d4d4d4]">{line.text}</span>
              </div>
            ))}
            <div className="pt-1 flex items-center">
              <span className="text-[#4ade80] mr-2">PS C:\axel\portfolio&gt;</span>
              <span
                className="inline-block w-2 h-4 bg-[#e5e5e5] terminal-cursor"
                aria-hidden="true"
              />
            </div>
          </div>
        )}
      </div>

      <div className="text-[11px] text-[#555555]">{skipHint}</div>
    </div>
  );
}
