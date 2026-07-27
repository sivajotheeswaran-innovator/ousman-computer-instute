import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { NetworkBackdrop } from './components/three/NetworkBackdrop';
import { CursorGlow } from './components/CursorGlow';
import { Hero } from './components/sections/Hero';
import { WhyUs } from './components/sections/WhyUs';
import { Courses } from './components/sections/Courses';
import { StudentPortalPreview } from './components/sections/StudentPortalPreview';
import { Reviews } from './components/sections/Reviews';
import { EnrollForm } from './components/sections/EnrollForm';
import { Footer } from './components/sections/Footer';
import { MobileCtaBar } from './components/MobileCtaBar';

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [selectedCourse, setSelectedCourse] = useState<string | undefined>(undefined);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'why-us', 'courses', 'portal', 'reviews', 'enroll'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCourse = (courseName: string) => {
    setSelectedCourse(courseName);
    handleNavigate('enroll');
  };

  return (
    <div className="relative min-h-screen bg-void text-paper selection:bg-circuit-teal selection:text-void font-sans cursor-none sm:cursor-none">
      {/* Persistent 3D R3F Canvas Backdrop */}
      <NetworkBackdrop activeSection={activeSection} />

      {/* Cursor glow (hidden on touch / reduced-motion) */}
      <CursorGlow reducedMotion={reducedMotion} />

      {/* Sticky Header Navigation */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Page Flow */}
      <main className="relative z-10">
        <Hero onExploreCourses={() => handleNavigate('courses')} />
        <WhyUs />
        <Courses onSelectCourse={handleSelectCourse} />
        <StudentPortalPreview />
        <Reviews />
        <EnrollForm selectedCourse={selectedCourse} />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Mobile Floating Sticky CTA Bar */}
      <MobileCtaBar />
    </div>
  );
}
