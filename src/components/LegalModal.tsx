import { useEffect } from 'react';
import { X } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';

export type LegalDocumentType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  documentType: LegalDocumentType;
  onClose: () => void;
}

export function LegalModal({ documentType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!documentType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [documentType, onClose]);

  if (!documentType) return null;

  const isPrivacy = documentType === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07172B]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#FAF8F3] text-[#07172B] border border-[#D9B66E]/60 p-6 sm:p-8 relative max-h-[88vh] overflow-y-auto shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal information"
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center bg-[#07172B] text-[#FAF8F3] hover:bg-[#D9B66E] hover:text-[#07172B] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[11px] tracking-[0.18em] uppercase text-[#B8934A] font-semibold pr-10">
          {PROJECT_DATA.projectName}
        </p>
        <h3
          id="legal-modal-title"
          className="font-display text-3xl font-medium text-[#07172B] mt-1 pr-10"
        >
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h3>

        <div className="mt-5 space-y-4 text-sm text-[#3D4C5E] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                This website is an independent property marketing and enquiry website for{' '}
                <strong className="text-[#07172B]">{PROJECT_DATA.projectName}</strong>,{' '}
                {PROJECT_DATA.location}. It is not the official developer website.
              </p>
              <div>
                <h4 className="font-semibold text-[#07172B] mb-1">1. Information We Collect</h4>
                <p>
                  When you submit an enquiry form, we collect your name, mobile number, optional
                  email address, selected enquiry type, and page URL solely to respond to your
                  request for pricing, floor plans, project information, or scheduled site visits.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#07172B] mb-1">2. Use of Information</h4>
                <p>
                  Your contact details are used exclusively by the listed MahaRERA-registered
                  property consultant ({PROJECT_DATA.footerConsultant.name}, Registration{' '}
                  {PROJECT_DATA.footerConsultant.reraNumber}) to share requested project details
                  via phone call or direct communication. We do not sell or distribute your data to
                  third-party aggregators.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#07172B] mb-1">
                  3. Analytics &amp; Advertising Cookies
                </h4>
                <p>
                  Where configured, standard analytics or conversion measurement tools may record
                  page interactions and confirmed form submissions to evaluate marketing performance.
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                By accessing this website, you acknowledge and agree to the following terms
                governing enquiries for{' '}
                <strong className="text-[#07172B]">{PROJECT_DATA.projectName}</strong>.
              </p>
              <div>
                <h4 className="font-semibold text-[#07172B] mb-1">
                  1. Independent Marketing Website
                </h4>
                <p>{PROJECT_DATA.footerConsultant.disclaimer}</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#07172B] mb-1">
                  2. Indicative Pricing &amp; Specifications
                </h4>
                <p>
                  The showcased Exclusive 2 BHK Residence (630 sq. ft. carpet area) starting at
                  ₹1.63 Cr++ Negotiable Onwards is indicative. Final pricing, floor rise, taxes,
                  stamp duty, registration charges, availability, and specifications remain subject
                  to formal developer confirmation and official MahaRERA records (Project MahaRERA
                  Registration: {PROJECT_DATA.verifiedProjectRera}).
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#07172B] mb-1">
                  3. Visuals &amp; Representations
                </h4>
                <p>
                  Brochure renders and lifestyle impressions displayed on this website are for
                  representational and informational purposes. Prospective buyers should verify all
                  allotment terms directly against official developer documents prior to purchase.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-7 pt-5 border-t border-[#07172B]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF8F3] bg-[#07172B] hover:bg-[#0C213D] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
