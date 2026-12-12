import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Eye, Trophy } from 'lucide-react';
import CertificatePreviewModal from '../components/CertificatePreviewModal';
import SectionHeading from '../components/SectionHeading';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

export default function CertificationsSection() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section
      id="certifications"
      className="py-22 md:py-28 relative bg-[#10131B]/85 border-y border-[#1B202B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Verified Courses & Academic Honors"
          subtitle="Coursework certifications and academic rank recognitions documented in my resume."
        />

        {/* Certificates Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {CERTIFICATIONS.map((cert, idx) => {
            const isWarm = idx % 2 === 1;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`group rounded-2xl border p-6 sm:p-7 hover:-translate-y-1 shadow-xl flex flex-col justify-between ${
                  isWarm ? 'card-cinematic card-cinematic-warm' : 'card-cinematic'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl bg-[#10131B] border flex items-center justify-center ${
                        isWarm
                          ? 'border-[#FF5722]/35 text-[#FF9D42]'
                          : 'border-[#168BFF]/35 text-[#42D9FF]'
                      }`}
                    >
                      <BadgeCheck className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#10131B] text-[#A5ADBA] border border-[#1B202B]">
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#F4F6FA] font-[var(--font-display)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A5ADBA] leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {cert.fileUrl && (
                  <div className="mt-6 pt-4 border-t border-[#1B202B] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-[#10131B] text-[#F4F6FA] border transition-all hover:-translate-y-0.5 cursor-pointer ${
                        isWarm
                          ? 'border-[#FF5722]/50 hover:border-[#FF9D42] hover:text-[#FF9D42]'
                          : 'border-[#168BFF]/50 hover:border-[#42D9FF] hover:text-[#42D9FF]'
                      }`}
                    >
                      <Eye className="w-4 h-4" />
                      Preview Certificate
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Academic Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl card-cinematic border p-6 sm:p-8 shadow-xl"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Trophy className="w-5 h-5 text-[#FF9D42]" />
            <h3 className="text-lg font-bold text-[#F4F6FA] font-[var(--font-display)]">
              Academic Achievements
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ACHIEVEMENTS.map((ach, idx) => {
              const isWarm = idx % 2 === 1;
              return (
                <div
                  key={ach.id}
                  className="rounded-xl bg-[#10131B] border border-[#1B202B] p-5 flex items-start gap-3.5"
                >
                  <div
                    className={`w-9 h-9 rounded-lg bg-[#141720] border flex items-center justify-center shrink-0 mt-0.5 ${
                      isWarm
                        ? 'border-[#FF5722]/35 text-[#FF9D42]'
                        : 'border-[#168BFF]/35 text-[#42D9FF]'
                    }`}
                  >
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm sm:text-base font-semibold text-[#F4F6FA]">
                        {ach.title}
                      </h4>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#141720] border ${
                          isWarm
                            ? 'text-[#FF9D42] border-[#FF5722]/35'
                            : 'text-[#42D9FF] border-[#168BFF]/35'
                        }`}
                      >
                        {ach.metric}
                      </span>
                    </div>
                    <p className="text-xs text-[#A5ADBA] mt-1">{ach.institution}</p>
                    <p className="text-xs sm:text-sm text-[#A5ADBA] mt-2 leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <CertificatePreviewModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
