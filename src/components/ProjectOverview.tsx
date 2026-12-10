import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

interface ProjectOverviewProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

export function ProjectOverview({ onOpenEnquiry }: ProjectOverviewProps) {
  const { overview, verifiedProjectRera, hero } = PROJECT_DATA;

  return (
    <section id="overview" className="py-20 md:py-28 bg-[#FAF8F3] text-[#07172B]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#07172B]/10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold mb-4">
              <span>{overview.kicker}</span>
              <span aria-hidden="true" className="text-[#B8934A]/50">
                ·
              </span>
              <span className="text-[#3D4C5E]">{hero.microLocation}</span>
            </div>
            <h2
              className="font-display font-medium text-[#07172B] leading-[1.1] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              {overview.title}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base text-[#3D4C5E] leading-relaxed">{overview.lead}</p>
            <p className="mt-4 text-xs text-[#3D4C5E] tabular-nums">
              Project MahaRERA Registration:{' '}
              <span className="font-semibold text-[#07172B]">{verifiedProjectRera}</span>
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Floor Plan', 'Overview Request Floor Plan')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#FAF8F3] bg-[#07172B] hover:bg-[#0C213D] transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#D9B66E]" />
                <span>REQUEST 2 BHK FLOOR PLAN</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Project Details', 'Overview Request Project Details')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#07172B] border border-[#07172B]/25 hover:border-[#07172B] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>PROJECT DETAILS</span>
                <ArrowRight className="w-4 h-4 text-[#B8934A]" />
              </button>
            </div>
          </div>
        </div>

        {/* 7 Project Highlights Matrix */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border border-[#07172B]/12 bg-[#FFFFFF] divide-y sm:divide-y-0 sm:divide-x divide-[#07172B]/10">
          {overview.highlights.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="p-5 sm:p-6 flex flex-col justify-between"
            >
              <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#07172B] tabular-nums leading-tight">
                {stat.value}
              </p>
              <p className="mt-2 text-xs text-[#3D4C5E] leading-snug">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Two-Column Balanced Architectural Showcase */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative overflow-hidden bg-[#07172B] aspect-[16/10]"
          >
            <SafeImage
              src={overview.featuredImages.elevation.src}
              alt={overview.featuredImages.elevation.alt}
              width={1360}
              height={1081}
              fallbackTitle={overview.featuredImages.elevation.caption}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07172B]/90 via-[#07172B]/40 to-transparent p-6">
              <p className="text-xs tracking-[0.14em] uppercase text-[#D9B66E]">
                7 Towers · G+22 Storeys · {hero.microLocation}
              </p>
              <p className="font-display text-xl sm:text-2xl text-[#FAF8F3] mt-1">
                {overview.featuredImages.elevation.caption}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative overflow-hidden bg-[#07172B] min-h-[280px]"
          >
            <SafeImage
              src={overview.featuredImages.arrival.src}
              alt={overview.featuredImages.arrival.alt}
              width={1360}
              height={759}
              fallbackTitle={overview.featuredImages.arrival.caption}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07172B]/90 via-[#07172B]/40 to-transparent p-6">
              <p className="text-xs tracking-[0.14em] uppercase text-[#D9B66E]">
                Exclusive 2 BHK Residence · 630 Sq. Ft. Carpet Area
              </p>
              <p className="font-display text-xl sm:text-2xl text-[#FAF8F3] mt-1">
                {overview.featuredImages.arrival.caption}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
