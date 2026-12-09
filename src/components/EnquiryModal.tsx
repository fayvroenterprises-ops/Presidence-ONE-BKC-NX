import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  X,
} from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import {
  LeadSubmissionResult,
  submitLead,
} from '../services/leadSubmission';
import { trackBrochureEnquiry } from '../utils/analytics';
import {
  ENQUIRY_TYPE_OPTIONS,
  EnquiryType,
  validateFullName,
  validateIndianMobile,
  validateOptionalEmail,
} from '../utils/validation';

interface EnquiryModalProps {
  isOpen: boolean;
  initialEnquiryType: EnquiryType;
  enquirySource: string;
  onClose: () => void;
}

const POPUP_BENEFITS = [
  'Latest Pricing',
  'Floor Plans',
  'Project Information',
] as const;

export function EnquiryModal({
  isOpen,
  initialEnquiryType,
  enquirySource,
  onClose,
}: EnquiryModalProps) {
  const [enquiryType, setEnquiryType] =
    useState<EnquiryType>(initialEnquiryType);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    mobile?: string;
    email?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  useEffect(() => {
    setEnquiryType(initialEnquiryType);
    setErrors({});
    setResult(null);
    setIsSubmitting(false);
    if (isOpen && initialEnquiryType === 'Brochure') {
      trackBrochureEnquiry(enquirySource, 'opened');
    }
  }, [initialEnquiryType, enquirySource, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nameError = validateFullName(fullName);
    const mobileCheck = validateIndianMobile(mobile);
    const emailError = validateOptionalEmail(email);

    if (nameError || !mobileCheck.valid || emailError) {
      setErrors({
        fullName: nameError,
        mobile: mobileCheck.error,
        email: emailError,
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const submission = await submitLead({
      name: fullName,
      mobile: mobileCheck.normalized,
      email,
      enquiryType,
      source: enquirySource,
    });

    setIsSubmitting(false);
    setResult(submission);
  };

  const isSaved = result?.status === 'confirmed' || result?.status === 'duplicate';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#07172B]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#FAF8F3] text-[#07172B] border border-[#D9B66E]/60 shadow-2xl relative max-h-[94vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry popup"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 flex items-center justify-center bg-[#07172B] text-[#FAF8F3] border border-[#D9B66E]/50 hover:bg-[#D9B66E] hover:text-[#07172B] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Column: Official Project Elevation Visual */}
        <div className="md:col-span-5 relative min-h-[190px] md:min-h-full bg-[#07172B] overflow-hidden flex flex-col justify-end">
          <img
            src={PROJECT_DATA.hero.imageSrc}
            alt={PROJECT_DATA.hero.imageAlt}
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07172B] via-[#07172B]/55 to-[#07172B]/20" />

          <div className="relative z-10 p-6 sm:p-7 text-[#FAF8F3]">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#D9B66E] font-semibold">
              {PROJECT_DATA.projectName}
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-[#CBD5E1]">
              {PROJECT_DATA.location}
            </p>
            <div className="mt-4 pt-4 border-t border-white/15 flex flex-wrap gap-x-4 gap-y-1 text-[11px] tracking-wider uppercase text-[#FAF8F3]/90">
              <span>2.75 Acres</span>
              <span>·</span>
              <span>7 Towers</span>
              <span>·</span>
              <span>G+22 Storeys</span>
            </div>
          </div>
        </div>

        {/* Right Column: White/Ivory Enquiry Form */}
        <div className="md:col-span-7 bg-[#FAF8F3] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#B8934A] font-semibold pr-10">
              {PROJECT_DATA.projectName}
            </p>
            <h3
              id="enquiry-modal-title"
              className="font-display text-3xl sm:text-[34px] font-semibold text-[#07172B] leading-tight mt-1 pr-8"
            >
              ENQUIRE NOW
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#3D4C5E]">
              Discover your new address at Kurla West, Mumbai.
            </p>

            {/* Exclusive Configuration & Offer Box */}
            <div className="mt-4 bg-[#FFFFFF] border border-[#D9B66E]/60 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#07172B]">
                  2 BHK RESIDENCE
                </p>
                <p className="text-[11px] tracking-[0.08em] uppercase text-[#3D4C5E] tabular-nums">
                  630 SQ. FT. CARPET AREA
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-display text-2xl font-bold text-[#07172B] leading-none tabular-nums">
                  ₹1.63 CR++
                </p>
                <p className="text-[10px] tracking-[0.12em] uppercase text-[#B8934A] font-semibold mt-0.5">
                  NEGOTIABLE ONWARDS
                </p>
              </div>
            </div>

            {result ? (
              isSaved ? (
                <div className="mt-5 p-6 bg-[#FFFFFF] border border-[#D9B66E]/70 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-[#07172B] flex items-center justify-center border border-[#D9B66E]">
                    <CheckCircle2 className="w-6 h-6 text-[#D9B66E]" />
                  </div>

                  <div>
                    <h4 className="font-display text-3xl font-semibold text-[#07172B]">
                      Thank You!
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#B8934A]">
                      Our team will contact you shortly.
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[#3D4C5E] leading-relaxed">
                      Your enquiry has been received successfully.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col gap-2.5">
                    {PROJECT_DATA.brochureAvailable && (
                      <a
                        href={PROJECT_DATA.brochurePdfPath}
                        download="Presidence_One_BKC_NEX_Brochure.pdf"
                        className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>DOWNLOAD OFFICIAL BROCHURE (PDF)</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full inline-flex items-center justify-center px-5 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#FAF8F3] bg-[#07172B] hover:bg-[#0C213D] transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-5 p-5 bg-[#FFFFFF] border border-red-700/25 space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#07172B]">
                        Unable to Save Enquiry
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#3D4C5E] leading-relaxed">
                        {result.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors cursor-pointer"
                    >
                      Try Again
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 text-xs font-medium text-[#3D4C5E] hover:text-[#07172B] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
                <div>
                  <label
                    htmlFor="modal-enquiry-type"
                    className="block text-[11px] tracking-[0.12em] uppercase text-[#3D4C5E] font-medium mb-1.5"
                  >
                    Enquiry Type
                  </label>
                  <div
                    id="modal-enquiry-type"
                    className="grid grid-cols-2 sm:grid-cols-3 gap-1.5"
                  >
                    {ENQUIRY_TYPE_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setEnquiryType(option)}
                        className={`py-2 px-2 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                          enquiryType === option
                            ? 'bg-[#07172B] text-[#FAF8F3] border-[#07172B]'
                            : 'bg-[#FFFFFF] text-[#3D4C5E] border-[#07172B]/15 hover:border-[#07172B]/45 hover:text-[#07172B]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-fullname"
                    className="block text-[11px] tracking-[0.12em] uppercase text-[#3D4C5E] font-medium mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 focus:outline-none focus:border-[#07172B]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="modal-mobile"
                      className="block text-[11px] tracking-[0.12em] uppercase text-[#3D4C5E] font-medium mb-1"
                    >
                      Mobile Number *
                    </label>
                    <div className="flex items-stretch">
                      <span className="inline-flex items-center px-3 text-sm font-semibold text-[#07172B] bg-[#EFECE4] border border-r-0 border-[#07172B]/20 tabular-nums">
                        +91
                      </span>
                      <input
                        id="modal-mobile"
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 tabular-nums focus:outline-none focus:border-[#07172B]"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-red-700">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-[11px] tracking-[0.12em] uppercase text-[#3D4C5E] font-medium mb-1"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 focus:outline-none focus:border-[#07172B]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-4 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] disabled:opacity-65 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>SUBMITTING ENQUIRY...</span>
                    </>
                  ) : (
                    <span>GET PRICE &amp; AVAILABILITY DETAILS</span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* 3 Benefits Row */}
          <div className="mt-5 pt-4 border-t border-[#07172B]/10 grid grid-cols-3 gap-2 text-center">
            {POPUP_BENEFITS.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#07172B]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#B8934A] shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
