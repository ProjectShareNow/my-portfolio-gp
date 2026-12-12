import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Fuel,
  GitBranch,
  HardDrive,
  Info,
  Layers,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const ICON_MAP = {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Fuel,
  GitBranch,
  HardDrive,
  Info,
  Layers,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wrench,
};

const SECTION_LINKS = [
  { id: 'modal-overview', label: '1. Overview' },
  { id: 'modal-features', label: '2. Key Features' },
  { id: 'modal-tech', label: '3. Technologies' },
  { id: 'modal-challenges', label: '4. Challenges' },
  { id: 'modal-outcomes', label: '5. Outcomes' },
];

export default function ProjectModal({ project, onClose }) {
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  const scrollToModalSection = (sectionId) => {
    const container = scrollContainerRef.current;
    const target = document.getElementById(sectionId);
    if (container && target) {
      const containerTop = container.getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top;
      container.scrollTo({
        top: container.scrollTop + (targetTop - containerTop) - 20,
        behavior: 'smooth',
      });
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center md:p-6 bg-black/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full md:h-auto md:max-h-[92vh] md:max-w-5xl flex flex-col bg-[#08090D] md:rounded-2xl border-0 md:border md:border-[#1B202B] shadow-2xl overflow-hidden"
          >
            {/* Sticky Top Bar */}
            <div className="shrink-0 px-4 sm:px-6 lg:px-8 py-3.5 bg-[#10131B]/95 backdrop-blur-xl border-b border-[#1B202B] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-[#141720] text-[#F4F6FA] border border-[#1B202B] hover:border-[#168BFF]/60 hover:text-[#42D9FF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Projects
              </button>

              {/* Quick Section Jump Navigation */}
              <div className="hidden lg:flex items-center gap-1.5">
                {SECTION_LINKS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToModalSection(sec.id)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#A5ADBA] hover:text-[#F4F6FA] hover:bg-[#141720] transition-colors cursor-pointer"
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project presentation"
                className="p-2 rounded-xl bg-[#141720] border border-[#1B202B] text-[#A5ADBA] hover:text-[#F4F6FA] hover:border-[#FF5722]/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8 space-y-10"
            >
              {/* Header */}
              <div className="space-y-4 pb-6 border-b border-[#1B202B]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#141720] text-[#42D9FF] border border-[#168BFF]/30">
                      <UserCheck className="w-3.5 h-3.5" />
                      {project.role}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#141720] text-[#FF9D42] border border-[#FF5722]/30">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.timeline}
                    </span>
                  </div>

                  <div>
                    <h2
                      id="project-modal-title"
                      className="text-3xl sm:text-4xl font-bold text-[#F4F6FA] font-[var(--font-display)] tracking-tight"
                    >
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-base sm:text-lg font-medium text-[#42D9FF]">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#A5ADBA] leading-relaxed max-w-3xl">
                    {project.description}
                  </p>

                  {(project.githubUrl || project.liveUrl) && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-[#141720] text-[#F4F6FA] border border-[#1B202B] hover:border-[#168BFF]/60 transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                          GitHub Repository
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-[#168BFF] text-white"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View Live Project
                        </a>
                      )}
                    </div>
                  )}
              </div>

              {/* Mobile Quick-Jump Pills */}
              <div className="flex lg:hidden flex-wrap gap-2 pb-2 border-b border-[#1B202B]">
                {SECTION_LINKS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToModalSection(sec.id)}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#141720] text-[#A5ADBA] border border-[#1B202B] hover:text-[#F4F6FA]"
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              {/* 1. Overview */}
              <section id="modal-overview" className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#141720] border border-[#168BFF]/35 flex items-center justify-center text-[#42D9FF]">
                    <Info className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#F4F6FA] font-[var(--font-display)]">
                      1. Overview
                    </h3>
                    <div className="w-12 h-[2px] mt-1 rounded-full bg-gradient-to-r from-[#168BFF] to-[#FF5722]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#141720] border border-[#1B202B] p-5">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#42D9FF] mb-1.5">
                      What It Is
                    </p>
                    <p className="text-sm text-[#A5ADBA] leading-relaxed">
                      {project.overview.whatItIs}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#141720] border border-[#1B202B] p-5">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#FF9D42] mb-1.5">
                      Why It Was Developed
                    </p>
                    <p className="text-sm text-[#A5ADBA] leading-relaxed">
                      {project.overview.whyDeveloped}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#141720] border border-[#1B202B] p-5">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#42D9FF] mb-1.5">
                      Problem Addressed
                    </p>
                    <p className="text-sm text-[#A5ADBA] leading-relaxed">
                      {project.overview.problemSolved}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#141720] border border-[#1B202B] p-5">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#FF9D42] mb-1.5">
                      Intended Users
                    </p>
                    <p className="text-sm text-[#A5ADBA] leading-relaxed">
                      {project.overview.intendedUsers}
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. Key Features */}
              <section id="modal-features" className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#141720] border border-[#FF5722]/35 flex items-center justify-center text-[#FF9D42]">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#F4F6FA] font-[var(--font-display)]">
                      2. Key Features
                    </h3>
                    <div className="w-12 h-[2px] mt-1 rounded-full bg-gradient-to-r from-[#FF5722] to-[#168BFF]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.features.map((feat) => {
                    const Icon = ICON_MAP[feat.icon] || CheckCircle2;
                    return (
                      <div
                        key={feat.title}
                        className="rounded-xl bg-[#141720] border border-[#1B202B] p-5 hover:border-[#168BFF]/45 transition-colors flex items-start gap-3.5"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[#10131B] border border-[#1B202B] flex items-center justify-center text-[#42D9FF] shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-semibold text-[#F4F6FA] font-[var(--font-display)]">
                            {feat.title}
                          </h4>
                          <p className="mt-1.5 text-sm text-[#A5ADBA] leading-relaxed">
                            {feat.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 3. Technologies Used */}
              <section id="modal-tech" className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#141720] border border-[#168BFF]/35 flex items-center justify-center text-[#42D9FF]">
                    <Cpu className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#F4F6FA] font-[var(--font-display)]">
                      3. Technologies Used
                    </h3>
                    <div className="w-12 h-[2px] mt-1 rounded-full bg-gradient-to-r from-[#168BFF] to-[#FF5722]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {project.techStack.map((item) => {
                    const Icon = ICON_MAP[item.icon] || Code2;
                    return (
                      <div
                        key={item.name}
                        className="rounded-xl bg-[#141720] border border-[#1B202B] p-4 flex items-center gap-3 hover:border-[#168BFF]/50 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#10131B] border border-[#1B202B] flex items-center justify-center text-[#42D9FF] shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#F4F6FA] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#A5ADBA] truncate">{item.category}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 4. Challenges */}
              <section id="modal-challenges" className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#141720] border border-[#FF5722]/35 flex items-center justify-center text-[#FF9D42]">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#F4F6FA] font-[var(--font-display)]">
                      4. Challenges
                    </h3>
                    <div className="w-12 h-[2px] mt-1 rounded-full bg-gradient-to-r from-[#FF5722] to-[#168BFF]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.challenges.map((challenge) => {
                    const Icon = ICON_MAP[challenge.icon] || AlertTriangle;
                    return (
                      <div
                        key={challenge.area}
                        className="rounded-xl bg-[#141720] border border-[#1B202B] p-5 flex items-start gap-3.5"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#10131B] border border-[#FF5722]/30 flex items-center justify-center text-[#FF9D42] shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-semibold text-[#F4F6FA] font-[var(--font-display)]">
                            {challenge.area}
                          </h4>
                          <p className="mt-1.5 text-sm text-[#A5ADBA] leading-relaxed">
                            {challenge.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 5. Outcomes */}
              <section id="modal-outcomes" className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#141720] border border-[#168BFF]/35 flex items-center justify-center text-[#42D9FF]">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#F4F6FA] font-[var(--font-display)]">
                      5. Outcomes
                    </h3>
                    <div className="w-12 h-[2px] mt-1 rounded-full bg-gradient-to-r from-[#168BFF] to-[#FF5722]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.outcomes.map((outcome) => {
                    const Icon = ICON_MAP[outcome.icon] || CheckCircle2;
                    return (
                      <div
                        key={outcome.title}
                        className="rounded-xl bg-[#141720] border border-[#1B202B] p-5 flex items-start gap-3.5"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#10131B] border border-[#168BFF]/30 flex items-center justify-center text-[#42D9FF] shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-semibold text-[#F4F6FA] font-[var(--font-display)]">
                            {outcome.title}
                          </h4>
                          <p className="mt-1.5 text-sm text-[#A5ADBA] leading-relaxed">
                            {outcome.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Bottom Back to Projects Action */}
              <div className="pt-4 border-t border-[#1B202B] flex justify-start">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-[#141720] text-[#F4F6FA] border border-[#168BFF]/45 hover:border-[#FF5722]/60 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#42D9FF]" />
                  Back to Projects
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
