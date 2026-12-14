import { motion } from 'motion/react';
import { ArrowRight, Check, FileText, Info, LayoutTemplate, ShieldCheck } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

interface PriceHighlightProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

export function PriceHighlight({ onOpenEnquiry }: PriceHighlightProps) {
  const { offerHighlight, projectTitleCase, hero, verifiedProjectRera, footerConsultant } =
    PROJECT_DATA;

  return (
    <section
      id="pricing"
      className="py-20 md:py-28 bg-[#FFFFFF] text-[#07172B] border-t border-[#07172B]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: 2 BHK Price & Floor Plan Conversion Section */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between bg-[#07172B] text-[#FAF8F3] border border-[#D9B66E]/40 p-7 sm:p-10 md:p-12"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.16em] uppercase text-[#D9B66E] font-medium">
                <span>Presidence One BKC NEX 2 BHK Price &amp; Floor Plan</span>
                <span aria-hidden="true" className="text-[#D9B66E]/50">
                  ·
                </span>
                <span className="text-[#CBD5E1]">{projectTitleCase}</span>
                <span aria-hidden="true" className="text-[#D9B66E]/50">
                  ·
                </span>
                <span className="text-[#CBD5E1]">{hero.microLocation}</span>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                  <h2
                    className="font-display font-semibold tracking-wide text-[#FAF8F3] leading-tight uppercase"
                    style={{ fontSize: 'clamp(1.65rem, 2.6vw, 2.3rem)' }}
                  >
                    Presidence One BKC NEX — 2 BHK Pricing
                  </h2>
                  <p className="mt-2 text-sm sm:text-base tracking-[0.1em] uppercase text-[#CBD5E1] font-medium tabular-nums">
                    {offerHighlight.carpetAreaLabel}
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#D9B66E] font-semibold">
                    STARTING PRICE
                  </p>
                  <p className="font-price text-3xl sm:text-4xl font-semibold text-[#D9B66E] mt-1">
                    {offerHighlight.price}
                  </p>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#E6C98A] font-medium mt-1">
                    Onwards
                  </p>
                </div>
              </div>

              {/* Price Transparency Notice */}
              <div className="mt-6 flex items-start gap-3 p-4 bg-[#0C213D] border border-[#D9B66E]/25">
                <Info className="w-4 h-4 text-[#D9B66E] mt-0.5 shrink-0" />
                <p className="text-xs sm:text-sm text-[#FAF8F3]/90 leading-relaxed">
                  {offerHighlight.indicativeDisclaimer}
                </p>
              </div>

              <p className="mt-6 text-base text-[#CBD5E1] leading-relaxed">
                {offerHighlight.summary}{' '}
                <a
                  href="/presidence-one-bkc-nex/"
                  className="text-[#D9B66E] underline underline-offset-4 hover:text-[#E6C98A]"
                >
                  View Presidence One BKC NEX Price &amp; Floor Plan dossier
                </a>
                .
              </p>

              {/* Tabular Configuration Matrix */}
              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 py-6 border-y border-white/10">
                {offerHighlight.inclusions.map((row) => (
                  <div key={row.label} className="flex flex-col">
                    <dt className="text-xs tracking-[0.12em] uppercase text-[#CBD5E1]/70">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-base font-medium text-[#FAF8F3] tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-7 space-y-3">
                {offerHighlight.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-[#CBD5E1]">
                    <Check className="w-4 h-4 text-[#D9B66E] mt-0.5 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Buyer Trust & Separate MahaRERA Verification */}
              <div className="mt-7 pt-6 border-t border-white/10 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#D9B66E] mt-0.5 shrink-0" />
                <div className="text-xs text-[#CBD5E1]/85 leading-relaxed space-y-1">
                  <p className="font-semibold text-[#FAF8F3] tabular-nums">
                    Project MahaRERA Registration: {verifiedProjectRera}
                  </p>
                  <p>{footerConsultant.disclaimer}</p>
                </div>
              </div>
            </div>

            {/* Required 3 Conversion CTAs: GET LATEST PRICE, REQUEST FLOOR PLAN, GET COST SHEET */}
            <div className="mt-8 pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Price Details', 'Pricing Get Latest Price')}
                className="inline-flex items-center justify-center gap-2 px-4 py-4 text-xs font-bold tracking-[0.08em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F3]"
              >
                <span>GET LATEST PRICE</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Floor Plan', 'Pricing Request Floor Plan')}
                className="inline-flex items-center justify-center gap-2 px-4 py-4 text-xs font-semibold tracking-[0.08em] uppercase text-[#FAF8F3] bg-[#0C213D] border border-[#D9B66E]/55 hover:border-[#D9B66E] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B66E]"
              >
                <LayoutTemplate className="w-4 h-4 text-[#D9B66E] shrink-0" />
                <span>REQUEST FLOOR PLAN</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Cost Sheet', 'Pricing Get Cost Sheet')}
                className="inline-flex items-center justify-center gap-2 px-4 py-4 text-xs font-semibold tracking-[0.08em] uppercase text-[#D9B66E] bg-[#0C213D] border border-white/20 hover:border-[#D9B66E] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B66E]"
              >
                <FileText className="w-4 h-4 text-[#D9B66E] shrink-0" />
                <span>GET COST SHEET</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Serene 2 BHK Residence Interior Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative overflow-hidden bg-[#07172B] border border-[#07172B]/15 min-h-[420px] lg:min-h-full"
          >
            <SafeImage
              src="/src/assets/images/master_suite_interior_1796828737175.jpg"
              alt="Master bedroom interior impression for 630 sq. ft. 2 BHK flats in Kurla West at Presidence One BKC NEX"
              width={1200}
              height={896}
              fallbackTitle="2 BHK Residences · 630 Sq. Ft."
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07172B]/90 via-[#07172B]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
              <p className="text-xs tracking-[0.16em] uppercase text-[#D9B66E]">
                {hero.microLocation} · 630 Sq. Ft. Carpet Area
              </p>
              <p className="font-display text-2xl sm:text-3xl text-[#FAF8F3] mt-1.5 leading-snug">
                2 BHK Residences — Starting ₹1.63 Cr++ Onwards.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
