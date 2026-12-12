import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 85]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -26]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.11,
        delayChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden bg-[#08090D]"
    >
      {/* Opposing Electric Blue (left) & Inferno Orange (right) atmospheric lighting */}
      <motion.div
        style={{ y: bgParallaxY }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.06, 1],
              }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
                duration: 18,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Electric Blue / Cyan side */}
        <div className="absolute -top-32 -left-28 w-[30rem] h-[30rem] rounded-full bg-[#168BFF]/16 blur-[140px]" />
        <div className="absolute bottom-8 left-12 w-72 h-72 rounded-full bg-[#42D9FF]/8 blur-[120px]" />

        {/* Inferno Orange / Amber side */}
        <div className="absolute top-1/4 -right-28 w-[30rem] h-[30rem] rounded-full bg-[#FF5722]/14 blur-[145px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-64 rounded-full bg-[#FF9D42]/8 blur-[125px]" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1"
          >
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base font-semibold uppercase tracking-[0.22em] text-[#42D9FF] mb-3"
            >
              {PROFILE.greeting}
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-[4.35rem] font-bold tracking-tight text-[#F4F6FA] leading-[1.04] font-[var(--font-display)]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-4 text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#F4F6FA]/95 tracking-tight font-[var(--font-display)]"
            >
              Aspiring <span className="text-inferno">Professional</span>
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="w-24 h-[2px] mt-5 mx-auto lg:mx-0 rounded-full bg-gradient-to-r from-[#168BFF] via-[#42D9FF] to-[#FF5722]"
              aria-hidden="true"
            />

            <motion.p
              variants={itemVariants}
              className="mt-5 text-base sm:text-lg text-[#A5ADBA] leading-[1.78] max-w-2xl mx-auto lg:mx-0"
            >
              {PROFILE.heroSummary}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex items-center justify-center lg:justify-start"
            >
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-medium text-[#F4F6FA] bg-[#141720] border border-[#168BFF]/55 shadow-xl shadow-black/45 hover:border-[#FF5722]/70 hover:shadow-[0_12px_32px_-12px_rgba(22,139,255,0.3)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>More About Me</span>
                <ArrowDown className="w-4 h-4 text-[#42D9FF] group-hover:text-[#FF9D42] group-hover:translate-y-0.5 transition-all" />
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column - Profile Image */}
          <motion.div
            style={{ y: portraitParallaxY }}
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -10, 0],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 5.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="relative"
            >
              {/* Restrained split Electric Blue & Inferno ambient rim */}
              <div
                className="absolute -inset-5 rounded-full bg-gradient-to-tr from-[#168BFF]/25 via-transparent to-[#FF5722]/25 blur-2xl opacity-85 pointer-events-none"
                aria-hidden="true"
              />

              {/* Dark Rim Frame */}
              <div className="relative p-[2.5px] rounded-full bg-gradient-to-br from-[#168BFF]/80 via-[#1B202B] to-[#FF5722]/80 shadow-2xl shadow-black/75">
                <div className="p-1.5 rounded-full bg-[#08090D]">
                  <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border border-[#1B202B]">
                    <img
                      src={PROFILE.profileImage}
                      alt="Gokul Pavithran portrait"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
