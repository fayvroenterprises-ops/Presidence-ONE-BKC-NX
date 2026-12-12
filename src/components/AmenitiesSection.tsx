import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Check, FileText } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

interface AmenitiesSectionProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

export function AmenitiesSection({ onOpenEnquiry }: AmenitiesSectionProps) {
  const { amenitiesSection } = PROJECT_DATA;
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const visibleCategories =
    selectedCategoryId === 'all'
      ? amenitiesSection.categories
      : amenitiesSection.categories.filter((cat) => cat.id === selectedCategoryId);

  return (
    <section
      id="amenities"
      className="py-20 md:py-28 bg-[#07172B] text-[#FAF8F3] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Interactive Zone Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#D9B66E] font-semibold mb-4">
              {amenitiesSection.kicker}
            </p>
            <h2
              className="font-display font-medium text-[#FAF8F3] leading-[1.1] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              {amenitiesSection.title}
            </h2>
            <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
              {amenitiesSection.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter lifestyle zones"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#0C213D] border border-white/10 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === 'all'}
              onClick={() => setSelectedCategoryId('all')}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategoryId === 'all'
                  ? 'bg-[#D9B66E] text-[#07172B] font-semibold'
                  : 'text-[#CBD5E1] hover:text-[#FAF8F3]'
              }`}
            >
              All 5 Zones
            </button>
            {amenitiesSection.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategoryId === cat.id}
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategoryId === cat.id
                    ? 'bg-[#D9B66E] text-[#07172B] font-semibold'
                    : 'text-[#CBD5E1] hover:text-[#FAF8F3]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Brochure-Verified Amenity Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col bg-[#0C213D] border border-white/10 overflow-hidden ${
                selectedCategoryId === 'all' && category.id === 'entertainment-convenience'
                  ? 'md:col-span-2 lg:col-span-2'
                  : ''
              }`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#07172B]">
                <SafeImage
                  src={category.featuredImage.src}
                  alt={category.featuredImage.alt}
                  width={category.featuredImage.width}
                  height={category.featuredImage.height}
                  fallbackTitle={category.title}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0C213D] via-transparent to-transparent"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#D9B66E] font-semibold tabular-nums">
                    {category.subtitle}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[28px] text-[#FAF8F3] font-medium mt-1.5">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#CBD5E1]/85 leading-relaxed">
                    {category.description}
                  </p>

                  <ul
                    className={`mt-5 pt-5 border-t border-white/10 gap-y-2.5 gap-x-6 ${
                      selectedCategoryId === 'all' && category.id === 'entertainment-convenience'
                        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        : 'grid grid-cols-1'
                    }`}
                  >
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-[#CBD5E1]">
                        <Check className="w-4 h-4 text-[#D9B66E] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Post-Amenities Enquiry CTA Bar */}
        <div className="mt-12 p-6 sm:p-8 bg-[#0C213D] border border-[#D9B66E]/35 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#D9B66E] font-semibold">
              40+ Lifestyle Amenities Across 5 Zones
            </p>
            <p className="mt-1.5 font-display text-2xl sm:text-3xl text-[#FAF8F3]">
              Request Complete Amenities Overview &amp; 2 BHK Cost Sheet
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Cost Sheet', 'Amenities Get Latest Cost Sheet')}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors whitespace-nowrap cursor-pointer"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>GET LATEST COST SHEET</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenEnquiry('Site Visit', 'Amenities Book A Site Visit')}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#FAF8F3] border border-[#D9B66E]/60 hover:border-[#D9B66E] hover:bg-[#07172B] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D9B66E] shrink-0" />
              <span>BOOK A SITE VISIT</span>
              <ArrowRight className="w-4 h-4 text-[#D9B66E] shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
