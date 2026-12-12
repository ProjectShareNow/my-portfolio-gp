import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import ResumePreviewModal from '../components/ResumePreviewModal';
import SectionHeading from '../components/SectionHeading';
import { PROFILE } from '../data/portfolioData';

export default function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section id="resume" className="py-22 md:py-28 relative bg-[#08090D]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum Vitae"
          subtitle="An overview of my education, technical stack, projects, and certifications. Preview or download the full PDF below."
          accent="orange"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-3xl mx-auto rounded-2xl bg-gradient-to-br from-[#141720] via-[#10131B] to-[#141720] border border-[#1B202B] p-7 sm:p-10 shadow-2xl overflow-hidden"
        >
          {/* Top electric-to-inferno hairline */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#168BFF] via-[#42D9FF] to-[#FF5722] opacity-75"
            aria-hidden="true"
          />

          {/* Subtle corner ambient lighting */}
          <div
            className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#168BFF]/12 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#FF5722]/10 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center text-center space-y-5">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F4F6FA] font-[var(--font-display)]">
              {PROFILE.name} — Resume
            </h3>

            <p className="text-sm sm:text-base text-[#A5ADBA] leading-relaxed max-w-2xl">
              Motivated MCA student and aspiring IT professional with hands-on experience in
              Flutter, Python, Firebase, and responsive web development. Seeking collaborative
              software development opportunities and internships.
            </p>

            <div className="pt-2 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-[#168BFF] hover:bg-[#168BFF]/90 shadow-lg shadow-[#168BFF]/20 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                View Preview Resume
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <ResumePreviewModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </section>
  );
}
