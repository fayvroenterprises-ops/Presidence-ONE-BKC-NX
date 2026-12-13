import { motion } from 'motion/react';
import { ArrowRight, Building2, Calendar, Compass, MapPin, Plane, TrainFront } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

import { PAGE_GUIDE_LINKS } from '../data/seoPagesData';

interface LocationSectionProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

function getLocationIcon(index: number) {
  switch (index) {
    case 0:
      return MapPin;
    case 1:
      return Building2;
    case 2:
      return TrainFront;
    default:
      return Plane;
  }
}

export function LocationSection({ onOpenEnquiry }: LocationSectionProps) {
  const { locationSection } = PROJECT_DATA;
  const subPages = PAGE_GUIDE_LINKS.filter((item) => item.slug !== 'home');

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="py-20 md:py-28 bg-[#FAF8F3] text-[#07172B] border-t border-[#07172B]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-12 border-b border-[#07172B]/10">
          <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold mb-4">
            <Compass className="w-4 h-4 shrink-0" />
            <span>{locationSection.kicker}</span>
          </div>
          <h2
            id="location-heading"
            className="font-display font-medium text-[#07172B] leading-[1.1] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            {locationSection.title}
          </h2>
          <p className="mt-4 text-base text-[#3D4C5E] leading-relaxed">
            {locationSection.subtitle}
          </p>
        </div>

        {/* Two-Column Location Showcase: Connectivity Cards + Official Brochure Map */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              {locationSection.highlights.map((item, idx) => {
                const Icon = getLocationIcon(idx);
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="p-5 sm:p-6 bg-[#FFFFFF] border border-[#07172B]/12"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 bg-[#07172B] text-[#D9B66E] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] tracking-[0.16em] uppercase text-[#B8934A] font-semibold">
                          {item.category}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-medium text-[#07172B] mt-1 leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#3D4C5E] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Site Visit', 'Location Book A Site Visit')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>BOOK A SITE VISIT</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Cost Sheet', 'Location Get Latest Cost Sheet')}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#07172B] border border-[#07172B]/25 hover:border-[#07172B] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>GET LATEST COST SHEET</span>
                <ArrowRight className="w-4 h-4 text-[#B8934A] shrink-0" />
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative overflow-hidden bg-[#07172B] border border-[#D9B66E]/35 flex flex-col justify-between"
          >
            <div className="relative aspect-[16/11] lg:aspect-auto lg:flex-1 overflow-hidden">
              <SafeImage
                src={locationSection.mapImage.src}
                alt={locationSection.mapImage.alt}
                width={1400}
                height={967}
                fallbackTitle={locationSection.mapImage.caption}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-5 sm:p-6 bg-[#07172B] text-[#FAF8F3] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#D9B66E] font-semibold">
                  Verified Brochure Location Map
                </p>
                <p className="text-sm text-[#CBD5E1] mt-0.5">
                  LBS Marg, Kurla West · BKC Connector · Kurla Railway Station · International Airport
                </p>
              </div>
              <p className="text-[11px] text-[#CBD5E1]/75 shrink-0">
                Map for representational overview
              </p>
            </div>
          </motion.div>
        </div>

        {/* Dedicated Kurla West & LBS Marg Buyer Guides (Internal SEO Links) */}
        <div className="mt-14 pt-12 border-t border-[#07172B]/10">
          <p className="text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold">
            Buyer Research Guides
          </p>
          <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-medium text-[#07172B]">
            Explore 2 BHK Flats in Kurla West, LBS Marg &amp; Project Guides
          </h3>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {subPages.map((guide) => (
              <a
                key={guide.slug}
                href={guide.href}
                className="group p-6 bg-[#FFFFFF] border border-[#07172B]/12 hover:border-[#B8934A] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <h4 className="font-display text-xl font-medium text-[#07172B] group-hover:text-[#B8934A] transition-colors">
                    {guide.label}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#3D4C5E] leading-relaxed">
                    {guide.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#07172B] group-hover:text-[#B8934A]">
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
