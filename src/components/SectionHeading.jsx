import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  accent = 'blue',
}) {
  const alignmentClass =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  const eyebrowColors =
    accent === 'orange'
      ? 'text-[#FF9D42] border-[#FF5722]/30 bg-[#141720]'
      : 'text-[#42D9FF] border-[#168BFF]/30 bg-[#141720]';

  const dotColor = accent === 'orange' ? 'bg-[#FF5722]' : 'bg-[#168BFF]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-2xl mb-12 md:mb-14 ${alignmentClass}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1 mb-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase rounded-full border ${eyebrowColors}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#F4F6FA] leading-[1.15] font-[var(--font-display)]">
        {title}
      </h2>
      <div className="w-16 h-[2px] mt-3.5 rounded-full bg-gradient-to-r from-[#168BFF] via-[#42D9FF] to-[#FF5722]" />
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-[#A5ADBA] leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
