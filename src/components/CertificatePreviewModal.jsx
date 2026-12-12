import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BadgeCheck,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

function getIsImageCertificate(certificate) {
  if (!certificate) return false;
  if (certificate.fileType === 'image') return true;
  if (certificate.fileType === 'pdf') return false;
  const path = (certificate.fileUrl || '').toLowerCase();
  return IMAGE_EXTENSIONS.some((ext) => path.endsWith(ext));
}

export default function CertificatePreviewModal({ certificate, onClose }) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!certificate) return;
    setZoom(1);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [certificate, onClose]);

  if (typeof document === 'undefined') return null;

  const isImage = getIsImageCertificate(certificate);

  const handleZoomOut = () => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))));
  const handleZoomIn = () => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
  const handleZoomReset = () => setZoom(1);

  return createPortal(
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[90vh] sm:h-[88vh] flex flex-col rounded-2xl bg-[#10131B] border border-[#1B202B] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#1B202B] bg-[#141720]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#10131B] border border-[#168BFF]/35 flex items-center justify-center text-[#42D9FF] shrink-0">
                  {isImage ? (
                    <ImageIcon className="w-4 h-4" />
                  ) : (
                    <BadgeCheck className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3
                    id="certificate-modal-title"
                    className="text-sm sm:text-base font-semibold text-[#F4F6FA] font-[var(--font-display)] truncate"
                  >
                    {certificate.title}
                  </h3>
                  <p className="text-xs text-[#A5ADBA] truncate">
                    {certificate.issuer}
                    {certificate.issueDate ? ` · Issued ${certificate.issueDate}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isImage && (
                  <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#10131B] border border-[#1B202B]">
                    <button
                      type="button"
                      onClick={handleZoomOut}
                      aria-label="Zoom out certificate"
                      className="p-1 text-[#A5ADBA] hover:text-[#F4F6FA] transition-colors cursor-pointer"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="px-1.5 text-xs font-medium text-[#F4F6FA] tabular-nums">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={handleZoomIn}
                      aria-label="Zoom in certificate"
                      className="p-1 text-[#A5ADBA] hover:text-[#F4F6FA] transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleZoomReset}
                      aria-label="Reset zoom"
                      className="p-1 text-[#A5ADBA] hover:text-[#F4F6FA] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {certificate.credentialUrl && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-[#10131B] text-[#F4F6FA] border border-[#1B202B] hover:border-[#FF5722]/60 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-[#FF9D42]" />
                    <span className="hidden sm:inline">Verify</span>
                  </a>
                )}

                <a
                  href={certificate.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-[#10131B] text-[#F4F6FA] border border-[#1B202B] hover:border-[#168BFF]/60 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="p-1.5 rounded-lg bg-[#10131B] border border-[#1B202B] text-[#A5ADBA] hover:text-[#F4F6FA] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Preview Viewport */}
            <div className="flex-1 bg-[#08090D] relative overflow-auto">
              {isImage ? (
                <div className="min-h-full w-full flex items-center justify-center p-4 sm:p-8">
                  <img
                    src={certificate.fileUrl}
                    alt={`${certificate.title} certificate`}
                    style={{
                      transform: `scale(${zoom})`,
                      transformOrigin: 'center center',
                    }}
                    className="max-w-full max-h-[74vh] w-auto h-auto object-contain rounded-lg shadow-2xl border border-[#1B202B] transition-transform duration-200"
                  />
                </div>
              ) : (
                <object
                  key={certificate.fileUrl}
                  data={`${certificate.fileUrl}#toolbar=1&navpanes=0&view=FitH`}
                  type="application/pdf"
                  aria-label={`${certificate.title} PDF preview`}
                  className="w-full h-full min-h-[420px]"
                >
                  <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4 bg-[#08090D]">
                    <FileText className="w-12 h-12 text-[#42D9FF]" />
                    <h4 className="text-lg font-semibold text-[#F4F6FA] font-[var(--font-display)]">
                      Inline PDF preview is unavailable in this browser view
                    </h4>
                    <p className="text-sm text-[#A5ADBA] max-w-md">
                      You can open the original certificate PDF in a new browser tab or download a
                      copy directly.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={certificate.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#141720] text-[#F4F6FA] border border-[#1B202B] hover:border-[#168BFF]/60"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Open PDF in New Tab
                      </a>
                    </div>
                  </div>
                </object>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
