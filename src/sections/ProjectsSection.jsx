import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar } from 'lucide-react';
import ProjectModal from '../components/ProjectModal';
import SectionHeading from '../components/SectionHeading';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCardKeyDown = (e, project) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedProject(project);
    }
  };

  return (
    <section
      id="projects"
      className="py-22 md:py-28 relative bg-[#10131B]/85 border-y border-[#1B202B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects Built with Real-World Purpose"
          subtitle="Click any project card to explore its full overview, features, technologies, challenges, and outcomes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => {
            const isWarm = project.previewVariant !== 'borrownow';

            return (
              <motion.article
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`Open ${project.title} project details`}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => handleCardKeyDown(e, project)}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col h-full rounded-2xl border p-6 sm:p-8 hover:-translate-y-1.5 shadow-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] ${
                  isWarm ? 'card-cinematic card-cinematic-warm' : 'card-cinematic'
                }`}
              >
                {/* Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#10131B] border ${
                      isWarm
                        ? 'text-[#FF9D42] border-[#FF5722]/30'
                        : 'text-[#42D9FF] border-[#168BFF]/30'
                    }`}
                  >
                    {project.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#A5ADBA]">
                    <Calendar
                      className={`w-3.5 h-3.5 ${isWarm ? 'text-[#FF9D42]' : 'text-[#42D9FF]'}`}
                    />
                    {project.timeline}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3
                      className={`text-2xl sm:text-[1.7rem] font-bold text-[#F4F6FA] font-[var(--font-display)] transition-colors ${
                        isWarm ? 'group-hover:text-[#FF9D42]' : 'group-hover:text-[#42D9FF]'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[#A5ADBA] mt-0.5">{project.subtitle}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`p-2 rounded-xl bg-[#10131B] border border-[#1B202B] text-[#A5ADBA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ${
                      isWarm
                        ? 'group-hover:text-[#FF9D42] group-hover:border-[#FF5722]/60'
                        : 'group-hover:text-[#42D9FF] group-hover:border-[#168BFF]/60'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Short Description */}
                <p className="mt-3 mb-6 text-sm sm:text-base text-[#A5ADBA] leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="mt-auto pt-5 border-t border-[#1B202B] flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#10131B] text-[#F4F6FA]/90 border border-[#1B202B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
