import { MotionConfig, motion } from 'framer-motion';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import AboutSection from './sections/AboutSection';
import CertificationsSection from './sections/CertificationsSection';
import ContactSection from './sections/ContactSection';
import EducationSection from './sections/EducationSection';
import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import ResumeSection from './sections/ResumeSection';
import SkillsSection from './sections/SkillsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090D] text-[#F4F6FA] overflow-x-hidden">
        {/* Subtle Architectural Grid */}
        <div
          className="fixed inset-0 bg-cinematic-grid opacity-55 pointer-events-none"
          aria-hidden="true"
        />

        {/* Light Film-Grain Texture Overlay */}
        <div
          className="fixed inset-0 film-grain-overlay pointer-events-none z-30"
          aria-hidden="true"
        />

        {/* Scroll Indicator + Back to Top */}
        <ScrollProgress />

        {/* Sticky Navigation */}
        <Navbar />

        {/* Main Content */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <CertificationsSection />
          <ResumeSection />
          <ContactSection />
        </motion.main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
