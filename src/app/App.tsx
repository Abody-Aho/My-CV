import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Toaster } from 'sonner';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgress } from './components/ScrollProgress';
import { Navigation } from './components/Navigation';
import { BackToTop } from './components/BackToTop';
import { SEO } from './components/SEO';
import { CursorEffect } from './components/CursorEffect';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { GithubSection } from './components/sections/GithubSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { TechStackSection } from './components/sections/TechStackSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
          <SEO />
          <CursorEffect />

          <AnimatePresence mode="wait">
            {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
          </AnimatePresence>

          {!loading && (
            <>
              <ScrollProgress />
              <Navigation />

              <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <GithubSection />
                <ExperienceSection />
                <EducationSection />
                <TechStackSection />
                <ContactSection />
              </main>

              <Footer />
              <BackToTop />
            </>
          )}

          <Toaster
            position="top-right"
            richColors
            theme="dark"
            toastOptions={{
              style: {
                background: 'rgb(30 41 59)',
                color: 'white',
                border: '1px solid rgb(71 85 105)',
              },
            }}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;