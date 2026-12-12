import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import SectionHeading from '../components/SectionHeading';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [preparedMailto, setPreparedMailto] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (preparedMailto) setPreparedMailto('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please fill in your name, email, subject, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const mailtoBody = `Hi Gokul,\n\n${message.trim()}\n\n---\nFrom: ${name.trim()} (${email.trim()})`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(mailtoBody)}`;

    setPreparedMailto(mailtoUrl);
  };

  return (
    <section
      id="contact"
      className="py-22 md:py-28 relative overflow-hidden bg-[#10131B] border-t border-[#1B202B]"
    >
      {/* Subtle Inferno-to-Electric ambient backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FF5722]/10 blur-[140px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#168BFF]/12 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          subtitle="Open to internships, entry-level software roles, and collaborative projects. Reach out directly or compose a message below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="relative group">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label={`Send email to ${PROFILE.email}`}
                className="block rounded-2xl card-cinematic card-cinematic-warm border p-5 pr-14 hover:-translate-y-0.5 transition-all cursor-pointer shadow-lg"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#10131B] border border-[#FF5722]/35 flex items-center justify-center text-[#FF9D42] shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-[#A5ADBA]">Email</p>
                    <p className="text-sm sm:text-base font-medium text-[#F4F6FA] group-hover:text-[#FF9D42] transition-colors break-all">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy contact address"
                className="absolute top-1/2 -translate-y-1/2 right-4 z-10 p-2 rounded-lg bg-[#10131B] border border-[#1B202B] text-[#A5ADBA] hover:text-[#F4F6FA] hover:border-[#FF5722]/60 transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl card-cinematic border p-5 transition-all hover:-translate-y-0.5 shadow-lg"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#10131B] border border-[#168BFF]/35 flex items-center justify-center text-[#42D9FF] shrink-0">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-[#A5ADBA]">LinkedIn</p>
                  <p className="text-sm sm:text-base font-medium text-[#F4F6FA] truncate">
                    linkedin.com/in/gokul-pavithran-99a519252
                  </p>
                </div>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl card-cinematic border p-5 transition-all hover:-translate-y-0.5 shadow-lg"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#10131B] border border-[#168BFF]/35 flex items-center justify-center text-[#42D9FF] shrink-0">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-[#A5ADBA]">GitHub</p>
                  <p className="text-sm sm:text-base font-medium text-[#F4F6FA] truncate">
                    github.com/ProjectShareNow
                  </p>
                </div>
              </div>
            </a>

            {/* Location Card */}
            <div className="rounded-2xl card-cinematic border p-5 shadow-lg">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#10131B] border border-[#FF5722]/30 flex items-center justify-center text-[#FF9D42] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A5ADBA]">Location</p>
                  <p className="text-sm sm:text-base font-medium text-[#F4F6FA]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl card-cinematic border p-6 sm:p-8 shadow-2xl"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#F4F6FA] mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#08090D] border border-[#1B202B] text-sm text-[#F4F6FA] placeholder-[#A5ADBA]/60 focus:outline-none focus:border-[#168BFF] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#F4F6FA] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#08090D] border border-[#1B202B] text-sm text-[#F4F6FA] placeholder-[#A5ADBA]/60 focus:outline-none focus:border-[#168BFF] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-[#F4F6FA] mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, internship, or collaboration"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#08090D] border border-[#1B202B] text-sm text-[#F4F6FA] placeholder-[#A5ADBA]/60 focus:outline-none focus:border-[#168BFF] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#F4F6FA] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#08090D] border border-[#1B202B] text-sm text-[#F4F6FA] placeholder-[#A5ADBA]/60 focus:outline-none focus:border-[#168BFF] transition-colors resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-[#FF9D42] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-white bg-[#168BFF] hover:bg-[#168BFF]/90 shadow-lg shadow-[#168BFF]/20 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>

              {preparedMailto && (
                <div className="p-4 rounded-xl bg-[#08090D] border border-[#168BFF]/40 space-y-2.5">
                  <p className="text-sm font-medium text-[#42D9FF]">
                    Your email draft is ready.
                  </p>
                  <p className="text-xs text-[#A5ADBA]">
                    Click below to open your email application with this message addressed to{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-[#FF9D42] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>
                  <a
                    href={preparedMailto}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[#141720] text-[#42D9FF] border border-[#168BFF]/40 hover:border-[#42D9FF] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Open in Email App
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
