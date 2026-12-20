import { useEffect, useState } from "react";
import type { NavItem } from "../../types/portfolio";
import { Container } from "./Container";

type NavLink = NavItem & { href?: string };

interface NavbarProps {
  items: NavLink[];
  brandText: string;
  primaryNavAriaLabel: string;
  openMenuAriaLabel: string;
  closeMenuAriaLabel: string;
}

const CTA_ID = "contact";

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled) return;

    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key, enabled]);

  return enabled ? active : null;
}

export function Navbar({
  items,
  brandText,
  primaryNavAriaLabel,
  openMenuAriaLabel,
  closeMenuAriaLabel,
}: NavbarProps) {
  const hash = useHash();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === hash;
  const setOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof value === "function" ? value(open) : value;
    setOpenAt(next ? hash : null);
  };
  const onBlog = hash.startsWith("#/blog");

  const sectionIds = items.filter((item) => !item.href).map((item) => item.id);
  const activeSection = useActiveSection(sectionIds, !onBlog);
  const activeId = onBlog ? "blog" : activeSection;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenAt(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = items.filter((item) => item.id !== CTA_ID);
  const cta = items.find((item) => item.id === CTA_ID);
  const hrefOf = (item: NavLink) => item.href ?? `#${item.id}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--base)]/85 backdrop-blur-md">
      <Container>
        <nav aria-label={primaryNavAriaLabel} className="flex items-center justify-between gap-6 py-3.5">
          <a
            href="#hero"
            className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.2em] text-white"
          >
            <span aria-hidden className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            {brandText}
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 xl:flex">
            {links.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={hrefOf(item)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--subtext)] hover:text-[var(--text)]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent)] transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              );
            })}

            {cta ? (
              <a
                href={hrefOf(cta)}
                className="ml-3 rounded-full ring-1 ring-inset ring-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--base)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {cta.label}
              </a>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? closeMenuAriaLabel : openMenuAriaLabel}
            aria-expanded={open}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl border border-white/10 bg-[var(--surface0)] xl:hidden"
          >
            <span
              className={`h-[2px] w-5 rounded-full bg-[var(--text)] transition-all duration-200 ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`h-[2px] w-5 rounded-full bg-[var(--text)] transition-all duration-200 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-[2px] w-5 rounded-full bg-[var(--text)] transition-all duration-200 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </button>
        </nav>

        {open && (
          <div className="mb-4 overflow-hidden rounded-xl border border-white/10 bg-[var(--surface0)] xl:hidden">
            <ul className="divide-y divide-white/10">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={hrefOf(item)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex items-center gap-3 border-l-2 px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--surface1)] text-[var(--accent)]"
                          : "border-transparent text-[var(--subtext)] hover:bg-[var(--surface1)] hover:text-[var(--text)]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}