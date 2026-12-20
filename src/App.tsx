import { useEffect, useRef } from "react";

import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { useRoute } from "./lib/useRoute";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { BlogPage } from "./components/pages/BlogPage";
import { AboutSection } from "./components/sections/AboutSection";
import { CareerGoalsSection } from "./components/sections/CareerGoalsSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { HeroSection } from "./components/sections/HeroSection";
import { NetworkingSection } from "./components/sections/NetworkingSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { TechnologiesSection } from "./components/sections/TechnologiesSection";

function AppInner() {
  const { t } = useLanguage();
  const route = useRoute();
  const previousRoute = useRef(route.name);

  useEffect(() => {
    const wasHome = previousRoute.current === "home";
    previousRoute.current = route.name;

    if (route.name !== "home") {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const id = window.location.hash.slice(1);
    if (id) {
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    } else if (!wasHome) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [route]);

  return (
    <div className="min-h-screen bg-[var(--base)] text-[var(--text)]">
      <Navbar
        items={t.nav}
        brandText={t.navbar.brandText}
        primaryNavAriaLabel={t.navbar.primaryNavAriaLabel}
        openMenuAriaLabel={t.navbar.openMenuAriaLabel}
        closeMenuAriaLabel={t.navbar.closeMenuAriaLabel}
      />

      <main>
        {route.name === "home" ? (
          <>
            <HeroSection />
            <ProjectsSection />
            <AboutSection />
            <ExperienceSection />
            <TechnologiesSection />
            <NetworkingSection />
            <CareerGoalsSection />
          </>
        ) : (
          <BlogPage route={route} />
        )}
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppInner />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
