import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, PROJECT_DATA } from '../data/projectData';
import {
  LeadSubmissionResult,
  submitLead,
} from '../services/leadSubmission';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import {
  EnquiryType,
  validateFullName,
  validateIndianMobile,
  validateOptionalEmail,
} from '../utils/validation';

interface DesktopEnquiryPanelProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
  onLeadConfirmed?: () => void;
}

export function DesktopEnquiryPanel({
  onOpenEnquiry,
  onLeadConfirmed,
}: DesktopEnquiryPanelProps) {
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

  const primaryPhone = PROJECT_DATA.footerConsultant.phones[0];
  const whatsappUrl = buildWhatsAppUrl(
    primaryPhone,
    'Hi, I am interested in Presidence One BKC NEX (2 BHK, 630 sq. ft.) at LBS Marg, Kurla West. Please share price details & site visit slots.'
  );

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
      enquiryType: 'Price Details',
      source: 'Right Enquiry Panel',
    });

    setIsSubmitting(false);
    setResult(submission);

    if (submission.status === 'confirmed' || submission.status === 'duplicate') {
      onLeadConfirmed?.();
    }
  };

  const isSaved = result?.status === 'confirmed' || result?.status === 'duplicate';

  const handleResetSuccess = () => {
    setFullName('');
    setMobile('');
    setEmail('');
    setResult(null);
  };

  return (
    <>
      {/* Fixed Right-Side Desktop Enquiry Dock */}
      <aside
        aria-label="Quick Property Enquiry Panel"
        className="hidden xl:flex flex-col justify-between fixed top-0 right-0 bottom-0 w-[320px] z-30 bg-[#07172B] text-[#FAF8F3] border-l border-[#D9B66E]/25 px-6 py-7 overflow-y-auto"
      >
        <div>
          <div className="pb-5 border-b border-white/10">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#D9B66E] font-semibold">
              {PROJECT_DATA.projectName}
            </p>
            <p className="mt-0.5 text-[11px] text-[#CBD5E1]/85">
              {PROJECT_DATA.hero.microLocation}
            </p>
            <p className="font-display text-3xl font-medium text-[#FAF8F3] mt-1.5 leading-tight">
              ENQUIRE NOW
            </p>
            <p className="mt-2 text-xs text-[#CBD5E1] tabular-nums">
              2 BHK Residences · 630 Sq. Ft.
            </p>
            <p className="mt-1 text-base font-price font-semibold text-[#D9B66E]">
              ₹1.63 Cr++{' '}
              <span className="text-[10px] font-sans tracking-[0.12em] uppercase font-semibold text-[#FAF8F3]">
                Onwards
              </span>
            </p>
          </div>

          {result ? (
            isSaved ? (
              <div className="mt-6 p-5 bg-[#0C213D] border border-[#D9B66E]/55 text-center space-y-3.5">
                <div className="mx-auto w-10 h-10 rounded-full bg-[#07172B] flex items-center justify-center border border-[#D9B66E]">
                  <CheckCircle2 className="w-5 h-5 text-[#D9B66E]" />
                </div>
                <div>
                  <p className="font-display text-xl font-semibold text-[#FAF8F3]">
                    Thank You! Our team will contact you shortly.
                  </p>
                  <p className="mt-1.5 text-xs text-[#CBD5E1] leading-relaxed">
                    Your enquiry has been received successfully.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetSuccess}
                  className="w-full py-2.5 px-4 text-xs font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="mt-6 p-4 bg-[#0C213D] border border-red-400/35 space-y-3.5">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#E6C98A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]">
                      Unable to Save Enquiry
                    </p>
                    <p className="mt-1 text-xs text-[#CBD5E1] leading-relaxed">
                      {result.message}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="w-full py-2.5 px-4 text-xs font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            )
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="dock-fullname"
                  className="block text-[11px] tracking-[0.12em] uppercase text-[#CBD5E1] font-medium mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="dock-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0C213D] border border-white/15 text-[#FAF8F3] placeholder:text-[#CBD5E1]/45 focus:outline-none focus:border-[#D9B66E]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#E6C98A]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="dock-mobile"
                  className="block text-[11px] tracking-[0.12em] uppercase text-[#CBD5E1] font-medium mb-1.5"
                >
                  Mobile Number *
                </label>
                <div className="flex items-stretch">
                  <span className="inline-flex items-center px-2.5 text-xs font-semibold text-[#D9B66E] bg-[#091B33] border border-r-0 border-white/15 tabular-nums">
                    +91
                  </span>
                  <input
                    id="dock-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3 py-2.5 text-sm bg-[#0C213D] border border-white/15 text-[#FAF8F3] placeholder:text-[#CBD5E1]/45 tabular-nums focus:outline-none focus:border-[#D9B66E]"
                  />
                </div>
                {errors.mobile && (
                  <p className="mt-1 text-xs text-[#E6C98A]">{errors.mobile}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="dock-email"
                  className="block text-[11px] tracking-[0.12em] uppercase text-[#CBD5E1] font-medium mb-1.5"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="dock-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0C213D] border border-white/15 text-[#FAF8F3] placeholder:text-[#CBD5E1]/45 focus:outline-none focus:border-[#D9B66E]"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#E6C98A]">{errors.email}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-3 text-[11px] font-bold tracking-[0.08em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] disabled:opacity-65 disabled:cursor-not-allowed transition-colors cursor-pointer text-center"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>GET PRICE &amp; AVAILABILITY DETAILS</span>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="pt-5 mt-6 border-t border-white/10 space-y-2.5">
          <button
            type="button"
            onClick={() => onOpenEnquiry('Site Visit', 'Right Panel Book Site Visit')}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF8F3] border border-[#D9B66E]/50 hover:border-[#D9B66E] hover:bg-[#0C213D] transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#D9B66E]" />
            <span>BOOK A SITE VISIT</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:+91${primaryPhone}`}
              onClick={() => trackPhoneClick(primaryPhone, 'Right Panel Call Now')}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#FAF8F3] bg-[#0C213D] border border-white/15 hover:border-[#D9B66E] hover:text-[#D9B66E] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#D9B66E] shrink-0" />
              <span>Call Now</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(primaryPhone, 'Right Panel WhatsApp')}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#E6C98A] bg-[#0C213D] border border-[#D9B66E]/35 hover:border-[#D9B66E] hover:text-[#FAF8F3] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#D9B66E] shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>

          <p className="text-[11px] text-[#CBD5E1]/70 text-center">
            2 BHK Cost Sheet · Floor Plan · Site Visit
          </p>
        </div>
      </aside>

      {/* Compact Sticky Mobile Action Bar with Call Now & WhatsApp */}
      <div
        role="region"
        aria-label="Mobile quick contact actions"
        className="xl:hidden fixed bottom-0 inset-x-0 z-40 bg-[#07172B]/98 backdrop-blur-md border-t border-[#D9B66E]/45 grid grid-cols-4 divide-x divide-white/10"
      >
        <a
          href={`tel:+91${primaryPhone}`}
          onClick={() => trackPhoneClick(primaryPhone, 'Mobile Sticky Call Now')}
          className="h-13 px-1.5 flex items-center justify-center gap-1 text-[11px] font-bold tracking-[0.04em] uppercase text-[#FAF8F3] hover:bg-[#0C213D] transition-colors whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#D9B66E] shrink-0" />
          <span>Call</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick(primaryPhone, 'Mobile Sticky WhatsApp')}
          className="h-13 px-1.5 flex items-center justify-center gap-1 text-[11px] font-bold tracking-[0.04em] uppercase text-[#E6C98A] hover:bg-[#0C213D] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#D9B66E] shrink-0" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenEnquiry('Site Visit', 'Mobile Sticky Book Site Visit')}
          className="h-13 px-1.5 flex items-center justify-center text-[11px] font-semibold tracking-[0.04em] uppercase text-[#FAF8F3] hover:bg-[#0C213D] transition-colors whitespace-nowrap cursor-pointer"
        >
          Site Visit
        </button>

        <button
          type="button"
          onClick={() => onOpenEnquiry('Price Details', 'Mobile Sticky Get Price Details')}
          className="h-13 px-1.5 flex items-center justify-center text-[11px] font-bold tracking-[0.04em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors whitespace-nowrap cursor-pointer"
        >
          Price
        </button>
      </div>
    </>
  );
}
