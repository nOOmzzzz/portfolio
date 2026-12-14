"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import type {
  ConsolePortfolioContent,
  ProductScene,
  SectionId,
} from "@/data/portfolio-data";

interface ConsoleOutputProps {
  activeSection: SectionId;
  content: ConsolePortfolioContent;
  onOpenResume: () => void;
}

function SceneTour({
  title,
  scenes,
  onExpand,
}: {
  title: string;
  scenes: ProductScene[];
  onExpand: (scenes: ProductScene[], index: number) => void;
}) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const currentIdx = sceneIndex % scenes.length;
  const currentScene = scenes[currentIdx];

  return (
    <div className="pt-3 border-t border-[#262626] space-y-2.5">
      {/* Interactive Scene Tabs + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={`${title} scenes`}
        >
          {scenes.map((shot, sIdx) => {
            const isSelected = sIdx === currentIdx;
            return (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={(e) => {
                  e.stopPropagation();
                  setSceneIndex(sIdx);
                }}
                className={`px-2 py-0.5 cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-[#e5e5e5] text-[#0c0c0c] font-bold"
                    : "border border-[#333333] text-[#a3a3a3] hover:text-white hover:border-[#525252]"
                }`}
              >
                [{shot.label}]
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSceneIndex((currentIdx - 1 + scenes.length) % scenes.length);
            }}
            aria-label="Escena anterior"
            className="px-1.5 py-0.5 border border-[#333333] text-[#a3a3a3] hover:text-white hover:border-[#525252] cursor-pointer"
          >
            &lt;
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSceneIndex((currentIdx + 1) % scenes.length);
            }}
            aria-label="Siguiente escena"
            className="px-1.5 py-0.5 border border-[#333333] text-[#a3a3a3] hover:text-white hover:border-[#525252] cursor-pointer"
          >
            &gt;
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand(scenes, currentIdx);
            }}
            className="text-[#4ade80] hover:underline cursor-pointer"
          >
            [Ampliar ↗]
          </button>
        </div>
      </div>

      {/* Full Uncropped Scene Viewport */}
      <div className="border border-[#2e2e2e] bg-[#090909] overflow-hidden">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onExpand(scenes, currentIdx);
          }}
          className="w-full block bg-[#090909] cursor-zoom-in"
          title={currentScene.caption}
        >
          <img
            src={currentScene.src}
            alt={currentScene.alt}
            className="w-full h-auto object-contain block"
          />
        </button>

        <div className="px-3.5 py-2.5 border-t border-[#222222] bg-[#0c0c0c] space-y-1">
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="text-white font-semibold">
              {currentScene.caption}
            </span>
            <span className="text-[11px] text-[#666666] shrink-0">
              [0{currentIdx + 1}/0{scenes.length}]
            </span>
          </div>
          <p className="text-[11.5px] text-[#b5b5b5] leading-relaxed">
            <span className="text-[#4ade80] mr-1.5">
              {currentScene.techPrefix}
            </span>
            {currentScene.techNote}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ConsoleOutput({
  activeSection,
  content,
  onOpenResume,
}: ConsoleOutputProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [lightboxShots, setLightboxShots] = useState<ProductScene[] | null>(
    null
  );
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    if (!lightboxShots) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxShots(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % lightboxShots.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + lightboxShots.length) % lightboxShots.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxShots]);

  const openLightbox = (scenes: ProductScene[], index: number) => {
    setLightboxShots(scenes);
    setLightboxIndex(index);
  };

  const currentMeta =
    content.sections.find((s) => s.id === activeSection) ?? content.sections[0];

  const [typedCmdLen, setTypedCmdLen] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);

  const totalLines = (() => {
    switch (activeSection) {
      case "about":
        return content.about.paragraphs.length + content.about.meta.length;
      case "work":
        return 1 + content.work.items.length;
      case "skills":
        return 1 + content.skills.groups.length;
      case "projects":
        return 1 + content.projects.items.length;
      case "hackathons":
        return (
          2 +
          content.hackathons.items.length +
          content.hackathons.certifications.length
        );
      case "contact":
        return 2 + content.contact.profiles.length;
    }
  })();

  useEffect(() => {
    const cmd = currentMeta.command;

    if (prefersReducedMotion) {
      setTypedCmdLen(cmd.length);
      setVisibleLines(totalLines);
      return;
    }

    setTypedCmdLen(0);
    setVisibleLines(0);

    const timeouts: number[] = [];

    for (let i = 1; i <= cmd.length; i++) {
      timeouts.push(window.setTimeout(() => setTypedCmdLen(i), i * 16));
    }

    const afterCmdMs = cmd.length * 16 + 70;

    for (let i = 1; i <= totalLines; i++) {
      timeouts.push(
        window.setTimeout(() => setVisibleLines(i), afterCmdMs + (i - 1) * 55)
      );
    }

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [activeSection, currentMeta.command, totalLines, prefersReducedMotion]);

  const isTypingCmd = typedCmdLen < currentMeta.command.length;
  const isStreaming = visibleLines < totalLines;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      role="tabpanel"
      id={`panel-${activeSection}`}
      aria-labelledby={`tab-${activeSection}`}
      onClick={() => {
        if (isTypingCmd || isStreaming) {
          setTypedCmdLen(currentMeta.command.length);
          setVisibleLines(totalLines);
        }
      }}
      className="flex flex-col h-full min-h-[380px] lg:min-h-0 overflow-hidden bg-[#0c0c0c] py-1"
    >
      {/* Command Line Header */}
      <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-[#262626] text-xs">
        <div className="truncate flex items-center">
          <span className="text-[#4ade80] mr-1.5">PS C:\axel\portfolio&gt;</span>
          <span className="text-white">
            {currentMeta.command.slice(0, typedCmdLen)}
          </span>
          {isTypingCmd && (
            <span
              className="inline-block w-2 h-3.5 bg-[#e5e5e5] ml-0.5"
              aria-hidden="true"
            />
          )}
        </div>
        <span className="text-[#666666] shrink-0">
          [{currentMeta.index}/0{content.sections.length}]
        </span>
      </div>

      {/* Raw Terminal Output Body */}
      <div className="flex-1 overflow-y-auto term-scroll pr-2 text-xs sm:text-[13.5px] leading-relaxed">
        {activeSection === "about" && (
          <div className="space-y-5">
            <div className="space-y-3 text-[#d4d4d4] max-w-[68ch]">
              {content.about.paragraphs.map((paragraph, index) =>
                visibleLines >= index + 1 ? <p key={index}>{paragraph}</p> : null
              )}
            </div>

            {visibleLines > content.about.paragraphs.length && (
              <div className="pt-4 border-t border-[#262626] space-y-2">
                {content.about.meta.map((item, idx) =>
                  visibleLines >= content.about.paragraphs.length + idx + 1 ? (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1"
                    >
                      <span className="text-[#4ade80]">{item.label}:</span>
                      <span className="text-[#e5e5e5]">{item.value}</span>
                    </div>
                  ) : null
                )}
              </div>
            )}
          </div>
        )}

        {activeSection === "work" && (
          <div className="space-y-6">
            {visibleLines >= 1 && (
              <p className="text-[#8a8a8a]"># {content.work.subtitle}</p>
            )}

            <div className="space-y-5">
              {content.work.items.map((job, idx) =>
                visibleLines >= idx + 2 ? (
                  <article
                    key={job.id}
                    className="p-4 border border-[#333333] bg-[#0c0c0c] space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h2 className="text-sm sm:text-base font-bold text-white">
                          {job.role}
                        </h2>
                        <p className="text-xs text-[#4ade80] mt-0.5">
                          {job.company} · {job.location}
                        </p>
                      </div>
                      <span className="text-xs text-[#4ade80] shrink-0">
                        [{job.period}]
                      </span>
                    </div>

                    <p className="text-[#d4d4d4] max-w-[68ch]">{job.summary}</p>

                    <ul className="space-y-1.5 text-[#b5b5b5]">
                      {job.highlights.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#4ade80] shrink-0">-</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="text-xs text-[#737373] pt-1">
                      [{job.stack.join(" | ")}]
                    </div>
                  </article>
                ) : null
              )}
            </div>
          </div>
        )}

        {activeSection === "skills" && (
          <div className="space-y-5">
            {visibleLines >= 1 && (
              <p className="text-[#8a8a8a] max-w-[65ch]">
                # {content.skills.subtitle}
              </p>
            )}

            <div className="space-y-4">
              {content.skills.groups.map((group, idx) =>
                visibleLines >= idx + 2 ? (
                  <div
                    key={group.id}
                    className="grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-1 sm:gap-4 pb-3 border-b border-[#1c1c1c] last:border-b-0"
                  >
                    <span className="text-[#4ade80] font-semibold">
                      {group.label}
                    </span>
                    <span className="text-[#e5e5e5]">
                      {group.items.join("  ·  ")}
                    </span>
                  </div>
                ) : null
              )}
            </div>
          </div>
        )}

        {activeSection === "projects" && (
          <div className="space-y-6">
            {visibleLines >= 1 && (
              <p className="text-[#8a8a8a]"># {content.projects.subtitle}</p>
            )}

            <div className="space-y-6">
              {content.projects.items.map((project, idx) =>
                visibleLines >= idx + 2 ? (
                  <article
                    key={project.id}
                    className="pb-6 border-b border-[#262626] last:border-b-0 space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-sm sm:text-base font-bold text-white">
                        {project.title}
                        <span className="text-xs font-normal text-[#4ade80] ml-2">
                          · {project.role}
                        </span>
                      </h2>
                      <span className="text-xs text-[#4ade80]">
                        [{project.period}]
                      </span>
                    </div>

                    <p className="text-[#d4d4d4] max-w-[68ch]">
                      {project.summary}
                    </p>

                    <ul className="space-y-1.5 text-[#b5b5b5]">
                      {project.highlights.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#4ade80] shrink-0">-</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                      <span className="text-[#737373]">
                        [{project.stack.join(" | ")}]
                      </span>

                      <div className="flex items-center gap-4 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4ade80] hover:underline whitespace-nowrap"
                          >
                            [{content.projects.liveLabel} ↗]
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#e5e5e5] hover:text-[#4ade80] hover:underline whitespace-nowrap"
                          >
                            [{content.projects.repoLabel} ↗]
                          </a>
                        )}
                      </div>
                    </div>

                    {project.scenes && project.scenes.length > 0 && (
                      <SceneTour
                        title={project.title}
                        scenes={project.scenes}
                        onExpand={openLightbox}
                      />
                    )}
                  </article>
                ) : null
              )}
            </div>
          </div>
        )}

        {activeSection === "hackathons" && (
          <div className="space-y-6">
            {/* Hackathons */}
            <div className="space-y-3">
              {visibleLines >= 1 && (
                <div className="text-[#4ade80] font-bold">
                  == {content.hackathons.hackathonsLabel.toUpperCase()} ==
                </div>
              )}

              {content.hackathons.items.map((hack, idx) =>
                visibleLines >= idx + 2 ? (
                  <article
                    key={hack.id}
                    className="p-4 border border-[#333333] bg-[#0c0c0c] space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-white">
                          {hack.name}
                          <span className="text-[#4ade80] font-normal ml-2">
                            · {hack.project}
                          </span>
                        </h3>
                        <p className="text-[#8a8a8a] text-xs mt-0.5">
                          {hack.organizer}
                        </p>
                      </div>
                      <span className="text-[#4ade80] text-xs shrink-0">
                        [{hack.date}]
                      </span>
                    </div>

                    <div className="text-xs text-[#e5e5e5] border-l-2 border-[#4ade80] pl-3 py-0.5">
                      {hack.role}
                    </div>

                    <p className="text-[#d4d4d4] max-w-[68ch]">{hack.summary}</p>

                    <ul className="space-y-1.5 text-[#b5b5b5]">
                      {hack.highlights.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#4ade80] shrink-0">-</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="text-xs text-[#737373]">
                      [{hack.stack.join(" | ")}]
                    </div>

                    {hack.screenshots && hack.screenshots.length > 0 && (
                      <SceneTour
                        title={hack.project}
                        scenes={hack.screenshots}
                        onExpand={openLightbox}
                      />
                    )}
                  </article>
                ) : null
              )}
            </div>

            {/* Certifications */}
            {visibleLines >= 2 + content.hackathons.items.length && (
              <div className="space-y-2.5 pt-2 border-t border-[#262626]">
                <div className="text-[#4ade80] font-bold">
                  == {content.hackathons.certsLabel.toUpperCase()} ==
                </div>

                <div className="space-y-2">
                  {content.hackathons.certifications.map((cert, idx) =>
                    visibleLines >=
                    2 + content.hackathons.items.length + idx + 1 ? (
                      <div
                        key={cert.id}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2 border-b border-[#1c1c1c] last:border-b-0"
                      >
                        <div>
                          <span className="text-[#e5e5e5]">{cert.title}</span>
                          <span className="text-[#737373] ml-2">
                            ({cert.issuer})
                          </span>
                        </div>
                        <span className="text-[#4ade80] shrink-0 text-xs">
                          {cert.date}
                        </span>
                      </div>
                    ) : null
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === "contact" && (
          <div className="space-y-5">
            {visibleLines >= 1 && (
              <p className="text-[#8a8a8a]"># {content.contact.subtitle}</p>
            )}

            <div className="space-y-2.5">
              {content.contact.profiles.map((profile, idx) =>
                visibleLines >= idx + 2 ? (
                  <div
                    key={profile.name}
                    className="grid grid-cols-[110px_1fr] items-baseline gap-2"
                  >
                    <span className="text-[#4ade80]">{profile.name}:</span>
                    <a
                      href={profile.url}
                      target={profile.type === "email" ? undefined : "_blank"}
                      rel={
                        profile.type === "email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="text-[#e5e5e5] hover:text-[#4ade80] hover:underline truncate"
                    >
                      {profile.handle} ↗
                    </a>
                  </div>
                ) : null
              )}
            </div>

            {visibleLines >= 2 + content.contact.profiles.length && (
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#262626]">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 bg-[#e5e5e5] text-[#0c0c0c] font-bold hover:bg-[#4ade80] transition-colors cursor-pointer whitespace-nowrap"
                >
                  [
                  {copied
                    ? content.contact.copiedEmail
                    : content.contact.copyEmail}
                  ]
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="px-3 py-1.5 border border-[#525252] text-[#e5e5e5] hover:border-[#4ade80] hover:text-[#4ade80] transition-colors cursor-pointer whitespace-nowrap"
                >
                  [{content.contact.openCv}]
                </button>
              </div>
            )}
          </div>
        )}

        {/* Active streaming cursor while stdout is printing */}
        {!isTypingCmd && isStreaming && (
          <div className="pt-2">
            <span
              className="inline-block w-2 h-3.5 bg-[#e5e5e5]"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      {/* Terminal Scene Lightbox Modal (with prev/next) */}
      {lightboxShots && lightboxShots[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/92 p-4 sm:p-8 flex items-center justify-center font-mono"
          onClick={() => setLightboxShots(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShots[lightboxIndex].caption}
        >
          <div
            className="w-full max-w-5xl bg-[#0c0c0c] border border-[#525252] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-[#262626] text-xs">
              <span className="text-[#d4d4d4] truncate">
                <span className="text-[#4ade80]">$ view </span>
                {lightboxShots[lightboxIndex].label} ·{" "}
                {lightboxShots[lightboxIndex].caption}
              </span>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + lightboxShots.length) %
                        lightboxShots.length
                    )
                  }
                  className="text-[#a3a3a3] hover:text-white cursor-pointer"
                >
                  [&lt; Prev]
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % lightboxShots.length
                    )
                  }
                  className="text-[#a3a3a3] hover:text-white cursor-pointer"
                >
                  [Next &gt;]
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxShots(null)}
                  className="text-[#e5e5e5] hover:text-[#4ade80] cursor-pointer"
                >
                  [ESC / X]
                </button>
              </div>
            </div>
            <div className="bg-[#090909] p-2 sm:p-3 flex items-center justify-center max-h-[75dvh] overflow-auto">
              <img
                src={lightboxShots[lightboxIndex].src}
                alt={lightboxShots[lightboxIndex].alt}
                className="max-w-full max-h-[70dvh] object-contain"
              />
            </div>
            <div className="px-4 py-2.5 border-t border-[#262626] text-xs text-[#b5b5b5]">
              <span className="text-[#4ade80] mr-1.5">
                {lightboxShots[lightboxIndex].techPrefix}
              </span>
              {lightboxShots[lightboxIndex].techNote}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
