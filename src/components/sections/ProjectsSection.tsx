import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { useLanguage } from "../../context/LanguageContext";
import { Section } from "../layout/Section";
import { ProjectCard } from "../ui/ProjectCard";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
    scale: 0.98,
  }),
};

export function ProjectsSection() {
  const { t } = useLanguage();
  const p = t.projects;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = p.items.length;

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const currentProject = p.items[currentIndex] ?? p.items[0];

  return (
    <Section id="projects" eyebrow={p.eyebrow} title={<>{p.heading}</>} description={p.description}>
      <div className="mx-auto max-w-3xl">
        {/* Carousel Container */}
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[var(--surface0)] text-[var(--subtext)] shadow-md backdrop-blur-sm transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--surface1)] hover:text-[var(--accent)] hover:scale-105 active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Central Card with horizontal slide animation */}
          <div className="relative min-w-0 flex-1 overflow-hidden py-1">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: 0.28,
                  ease: [0.25, 1, 0.5, 1],
                }}
                className="w-full"
              >
                <ProjectCard
                  project={currentProject}
                  labels={{
                    projectLabel: p.projectLabel,
                    highlights: p.highlights,
                    stack: p.stack,
                    details: p.details,
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[var(--surface0)] text-[var(--subtext)] shadow-md backdrop-blur-sm transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--surface1)] hover:text-[var(--accent)] hover:scale-105 active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Carousel Indicators & Counter */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
          {/* Pagination Dots */}
          <div className="flex items-center gap-2">
            {p.items.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to project ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex
                    ? "w-6 bg-[var(--accent)] shadow-sm shadow-[var(--accent)]/30"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Page Counter */}
          <span className="rounded-full border border-white/10 bg-[var(--surface0)] px-3 py-0.5 text-xs font-mono font-medium text-[var(--subtext)] shadow-sm">
            <span className="font-bold text-[var(--accent)]">{currentIndex + 1}</span> / {total}
          </span>
        </div>
      </div>
    </Section>
  );
}
