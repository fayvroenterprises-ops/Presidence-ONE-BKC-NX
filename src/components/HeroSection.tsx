import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

interface HeroSectionProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const { hero, verifiedProjectRera } = PROJECT_DATA;

  return (
    <section
      id="top"
      className="relative lg:min-h-screen flex flex-col justify-between bg-[#07172B] text-[#FAF8F3] overflow-hidden"
    >
      {/* Desktop Full-Bleed Project Elevation Background */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <SafeImage
          src={hero.imageSrc}
          alt={hero.imageAlt}
          loading="eager"
          fetchPriority="high"
          width={1360}
          height={1081}
          fallbackTitle={PROJECT_DATA.projectTitleCase}
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07172B]/95 via-[#07172B]/80 to-[#07172B]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07172B] via-transparent to-[#07172B]/55"
        />
      </div>

      {/* Mobile & Tablet Project Elevation Showcase */}
      <div className="lg:hidden relative w-full aspect-[16/9] sm:aspect-[16/8] mt-16 bg-[#07172B] overflow-hidden">
        <SafeImage
          src={hero.imageSrc}
          alt={hero.imageAlt}
          loading="eager"
          fetchPriority="high"
          width={1360}
          height={1081}
          fallbackTitle={PROJECT_DATA.projectTitleCase}
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07172B] via-[#07172B]/15 to-transparent"
        />
      </div>

      {/* Main Above-the-Fold Offer Hero */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-5 pb-8 lg:pt-28 lg:pb-12 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Micro-Location & Verified MahaRERA */}
          <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#D9B66E] font-semibold">
            {hero.microLocation} · MahaRERA {verifiedProjectRera}
          </p>

          {/* Dominant SEO & Buyer Headline */}
          <h1
            className="mt-3 sm:mt-4 font-display font-medium text-[#FAF8F3] leading-[1.06] text-balance"
            style={{ fontSize: 'clamp(2.15rem, 4.3vw, 3.85rem)' }}
          >
            {hero.headline}
          </h1>

          {/* Introductory Branded & Location Summary */}
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
            {hero.intro}
          </p>

          {/* Configuration & Carpet Area */}
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg md:text-xl tracking-[0.08em] uppercase text-[#FAF8F3]/95 font-semibold tabular-nums">
            <span>{hero.configuration}</span>
            <span aria-hidden="true" className="mx-2.5 text-[#D9B66E]">
              ·
            </span>
            <span className="text-[#E6C98A]">{hero.carpetArea}</span>
          </p>

          {/* Project Scale Summary Line */}
          <p className="mt-2.5 text-xs sm:text-sm text-[#CBD5E1] flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums">
            {hero.keyMetricsLine.map((metric, index) => (
              <span key={metric} className="inline-flex items-center gap-2.5">
                <span>{metric}</span>
                {index < hero.keyMetricsLine.length - 1 && (
                  <span aria-hidden="true" className="text-[#D9B66E]/60">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>

          {/* Champagne-Gold Serif Price Anchor */}
          <div className="mt-5 sm:mt-6 pb-5 sm:pb-6 border-b border-white/15 max-w-xl">
            <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
              <span className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#E6C98A] font-medium">
                {hero.pricePrefix}
              </span>
              <p className="font-price text-4xl sm:text-5xl font-semibold text-[#D9B66E] leading-[1.08] tracking-[0.02em]">
                {hero.price}
              </p>
              <span className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#E6C98A] font-medium">
                {hero.priceSubtext}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#CBD5E1]/85 leading-relaxed">
              {hero.priceTransparencyNote}
            </p>
          </div>

          {/* Primary & Secondary Conversion CTAs */}
          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Cost Sheet', 'Hero Get Latest Cost Sheet')}
              className="inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F3]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onOpenEnquiry('Site Visit', 'Hero Book A Site Visit')}
              className="inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#FAF8F3] border border-[#D9B66E]/75 bg-[#07172B]/70 hover:bg-[#0C213D] hover:border-[#D9B66E] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B66E]"
            >
              <Calendar className="w-4 h-4 text-[#D9B66E] shrink-0" />
              <span>{hero.secondaryCta}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Key Residence & Infrastructure Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#07172B]/94 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="py-4 sm:py-5 pr-4 lg:pr-8">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#CBD5E1]/75">
                Configuration
              </p>
              <p className="mt-1 font-display text-lg sm:text-2xl text-[#FAF8F3] font-medium tabular-nums">
                2 BHK | 630 Sq. Ft.
              </p>
              <p className="mt-0.5 text-xs text-[#CBD5E1]/80">Carpet Area · Kurla West</p>
            </div>

            <div className="py-4 sm:py-5 pl-4 lg:px-8">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#D9B66E]">
                Starting Price
              </p>
              <p className="mt-1 font-price text-xl sm:text-2xl text-[#D9B66E] font-semibold">
                {hero.price} Onwards
              </p>
              <p className="mt-0.5 text-xs text-[#E6C98A]/85">Subject to confirmation</p>
            </div>

            <div className="py-4 sm:py-5 pr-4 lg:px-8">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#D9B66E]">
                Major Parking USP
              </p>
              <p className="mt-1 font-display text-lg sm:text-2xl text-[#FAF8F3] font-semibold tabular-nums">
                700 Parking Spaces
              </p>
              <p className="mt-0.5 text-xs text-[#CBD5E1]/80">Across 600 Residential Flats</p>
            </div>

            <div className="py-4 sm:py-5 pl-4 lg:pl-8">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#CBD5E1]/75">
                Project MahaRERA
              </p>
              <p className="mt-1 font-display text-lg sm:text-2xl text-[#FAF8F3] font-medium tabular-nums">
                {verifiedProjectRera}
              </p>
              <p className="mt-0.5 text-xs text-[#CBD5E1]/80">7 Towers · G+22 Storeys</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
