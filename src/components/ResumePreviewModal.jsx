import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumePreviewModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-[86vh] flex flex-col rounded-2xl bg-[#10131B] border border-[#1B202B] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#1B202B] bg-[#141720]">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#42D9FF]" />
                <h3
                  id="resume-modal-title"
                  className="text-base sm:text-lg font-semibold text-[#F4F6FA] font-[var(--font-display)]"
                >
                  {PROFILE.resumeFileName}
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-[#10131B] text-[#F4F6FA] border border-[#1B202B] hover:border-[#168BFF]/60 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Tab
                </a>
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-[#168BFF] text-white hover:bg-[#168BFF]/90 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-1.5 rounded-lg bg-[#10131B] border border-[#1B202B] text-[#A5ADBA] hover:text-[#F4F6FA] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* PDF Embed */}
            <div className="flex-1 bg-[#08090D] relative overflow-hidden">
              <object
                data={`${PROFILE.resumePath}#view=FitH`}
                type="application/pdf"
                aria-label="Gokul Pavithran Resume Preview"
                className="w-full h-full"
              >
                <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4 bg-[#08090D]">
                  <FileText className="w-12 h-12 text-[#42D9FF]" />
                  <h4 className="text-lg font-semibold text-[#F4F6FA] font-[var(--font-display)]">
                    Inline PDF preview is unavailable in this browser view
                  </h4>
                  <p className="text-sm text-[#A5ADBA] max-w-md">
                    You can open the full resume PDF in a new browser tab or download a copy directly.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={PROFILE.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#141720] text-[#F4F6FA] border border-[#1B202B] hover:border-[#168BFF]/60"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open PDF in New Tab
                    </a>
                    <a
                      href={PROFILE.resumePath}
                      download={PROFILE.resumeFileName}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#168BFF] text-white"
                    >
                      <Download className="w-4 h-4" />
                      Download Resume
                    </a>
                  </div>
                </div>
              </object>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
