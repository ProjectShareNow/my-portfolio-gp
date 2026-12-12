import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="py-22 md:py-28 relative bg-[#08090D]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Timeline"
          subtitle="A learning journey focused on technology, innovation, and continuous growth."
        />

        <div className="relative pl-7 sm:pl-10">
          {/* Vertical Electric Blue timeline line */}
          <div
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#168BFF] via-[#42D9FF] to-[#1B202B]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EDUCATION.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Electric Blue Timeline Dot */}
                <span
                  className="absolute -left-[22px] sm:-left-[31px] top-6 w-4 h-4 rounded-full bg-[#08090D] border-2 border-[#168BFF] shadow-[0_0_12px_rgba(22,139,255,0.65)]"
                  aria-hidden="true"
                />

                <div className="rounded-2xl card-cinematic border p-6 sm:p-7 shadow-xl">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#42D9FF] mb-1.5">
                        <GraduationCap className="w-4 h-4" />
                        <span>{item.institution}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#F4F6FA] font-[var(--font-display)]">
                        {item.degree}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.period && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#10131B] text-[#A5ADBA] border border-[#1B202B]">
                          <Calendar className="w-3.5 h-3.5 text-[#168BFF]" />
                          {item.period}
                        </span>
                      )}
                      {item.status && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#10131B] text-[#42D9FF] border border-[#168BFF]/35">
                          {item.status}
                        </span>
                      )}
                      {item.score && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#10131B] text-[#FF9D42] border border-[#FF5722]/40">
                          {item.score}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm sm:text-base text-[#A5ADBA] leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
