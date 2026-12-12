import { Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[#1B202B] bg-[#08090D] py-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#141720] border border-[#168BFF]/40 text-[#F4F6FA] font-bold text-xs font-[var(--font-display)]">
                {PROFILE.shortName}
              </span>
              <span className="font-semibold text-[#F4F6FA] font-[var(--font-display)] text-base">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#A5ADBA] flex items-center justify-center md:justify-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FF5722]" />
              {PROFILE.location}
            </p>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#A5ADBA]">
            {NAV_ITEMS.slice(0, 5).map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="hover:text-[#F4F6FA] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl bg-[#141720] border border-[#1B202B] text-[#A5ADBA] hover:text-[#42D9FF] hover:border-[#168BFF]/60 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl bg-[#141720] border border-[#1B202B] text-[#A5ADBA] hover:text-[#42D9FF] hover:border-[#168BFF]/60 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send Email"
              className="p-2.5 rounded-xl bg-[#141720] border border-[#1B202B] text-[#A5ADBA] hover:text-[#FF9D42] hover:border-[#FF5722]/60 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#1B202B] flex items-center justify-center text-center text-xs text-[#A5ADBA]">
          <p>{PROFILE.title}</p>
        </div>
      </div>
    </footer>
  );
}
