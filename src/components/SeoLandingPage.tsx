import { motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Car,
  Check,
  ChevronRight,
  FileText,
  Info,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, PROJECT_DATA } from '../data/projectData';
import { PAGE_GUIDE_LINKS, SEO_PAGES, PageSlug } from '../data/seoPagesData';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import { SafeImage } from './SafeImage';
import { EnquiryType } from '../utils/validation';

interface SeoLandingPageProps {
  page: Exclude<PageSlug, 'home'>;
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

export function SeoLandingPage({ page, onOpenEnquiry }: SeoLandingPageProps) {
  const config = SEO_PAGES[page];
  const { verifiedProjectRera, footerConsultant, amenitiesSection, possessionDate } = PROJECT_DATA;
  const primaryPhone = footerConsultant.phones[0];
  const whatsappUrl = buildWhatsAppUrl(
    primaryPhone,
    `Hi, I am interested in Presidence One BKC NEX (${config.breadcrumbLabel}). Please share 2 BHK price details, floor plan & availability.`
  );
  const relatedGuides = PAGE_GUIDE_LINKS.filter((item) => item.slug !== page);

  return (
    <article className="bg-[#FAF8F3] text-[#07172B]">
      {/* Hero Banner for Dedicated SEO Landing Page */}
      <section className="bg-[#07172B] text-[#FAF8F3] pt-24 pb-16 md:pt-32 md:pb-20 border-b border-[#D9B66E]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Semantic Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#CBD5E1]/80 mb-6"
          >
            <a href="/" className="hover:text-[#D9B66E] transition-colors">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-[#D9B66E]/60" />
            <span className="text-[#D9B66E] font-medium">{config.breadcrumbLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#D9B66E] font-semibold">
                {config.kicker}
              </p>

              <h1
                className="mt-3 font-display font-medium text-[#FAF8F3] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)' }}
              >
                {config.h1}
              </h1>

              <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
                {config.lead}
              </p>

              {/* Key Offer Highlights Row */}
              <div className="mt-6 pb-6 border-b border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl">
                <div>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#CBD5E1]/75">
                    Configuration
                  </p>
                  <p className="mt-1 font-display text-xl text-[#FAF8F3] font-medium tabular-nums">
                    2 BHK · 630 Sq. Ft.
                  </p>
                </div>

                <div>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#D9B66E]">
                    Starting Price
                  </p>
                  <p className="mt-1 font-price text-2xl text-[#D9B66E] font-semibold">
                    ₹1.63 Cr++
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#CBD5E1]/75">
                    Possession &amp; Scale
                  </p>
                  <p className="mt-1 font-display text-xl text-[#FAF8F3] font-medium tabular-nums">
                    {possessionDate} · 4.5 Acres
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Price Details', `SEO Page (${page}) Get Price Details`)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>GET PRICE DETAILS</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Floor Plan', `SEO Page (${page}) Floor Plan`)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#FAF8F3] border border-[#D9B66E]/65 hover:border-[#D9B66E] hover:bg-[#0C213D] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>REQUEST 2 BHK FLOOR PLAN</span>
                  <ArrowRight className="w-4 h-4 text-[#D9B66E] shrink-0" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
                <a
                  href={`tel:+91${primaryPhone}`}
                  onClick={() => trackPhoneClick(primaryPhone, `SEO Page (${page}) Call Now`)}
                  className="inline-flex items-center gap-2 font-semibold text-[#FAF8F3] hover:text-[#D9B66E] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D9B66E] shrink-0" />
                  <span>Call Now: +91 {primaryPhone}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(primaryPhone, `SEO Page (${page}) WhatsApp`)}
                  className="inline-flex items-center gap-2 font-semibold text-[#E6C98A] hover:text-[#FAF8F3] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D9B66E] shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] bg-[#0C213D] border border-[#D9B66E]/40 overflow-hidden">
                <SafeImage
                  src={config.heroImage.src}
                  alt={config.heroImage.alt}
                  loading="eager"
                  fetchPriority="high"
                  width={config.heroImage.width}
                  height={config.heroImage.height}
                  fallbackTitle={config.breadcrumbLabel}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07172B]/85 via-transparent to-transparent"
                />
                <p className="absolute inset-x-0 bottom-0 p-5 text-xs sm:text-sm font-medium text-[#FAF8F3]">
                  {config.heroImage.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Project Facts & Independent Marketing Disclosure */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[#07172B]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold">
                Verified Project Facts
              </p>
              <h2
                className="mt-2 font-display font-medium text-[#07172B] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                {config.factsHeading}
              </h2>

              <dl className="mt-7 divide-y divide-[#07172B]/10 border-y border-[#07172B]/12">
                {config.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-5 text-xs tracking-[0.1em] uppercase text-[#3D4C5E] font-medium">
                      {fact.label}
                    </dt>
                    <dd className="sm:col-span-7 text-sm font-semibold text-[#07172B] tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Parking Highlight + Trust & Credibility Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-7 bg-[#07172B] text-[#FAF8F3] border border-[#D9B66E]/45">
                <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#D9B66E] font-semibold">
                  <Car className="w-4 h-4 shrink-0" />
                  <span>Parking Infrastructure Highlight</span>
                </div>
                <p className="mt-3 font-price text-4xl font-semibold text-[#D9B66E] leading-none">
                  700{' '}
                  <span className="font-display text-2xl font-normal text-[#FAF8F3]">
                    Parking Spaces
                  </span>
                </p>
                <p className="mt-1 text-xs tracking-[0.14em] uppercase text-[#CBD5E1]">
                  Across 600 Residential Flats
                </p>
                <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed">
                  {config.parkingNoteBody}
                </p>
              </div>

              <div className="p-6 bg-[#FAF8F3] border border-[#07172B]/12 space-y-3">
                <div className="flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#07172B] font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#B8934A] shrink-0" />
                  <span>Independent Property Marketing Disclosure</span>
                </div>
                <p className="text-xs text-[#3D4C5E] leading-relaxed">
                  {footerConsultant.disclaimer}
                </p>
                <div className="pt-2 border-t border-[#07172B]/10 text-xs text-[#07172B] space-y-1 tabular-nums">
                  <p>
                    <span className="text-[#3D4C5E]">Project MahaRERA:</span>{' '}
                    <strong>{verifiedProjectRera}</strong>
                  </p>
                  <p>
                    <span className="text-[#3D4C5E]">Property Consultant ({footerConsultant.name}) MahaRERA:</span>{' '}
                    <strong>{footerConsultant.reraNumber}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Original Editorial Buyer Guide Sections */}
      <section className="py-16 md:py-24 bg-[#FAF8F3] border-b border-[#07172B]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl pb-10 border-b border-[#07172B]/10">
            <p className="text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold">
              In-Depth Guide
            </p>
            <h2
              className="mt-2 font-display font-medium text-[#07172B] leading-[1.12]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              {config.editorialSectionTitle}
            </h2>
            <p className="mt-3 text-base text-[#3D4C5E] leading-relaxed">
              {config.editorialSectionIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {config.editorialBlocks.map((block, idx) => (
              <div
                key={block.title}
                className="bg-[#FFFFFF] border border-[#07172B]/10 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#B8934A] font-semibold tabular-nums">
                    0{idx + 1}. Key Consideration
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#07172B] leading-snug">
                    {block.title}
                  </h3>
                  <div className="mt-4 space-y-3 text-sm text-[#3D4C5E] leading-relaxed">
                    {block.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 5 Brochure-Verified Lifestyle Zones Quick Summary */}
          <div className="mt-12 p-6 sm:p-8 bg-[#07172B] text-[#FAF8F3] border border-[#D9B66E]/35">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#D9B66E] font-semibold">
                  40+ Lifestyle Amenities · 5 Lifestyle Zones
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl text-[#FAF8F3]">
                  Verified Community Amenities at Presidence One BKC NEX
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenEnquiry('Site Visit', `SEO Page (${page}) Book Site Visit`)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-[0.1em] uppercase text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>BOOK A SITE VISIT</span>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {amenitiesSection.categories.map((cat) => (
                <div key={cat.id}>
                  <p className="text-xs tracking-[0.12em] uppercase text-[#D9B66E] font-semibold">
                    {cat.title}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#CBD5E1]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#D9B66E] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Buyer FAQ Section */}
      <section className="py-16 md:py-20 bg-[#FFFFFF] border-b border-[#07172B]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold">
              Buyer Clarity
            </p>
            <h2
              className="mt-2 font-display font-medium text-[#07172B] leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {config.faqHeading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {config.faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 bg-[#FAF8F3] border border-[#07172B]/10"
              >
                <h3 className="font-display text-xl sm:text-2xl font-medium text-[#07172B] leading-snug">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm text-[#3D4C5E] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          {/* Pricing & Parking Disclaimer Note */}
          <div className="mt-8 flex items-start gap-3 p-4 bg-[#FAF8F3] border border-[#07172B]/12">
            <Info className="w-4 h-4 text-[#B8934A] mt-0.5 shrink-0" />
            <p className="text-xs text-[#3D4C5E] leading-relaxed">
              {PROJECT_DATA.offerHighlight.indicativeDisclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Internal Links Between Related Guides */}
      <section className="py-14 bg-[#FAF8F3] border-b border-[#07172B]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold">
            Related Project &amp; Location Guides
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#07172B]">
            Explore 2 BHK Flats in Kurla West, LBS Marg &amp; Project Guides
          </h2>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedGuides.map((guide) => (
              <a
                key={guide.slug}
                href={guide.href}
                className="group p-6 bg-[#FFFFFF] border border-[#07172B]/12 hover:border-[#B8934A] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-xl font-medium text-[#07172B] group-hover:text-[#B8934A] transition-colors">
                    {guide.label}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#3D4C5E] leading-relaxed">
                    {guide.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#07172B] group-hover:text-[#B8934A]">
                  <span>View Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
