import { motion } from 'motion/react';
import { ArrowRight, Car, Info } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

interface ParkingHighlightSectionProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

export function ParkingHighlightSection({ onOpenEnquiry }: ParkingHighlightSectionProps) {
  const { parkingHighlight } = PROJECT_DATA;

  return (
    <section
      id="parking"
      aria-labelledby="parking-usp-heading"
      className="py-16 md:py-24 bg-[#07172B] text-[#FAF8F3] border-t border-[#D9B66E]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Monumental 700 Parking Spaces & 600 Flats Typography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#D9B66E] font-semibold">
                <Car className="w-4 h-4 shrink-0" />
                <span>{parkingHighlight.kicker}</span>
              </div>

              <h2
                id="parking-usp-heading"
                className="mt-4 font-display font-medium text-[#FAF8F3] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
              >
                {parkingHighlight.headline}
              </h2>

              {/* High-Impact Statistical Contrast: 700 Parking Spaces vs 600 Residential Flats */}
              <div className="mt-8 grid grid-cols-2 border border-[#D9B66E]/40 bg-[#0C213D] divide-x divide-[#D9B66E]/25">
                <div className="p-6 sm:p-8">
                  <p
                    className="font-price font-semibold text-[#D9B66E] leading-none tracking-tight"
                    style={{ fontSize: 'clamp(3.25rem, 6vw, 5.25rem)' }}
                  >
                    {parkingHighlight.parkingCount}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm tracking-[0.14em] uppercase font-bold text-[#FAF8F3]">
                    {parkingHighlight.parkingLabel}
                  </p>
                </div>

                <div className="p-6 sm:p-8">
                  <p
                    className="font-price font-semibold text-[#FAF8F3] leading-none tracking-tight"
                    style={{ fontSize: 'clamp(3.25rem, 6vw, 5.25rem)' }}
                  >
                    {parkingHighlight.flatsCount}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm tracking-[0.14em] uppercase font-semibold text-[#CBD5E1]">
                    {parkingHighlight.flatsLabel}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base text-[#CBD5E1] leading-relaxed">
                {parkingHighlight.subtext}
              </p>

              {/* Transparent Parking Allocation Note */}
              <div className="mt-6 flex items-start gap-3 p-4 bg-[#0C213D]/80 border border-white/10">
                <Info className="w-4 h-4 text-[#D9B66E] mt-0.5 shrink-0" />
                <p className="text-xs sm:text-sm text-[#CBD5E1]/90 leading-relaxed">
                  {parkingHighlight.disclaimer}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Cost Sheet', 'Parking USP Get Cost Sheet')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F3]"
              >
                <span>{parkingHighlight.ctaText}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Architectural Podium Parking Showcase Image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative overflow-hidden bg-[#0C213D] border border-[#D9B66E]/35 min-h-[280px] sm:min-h-[360px] lg:min-h-full"
          >
            <SafeImage
              src={parkingHighlight.imageSrc}
              alt={parkingHighlight.imageAlt}
              width={1360}
              height={759}
              fallbackTitle="700 Parking Spaces · 600 Residential Flats"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07172B]/90 via-[#07172B]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs tracking-[0.16em] uppercase text-[#D9B66E] font-semibold">
                Presidence One BKC NEX · Kurla West
              </p>
              <p className="font-display text-2xl sm:text-3xl text-[#FAF8F3] mt-1">
                700 Parking Spaces Across 600 Residential Flats
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
