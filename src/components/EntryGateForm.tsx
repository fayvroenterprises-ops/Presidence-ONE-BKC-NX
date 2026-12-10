import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { LeadSubmissionResult, submitLead } from '../services/leadSubmission';
import {
  validateFullName,
  validateIndianMobile,
  validateOptionalEmail,
} from '../utils/validation';

interface EntryGateFormProps {
  onUnlock: () => void;
}

export function EntryGateForm({ onUnlock }: EntryGateFormProps) {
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

  const isConfirmed =
    result?.status === 'confirmed' || result?.status === 'duplicate';

  useEffect(() => {
    if (!isConfirmed) return;
    const timer = window.setTimeout(() => {
      onUnlock();
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [isConfirmed, onUnlock]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isConfirmed) return;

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
      source: 'Website Entry Form',
    });

    setIsSubmitting(false);
    setResult(submission);
  };

  return (
    <div className="min-h-screen w-full bg-[#07172B] text-[#FAF8F3] relative flex items-center justify-center p-4 sm:p-8 overflow-x-hidden">
      {/* Subtle Elevation Backdrop */}
      <div aria-hidden="true" className="fixed inset-0 z-0">
        <img
          src={PROJECT_DATA.hero.imageSrc}
          alt=""
          loading="eager"
          className="w-full h-full object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#07172B]/95 via-[#07172B]/85 to-[#0C213D]/95" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 border border-[#D9B66E]/60 shadow-2xl bg-[#FAF8F3]"
      >
        {/* Left Brand Showcase Column */}
        <div className="lg:col-span-5 relative bg-[#07172B] text-[#FAF8F3] min-h-[220px] lg:min-h-full flex flex-col justify-between overflow-hidden">
          <img
            src={PROJECT_DATA.hero.imageSrc}
            alt={PROJECT_DATA.hero.imageAlt}
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07172B] via-[#07172B]/70 to-[#07172B]/45"
          />

          <div className="relative z-10 p-6 sm:p-8">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#D9B66E] font-semibold">
              {PROJECT_DATA.projectName}
            </p>
          </div>

          <div className="relative z-10 p-6 sm:p-8 space-y-3">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#FAF8F3] font-semibold">
                {PROJECT_DATA.hero.configuration}
              </p>
              <p className="text-xs tracking-[0.12em] uppercase text-[#CBD5E1] mt-1 tabular-nums">
                {PROJECT_DATA.hero.carpetArea}
              </p>
            </div>

            <div className="pt-2 border-t border-white/15">
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#D9B66E] leading-tight tabular-nums">
                {PROJECT_DATA.hero.price}
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#E6C98A] font-medium mt-0.5">
                {PROJECT_DATA.hero.priceSubtext}
              </p>
            </div>

            <p className="pt-2 text-[11px] tracking-wider uppercase text-[#CBD5E1]/90">
              2.75 Acres · 7 Towers · G+22 Storeys · 40+ Amenities
            </p>
          </div>
        </div>

        {/* Right Entry Form Column */}
        <div className="lg:col-span-7 bg-[#FAF8F3] text-[#07172B] p-6 sm:p-10 flex flex-col justify-center">
          {isConfirmed ? (
            <div className="py-8 px-4 bg-[#FFFFFF] border border-[#D9B66E]/70 text-center space-y-5">
              <div className="mx-auto w-14 h-14 rounded-full bg-[#07172B] flex items-center justify-center border border-[#D9B66E]">
                <CheckCircle2 className="w-7 h-7 text-[#D9B66E]" />
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#07172B]">
                  Thank You!
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#3D4C5E] leading-relaxed max-w-md mx-auto">
                  Our team will contact you shortly with the latest pricing and project details.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onUnlock}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors cursor-pointer"
                >
                  <span>ENTER PROJECT WEBSITE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#B8934A] font-semibold">
                Private Project Preview
              </p>
              <h1 className="font-display text-3xl sm:text-[38px] font-semibold text-[#07172B] leading-[1.12] mt-1.5">
                Welcome to Presidence One BKC NEX
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#3D4C5E]">
                Get Exclusive Pricing, Floor Plans &amp; Project Details
              </p>

              {result && !isConfirmed && (
                <div className="mt-5 p-4 bg-[#FFFFFF] border border-red-700/30 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-[#3D4C5E]">
                    <p className="font-semibold text-[#07172B]">
                      Submission Failed
                    </p>
                    <p className="mt-0.5 leading-relaxed">{result.message}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="entry-fullname"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#3D4C5E] font-medium mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="entry-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 focus:outline-none focus:border-[#07172B]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="entry-mobile"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#3D4C5E] font-medium mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <div className="flex items-stretch">
                    <span className="inline-flex items-center px-3.5 text-sm font-semibold text-[#07172B] bg-[#EFECE4] border border-r-0 border-[#07172B]/20 tabular-nums">
                      +91
                    </span>
                    <input
                      id="entry-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit Indian mobile number"
                      className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 tabular-nums focus:outline-none focus:border-[#07172B]"
                    />
                  </div>
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-red-700">{errors.mobile}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="entry-email"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#3D4C5E] font-medium mb-1.5"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="entry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#07172B]/20 text-[#07172B] placeholder:text-[#3D4C5E]/50 focus:outline-none focus:border-[#07172B]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-5 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] disabled:opacity-65 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>VERIFYING &amp; SUBMITTING...</span>
                    </>
                  ) : (
                    <>
                      <span>SUBMIT &amp; EXPLORE PROJECT</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-[#07172B]/10 flex items-center justify-between gap-3 text-[11px] text-[#3D4C5E]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B8934A]" />
                  Project MahaRERA: {PROJECT_DATA.verifiedProjectRera}
                </span>
                <span>Exclusive 2 BHK Residence</span>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
