import { Suspense, lazy } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/sections/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';

const AboutSection = lazy(() =>
  import('@/components/sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SkillsSection = lazy(() =>
  import('@/components/sections/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const AwsSection = lazy(() =>
  import('@/components/sections/AwsSection').then((m) => ({ default: m.AwsSection }))
);
const ProjectsSection = lazy(() =>
  import('@/components/sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const ExperienceTimelineSection = lazy(() =>
  import('@/components/sections/ExperienceTimelineSection').then((m) => ({
    default: m.ExperienceTimelineSection,
  }))
);
const CertificationsAchievementsSection = lazy(() =>
  import('@/components/sections/CertificationsAchievementsSection').then((m) => ({
    default: m.CertificationsAchievementsSection,
  }))
);
const ToolsSection = lazy(() =>
  import('@/components/sections/ToolsSection').then((m) => ({ default: m.ToolsSection }))
);
const ResumeContactSection = lazy(() =>
  import('@/components/sections/ResumeContactSection').then((m) => ({
    default: m.ResumeContactSection,
  }))
);
const Footer = lazy(() =>
  import('@/components/sections/Footer').then((m) => ({ default: m.Footer }))
);

function SectionFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20">
      <div className="h-44 rounded-3xl glass-panel animate-pulse" />
    </div>
  );
}

function PortfolioShell() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-[#F9FAFB] transition-colors duration-300">
      {/* Top Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-400"
      />

      <Navbar />

      <main>
        <HeroSection />
        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
          <SkillsSection />
          <AwsSection />
          <ProjectsSection />
          <ExperienceTimelineSection />
          <CertificationsAchievementsSection />
          <ToolsSection />
          <ResumeContactSection />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <PortfolioShell />
      </MotionConfig>
    </ThemeProvider>
  );
}
