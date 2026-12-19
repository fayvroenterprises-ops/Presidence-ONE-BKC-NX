import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, PROJECT_DATA } from '../data/projectData';
import {
  LeadSubmissionResult,
  submitLead,
} from '../services/leadSubmission';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import {
  ENQUIRY_TYPE_OPTIONS,
  EnquiryType,
  validateFullName,
  validateIndianMobile,
  validateOptionalEmail,
} from '../utils/validation';

interface EnquirySectionProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
  onLeadConfirmed?: () => void;
}

export function EnquirySection({
  onOpenEnquiry,
  onLeadConfirmed,
}: EnquirySectionProps) {
  const { enquiry, offerHighlight, verifiedProjectRera, footerConsultant } = PROJECT_DATA;
  const [primaryPhone, secondaryPhone] = footerConsultant.phones;

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Price Details');
  const [errors, setErrors] = useState<{
    fullName?: string;
    mobile?: string;
    email?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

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
      source: 'Page Enquiry Section',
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
    <section
      id="enquire"
      className="py-20 md:py-28 bg-[#FAF8F3] text-[#07172B] border-t border-[#07172B]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Project Details Only (No Consultant Branding) */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold mb-4">
              {PROJECT_DATA.projectName} · {PROJECT_DATA.hero.microLocation}
            </p>
            <h2
              className="font-display font-medium text-[#07172B] leading-[1.1] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3.1rem)' }}
            >
              {enquiry.heading}
            </h2>
            <p className="mt-5 text-base text-[#3D4C5E] leading-relaxed">{enquiry.subheading}</p>

            <div className="mt-9 pt-8 border-t border-[#07172B]/10 space-y-5">
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#B8934A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs tracking-[0.12em] uppercase text-[#3D4C5E]">
                    Visiting Hours
                  </p>
                  <p className="text-sm font-medium text-[#07172B] mt-0.5">{enquiry.deskHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[#B8934A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs tracking-[0.12em] uppercase text-[#3D4C5E]">
                    Project MahaRERA Registration
                  </p>
                  <p className="text-sm font-semibold text-[#07172B] mt-0.5 tabular-nums">
                    {verifiedProjectRera} · Possession: {PROJECT_DATA.possessionDate}
                  </p>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={`tel:+91${primaryPhone}`}
                  onClick={() => trackPhoneClick(primaryPhone, 'Enquiry Section Call Now 1')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold tracking-[0.08em] uppercase text-[#FAF8F3] bg-[#07172B] hover:bg-[#0C213D] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D9B66E] shrink-0" />
                  <span>Call {primaryPhone}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(primaryPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(primaryPhone, 'Enquiry Section WhatsApp')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold tracking-[0.08em] uppercase text-[#07172B] bg-[#FAF8F3] border border-[#07172B]/25 hover:border-[#07172B] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#B8934A] shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
              <p className="text-xs text-[#3D4C5E] tabular-nums">
                Alternate Enquiry Line:{' '}
                <a
                  href={`tel:+91${secondaryPhone}`}
                  onClick={() => trackPhoneClick(secondaryPhone, 'Enquiry Section Call Now 2')}
                  className="font-semibold text-[#07172B] underline underline-offset-4 hover:text-[#B8934A]"
                >
                  +91 {secondaryPhone}
                </a>
              </p>
            </div>

            <div className="mt-8 bg-[#FFFFFF] border border-[#07172B]/10 p-6">
              <p className="text-xs tracking-[0.14em] uppercase text-[#B8934A] font-semibold">
                {offerHighlight.configuration}
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <span className="text-sm font-semibold text-[#07172B] tabular-nums">
                  {offerHighlight.carpetArea}
                </span>
                <span className="font-price text-2xl sm:text-3xl font-semibold text-[#07172B]">
                  {offerHighlight.price}
                </span>
              </div>
              <p className="text-xs text-[#3D4C5E] mt-1">
                {offerHighlight.priceQualifier} · Taxes, floor rise &amp; other charges extra, subject
                to developer confirmation
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry('Cost Sheet', 'Enquiry Section Request Detailed Cost Sheet')
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#FAF8F3] bg-[#07172B] hover:bg-[#0C213D] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#D9B66E]" />
                  <span>REQUEST COST SHEET</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry('Floor Plan', 'Enquiry Section Request Floor Plan')
                  }
                  className="inline-flex items-center justify-center px-4 py-3.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#07172B] border border-[#07172B]/25 hover:border-[#07172B] transition-colors whitespace-nowrap cursor-pointer"
                >
                  REQUEST FLOOR PLAN
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Project Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#07172B]/10 p-7 sm:p-10">
            {result ? (
              isSaved ? (
                <div className="py-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#07172B] flex items-center justify-center border border-[#D9B66E] shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-[#D9B66E]" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#07172B]">
                        Thank You! Our team will contact you shortly.
                      </h3>
                      <p className="mt-2 text-sm text-[#3D4C5E] leading-relaxed">
                        Your enquiry has been received successfully.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetSuccess}
                    className="px-6 py-4 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#FAF8F3] bg-[#07172B] hover:bg-[#0C213D] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <div className="py-4 space-y-5">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs tracking-[0.16em] uppercase text-red-700 font-semibold">
                        Unable to Save Enquiry
                      </p>
                      <h3 className="font-display text-3xl font-medium text-[#07172B] mt-1">
                        Please Try Again
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#3D4C5E] leading-relaxed">
                        {result.message}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors cursor-pointer"
                  >
                    Try Again
                  </button>
                </div>
              )
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <label
                    htmlFor="inline-enquiry-type"
                    className="block text-xs tracking-[0.14em] uppercase text-[#3D4C5E] font-medium mb-2.5"
                  >
                    Enquiry Type
                  </label>
                  <div
                    id="inline-enquiry-type"
                    className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 p-1 bg-[#FAF8F3] border border-[#07172B]/10"
                  >
                    {ENQUIRY_TYPE_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setEnquiryType(option)}
                        className={`py-2.5 px-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          enquiryType === option
                            ? 'bg-[#07172B] text-[#FAF8F3]'
                            : 'text-[#3D4C5E] hover:text-[#07172B]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inline-fullname"
                      className="block text-xs tracking-[0.12em] uppercase text-[#3D4C5E] font-medium mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inline-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 focus:outline-none focus:border-[#07172B]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inline-phone"
                      className="block text-xs tracking-[0.12em] uppercase text-[#3D4C5E] font-medium mb-2"
                    >
                      Mobile Number *
                    </label>
                    <div className="flex items-stretch">
                      <span className="inline-flex items-center px-3 text-sm font-semibold text-[#07172B] bg-[#EFECE4] border border-r-0 border-[#07172B]/20 tabular-nums">
                        +91
                      </span>
                      <input
                        id="inline-phone"
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="10-digit Indian mobile"
                        className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 tabular-nums focus:outline-none focus:border-[#07172B]"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.mobile}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inline-email"
                    className="block text-xs tracking-[0.12em] uppercase text-[#3D4C5E] font-medium mb-2"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="inline-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 focus:outline-none focus:border-[#07172B]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] disabled:opacity-65 disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07172B]"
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
                  <p className="mt-3 text-xs text-[#3D4C5E] leading-relaxed">
                    Your details are submitted securely so our team can contact you with pricing,
                    floor plans, and project availability.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
