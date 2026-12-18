import { Moon, Sun } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { Container } from "./Container";

export function Footer() {
  const { t, lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <footer className="border-t border-white/10 py-8">
      <Container>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-[var(--subtext)]">
            2024 - {new Date().getFullYear()} • {t.footer.brand}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.footer.themeToLightAriaLabel : t.footer.themeToDarkAriaLabel}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[var(--surface0)] text-[var(--subtext)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'hu' : 'en')}
              className="rounded-full border border-white/10 bg-[var(--surface0)] px-4 py-2 text-sm text-[var(--subtext)] transition-colors hover:border-[var(--accent)] hover:text-white"
            >
              {t.footer.langToggleLabel}
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
