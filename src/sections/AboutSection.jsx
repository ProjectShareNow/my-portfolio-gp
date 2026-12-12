import { motion } from 'framer-motion';
import { GraduationCap, Layers, Smartphone, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ABOUT_DATA } from '../data/portfolioData';

const ICON_MAP = {
  GraduationCap,
  Smartphone,
  Layers,
  Sparkles,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-22 md:py-28 relative bg-[#10131B]/85 border-y border-[#1B202B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              A Little About <span className="text-electric">My Journey</span>
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Minimalist Editorial Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6 rounded-2xl card-cinematic border p-7 sm:p-9 shadow-2xl overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#168BFF] via-[#42D9FF] to-[#FF5722] opacity-75"
              aria-hidden="true"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
              className="text-base sm:text-[17px] text-[#A5ADBA] leading-[1.85] max-w-prose"
            >
              I am <span className="font-semibold text-[#F4F6FA]">Gokul Pavithran</span>, a Computer
              Science graduate currently pursuing my{' '}
              <span className="font-medium text-[#42D9FF]">
                MCA at the College of Engineering Thalassery
              </span>
              . With a genuine passion for technology and innovation, I enjoy exploring new ideas,
              working on creative projects, and discovering how technology can make everyday tasks
              easier. My academic journey has helped me develop a foundation in{' '}
              <span className="font-medium text-[#F4F6FA]">
                programming, application development, web technologies, and problem-solving
              </span>
              . I am always enthusiastic about learning new skills, experimenting with different
              technologies, and{' '}
              <span className="font-medium text-[#FF9D42]">
                turning practical ideas into meaningful solutions
              </span>
              . I believe every project and learning experience is an opportunity to improve, grow,
              and move forward in the ever-evolving world of technology.
            </motion.p>
          </motion.div>

          {/* Highlight Cards (alternating blue & orange accents) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ABOUT_DATA.highlights.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Sparkles;
              const isWarm = idx % 2 === 1;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`group rounded-2xl border p-6 hover:-translate-y-1 shadow-xl ${
                    isWarm ? 'card-cinematic card-cinematic-warm' : 'card-cinematic'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-[#10131B] border flex items-center justify-center mb-4 group-hover:scale-105 transition-transform ${
                      isWarm
                        ? 'border-[#FF5722]/35 text-[#FF9D42]'
                        : 'border-[#168BFF]/35 text-[#42D9FF]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F4F6FA] font-[var(--font-display)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A5ADBA] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
