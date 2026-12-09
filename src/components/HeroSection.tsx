import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

interface HeroSectionProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const { hero, projectTitleCase, location } = PROJECT_DATA;

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between bg-[#07172B] text-[#FAF8F3] overflow-hidden"
    >
      {/* Official Elevation Background with Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={hero.imageSrc}
          alt={hero.imageAlt}
          loading="eager"
          fallbackTitle={projectTitleCase}
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07172B]/96 via-[#07172B]/84 to-[#07172B]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07172B] via-transparent to-[#07172B]/65"
        />
      </div>

      {/* Main Above-the-Fold Offer Hero */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-24 pb-8 sm:pt-28 md:pt-32 md:pb-12 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Project Identity & Location */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#FAF8F3] font-semibold">
            <span>{hero.projectLabel}</span>
            <span aria-hidden="true" className="text-[#D9B66E]">
              ·
            </span>
            <span className="text-[#CBD5E1] font-medium tracking-[0.12em]">{location}</span>
          </div>

          {/* Dominant Configuration & Carpet Area */}
          <h1
            className="mt-4 sm:mt-5 font-display font-semibold tracking-wide text-[#FAF8F3] leading-[1.04] uppercase text-balance"
            style={{ fontSize: 'clamp(2.1rem, 4.3vw, 3.75rem)' }}
          >
            {hero.configuration}
          </h1>

          <p className="mt-2 sm:mt-3 text-base sm:text-xl md:text-2xl tracking-[0.14em] uppercase text-[#FAF8F3]/95 font-semibold tabular-nums">
            {hero.carpetArea}
          </p>

          {/* Hero Striking Champagne-Gold Price Focal Anchor */}
          <div className="mt-5 sm:mt-7 pb-5 sm:pb-7 border-b border-white/15 max-w-2xl">
            <p
              className="font-display font-bold text-[#D9B66E] leading-[0.96] tracking-tight tabular-nums"
              style={{ fontSize: 'clamp(3.1rem, 7vw, 5.5rem)' }}
            >
              {hero.price}
            </p>
            <p className="mt-2 text-lg sm:text-2xl md:text-[26px] tracking-[0.2em] uppercase text-[#E6C98A] font-semibold">
              {hero.priceSubtext}
            </p>
            <p className="mt-2 text-xs text-[#CBD5E1]/80">
              Indicative offer · Subject to developer confirmation
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Price Details', 'Hero Get Best Offer')}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-bold tracking-[0.12em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F3]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenEnquiry('Site Visit', 'Hero Book Site Visit')}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold tracking-[0.12em] uppercase text-[#FAF8F3] border border-[#D9B66E]/75 bg-[#07172B]/65 hover:bg-[#0C213D] hover:border-[#D9B66E] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B66E]"
            >
              <Calendar className="w-4 h-4 text-[#D9B66E]" />
              <span>{hero.secondaryCta}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Residence Key Specification Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#07172B]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="py-4 sm:py-5 pr-4 lg:pr-8">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#CBD5E1]/75">Project</p>
              <p className="mt-1 font-display text-lg sm:text-2xl text-[#FAF8F3] font-medium">
                {projectTitleCase}
              </p>
            </div>

            <div className="py-4 sm:py-5 pl-4 lg:px-8">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#CBD5E1]/75">
                Configuration
              </p>
              <p className="mt-1 font-display text-lg sm:text-2xl text-[#FAF8F3] font-medium">
                Exclusive 2 BHK
              </p>
            </div>

            <div className="py-4 sm:py-5 pr-4 lg:px-8">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#CBD5E1]/75">
                Carpet Area
              </p>
              <p className="mt-1 font-display text-lg sm:text-2xl text-[#FAF8F3] font-medium tabular-nums">
                630 sq. ft.
              </p>
            </div>

            <div className="py-4 sm:py-5 pl-4 lg:pl-8">
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#D9B66E]">
                Special Offer
              </p>
              <p className="mt-1 font-display text-xl sm:text-3xl text-[#D9B66E] font-bold tabular-nums">
                ₹1.63 Cr++
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
