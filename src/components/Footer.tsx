import { buildWhatsAppUrl, PROJECT_DATA } from '../data/projectData';
import { PAGE_GUIDE_LINKS, PageSlug } from '../data/seoPagesData';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import { LegalDocumentType } from './LegalModal';

interface FooterProps {
  currentPage?: PageSlug;
  onOpenLegal: (docType: Exclude<LegalDocumentType, null>) => void;
}

export function Footer({ currentPage = 'home', onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { footerConsultant, projectName, offerHighlight, verifiedProjectRera, hero } =
    PROJECT_DATA;

  return (
    <footer className="bg-[#07172B] text-[#FAF8F3] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Left Column: Project Identity, Micro-Location & Project MahaRERA */}
          <div className="md:col-span-4">
            <p className="font-display text-2xl sm:text-3xl font-medium tracking-wide text-[#FAF8F3]">
              {projectName}
            </p>
            <p className="mt-1.5 text-xs tracking-[0.14em] uppercase text-[#D9B66E] font-medium">
              {hero.microLocation}
            </p>
            <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed max-w-md">
              {offerHighlight.configuration} · {offerHighlight.carpetArea} ·{' '}
              {offerHighlight.price} {offerHighlight.priceQualifier}
            </p>

            {verifiedProjectRera && (
              <p className="mt-4 text-xs text-[#D9B66E] tabular-nums">
                Project MahaRERA Registration:{' '}
                <span className="font-semibold text-[#FAF8F3]">{verifiedProjectRera}</span>
              </p>
            )}
          </div>

          {/* Center Column: Property Consultant Branding (Footer Only) */}
          <div className="md:col-span-4 md:border-l md:border-white/10 md:pl-8">
            <p className="text-base font-semibold tracking-[0.14em] uppercase text-[#FAF8F3]">
              {footerConsultant.name}
            </p>
            <p className="mt-0.5 text-[11px] tracking-[0.18em] uppercase text-[#D9B66E] font-medium">
              {footerConsultant.role}
            </p>

            <div className="mt-4">
              <p className="text-[11px] tracking-[0.12em] uppercase text-[#CBD5E1]/70">
                Enquiry Contact Number:
              </p>
              <div className="mt-1.5 flex flex-col gap-2 text-xs sm:text-sm font-medium text-[#FAF8F3] tabular-nums">
                {footerConsultant.phones.map((phone) => (
                  <div key={phone} className="flex items-center gap-3">
                    <a
                      href={`tel:+91${phone}`}
                      onClick={() => trackPhoneClick(phone, 'Footer Consultant Phone')}
                      className="hover:text-[#D9B66E] transition-colors"
                    >
                      +91 {phone}
                    </a>
                    <span aria-hidden="true" className="text-white/20">
                      |
                    </span>
                    <a
                      href={buildWhatsAppUrl(phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(phone, 'Footer WhatsApp Enquiry')}
                      className="text-xs font-semibold text-[#D9B66E] hover:text-[#FAF8F3] transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 text-xs text-[#CBD5E1] tabular-nums">
              <p className="text-[#CBD5E1]/75">{footerConsultant.reraLabel}:</p>
              <p className="mt-0.5 font-semibold text-[#D9B66E]">{footerConsultant.reraNumber}</p>
            </div>
          </div>

          {/* Right Column: Property Guides & Page Links */}
          <nav
            aria-label="Footer Property Guides Navigation"
            className="md:col-span-4 flex flex-col gap-2.5 text-sm md:items-end"
          >
            <p className="text-xs tracking-[0.16em] uppercase text-[#D9B66E] font-medium mb-1">
              PROPERTY GUIDES
            </p>
            {PAGE_GUIDE_LINKS.map((guide) => (
              <a
                key={guide.slug}
                href={guide.href}
                aria-current={currentPage === guide.slug ? 'page' : undefined}
                className="text-[#CBD5E1] hover:text-[#D9B66E] transition-colors"
              >
                {guide.label}
              </a>
            ))}
            <a
              href={currentPage === 'home' ? '#enquire' : '/#enquire'}
              className="text-[#D9B66E] hover:text-[#E6C98A] transition-colors"
            >
              Enquiry Form
            </a>
          </nav>
        </div>

        {/* Bottom Footer: Disclaimer, Copyright & Interactive Legal Links */}
        <div className="pt-7 space-y-4">
          <p className="text-[11px] text-[#CBD5E1]/75 leading-relaxed max-w-4xl">
            {footerConsultant.disclaimer}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-[#CBD5E1]/70">
            <p className="tabular-nums">
              © {currentYear} {projectName}. {offerHighlight.configuration} ·{' '}
              {offerHighlight.carpetArea} · {offerHighlight.price} {offerHighlight.priceQualifier}.
            </p>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="text-[#CBD5E1] hover:text-[#D9B66E] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="text-[#CBD5E1] hover:text-[#D9B66E] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
