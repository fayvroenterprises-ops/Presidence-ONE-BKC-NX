import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Car,
  Compass,
  FileText,
  Home,
  Layers,
  LayoutGrid,
  Trees,
} from 'lucide-react';
import { PROJECT_DATA, ProjectHighlightStat } from '../data/projectData';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

interface ProjectOverviewProps {
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

function getHighlightIcon(id: string) {
  switch (id) {
    case 'parking-spaces':
      return Car;
    case 'residential-flats':
      return Home;
    case 'towers':
      return Building2;
    case 'storeys':
      return Layers;
    case 'land-parcel':
      return Trees;
    case 'amenities':
      return Compass;
    default:
      return LayoutGrid;
  }
}

function AnimatedCounter({
  stat,
}: {
  stat: ProjectHighlightStat;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayNum, setDisplayNum] = useState<number>(stat.targetNumber ?? 0);

  useEffect(() => {
    if (!stat.targetNumber || !isInView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayNum(stat.targetNumber);
      return;
    }

    const target = stat.targetNumber;
    const duration = 700;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(target * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    setDisplayNum(0);
    frameId = window.requestAnimationFrame(tick);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [isInView, stat.targetNumber]);

  return (
    <span ref={ref}>
      {stat.targetNumber ? `${displayNum}${stat.suffix || ''}` : `${stat.displayValue}${stat.suffix || ''}`}
    </span>
  );
}

export function ProjectOverview({ onOpenEnquiry }: ProjectOverviewProps) {
  const { overview, verifiedProjectRera, hero } = PROJECT_DATA;
  const featuredStats = overview.highlights.filter((item) => item.featured);
  const secondaryStats = overview.highlights.filter((item) => !item.featured);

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
            <p className="mt-2 text-xs text-[#3D4C5E]">
              Guides:{' '}
              <a
                href="/2-bhk-flats-in-kurla-west/"
                className="font-medium text-[#07172B] underline underline-offset-4 hover:text-[#B8934A]"
              >
                Presidence One Kurla West
              </a>{' '}
              ·{' '}
              <a
                href="/2-bhk-flats-lbs-marg/"
                className="font-medium text-[#07172B] underline underline-offset-4 hover:text-[#B8934A]"
              >
                Presidence One LBS Road Kurla West
              </a>{' '}
              ·{' '}
              <a
                href="/presidence-one-bkc-nex/"
                className="font-medium text-[#07172B] underline underline-offset-4 hover:text-[#B8934A]"
              >
                Price &amp; Floor Plan
              </a>
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Floor Plan', 'Overview Request Floor Plan')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#FAF8F3] bg-[#07172B] hover:bg-[#0C213D] transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#D9B66E] shrink-0" />
                <span>REQUEST 2 BHK FLOOR PLAN</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Cost Sheet', 'Overview Get Latest Cost Sheet')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#07172B] border border-[#07172B]/25 hover:border-[#07172B] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>GET COST SHEET</span>
                <ArrowRight className="w-4 h-4 text-[#B8934A] shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Special Visual Emphasis: 700 Parking Spaces & 600 Residential Flats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredStats.map((stat, idx) => {
            const Icon = getHighlightIcon(stat.id);
            const isParking = stat.id === 'parking-spaces';
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`p-7 sm:p-8 border flex items-center justify-between gap-6 ${
                  isParking
                    ? 'bg-[#07172B] text-[#FAF8F3] border-[#D9B66E]/60'
                    : 'bg-[#FFFFFF] text-[#07172B] border-[#07172B]/15'
                }`}
              >
                <div>
                  <p
                    className={`font-price text-4xl sm:text-5xl font-semibold tabular-nums leading-none ${
                      isParking ? 'text-[#D9B66E]' : 'text-[#07172B]'
                    }`}
                  >
                    <AnimatedCounter stat={stat} />
                  </p>
                  <h3
                    className={`mt-2.5 text-sm sm:text-base font-bold tracking-[0.08em] uppercase ${
                      isParking ? 'text-[#FAF8F3]' : 'text-[#07172B]'
                    }`}
                  >
                    {stat.label}
                  </h3>
                  <p
                    className={`mt-1 text-xs sm:text-sm ${
                      isParking ? 'text-[#CBD5E1]' : 'text-[#3D4C5E]'
                    }`}
                  >
                    {stat.sublabel}
                  </p>
                </div>

                <div
                  className={`w-12 h-12 flex items-center justify-center shrink-0 border ${
                    isParking
                      ? 'bg-[#0C213D] border-[#D9B66E]/45 text-[#D9B66E]'
                      : 'bg-[#FAF8F3] border-[#07172B]/15 text-[#B8934A]'
                  }`}
                >
                  <Icon className="w-6 h-6" strokeWidth={1.6} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Remaining Confirmed Project Statistics */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border border-[#07172B]/12 bg-[#FFFFFF] divide-y sm:divide-y-0 sm:divide-x divide-[#07172B]/10">
          {secondaryStats.map((stat, idx) => {
            const Icon = getHighlightIcon(stat.id);
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-price text-2xl sm:text-3xl font-semibold text-[#07172B] tabular-nums leading-tight">
                    <AnimatedCounter stat={stat} />
                  </p>
                  <Icon className="w-4 h-4 text-[#B8934A] shrink-0" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-[#07172B] leading-snug">
                    {stat.label}
                  </h3>
                  <p className="mt-1 text-xs text-[#3D4C5E] leading-snug">{stat.sublabel}</p>
                </div>
              </motion.div>
            );
          })}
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
                2 BHK Residences · 630 Sq. Ft. Carpet Area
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
