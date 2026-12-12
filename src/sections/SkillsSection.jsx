import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { SKILLS } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="skills" className="py-22 md:py-28 relative bg-[#08090D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, Frameworks & Tools"
          subtitle="Core technologies from my academic studies and practical project builds—organized cleanly without arbitrary proficiency percentages."
          accent="orange"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-5xl mx-auto rounded-2xl card-cinematic border p-6 sm:p-8 lg:p-10 shadow-xl overflow-hidden"
        >
          {/* Subtle Electric Blue to Inferno Orange top hairline */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#168BFF] via-[#42D9FF] to-[#FF5722] opacity-80"
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
            {SKILLS.map((skill, idx) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.025, 0.4), ease: 'easeOut' }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm sm:text-base font-medium bg-[#10131B] text-[#F4F6FA]/95 border border-[#1B202B] hover:border-[#168BFF]/60 hover:text-[#42D9FF] hover:-translate-y-0.5 transition-all"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    idx % 2 === 0 ? 'bg-[#168BFF]' : 'bg-[#FF5722]'
                  }`}
                  aria-hidden="true"
                />
                <span>{skill}</span>
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
