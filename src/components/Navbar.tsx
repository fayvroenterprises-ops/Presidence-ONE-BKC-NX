import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { PageSlug } from '../data/seoPagesData';
import { EnquiryType } from '../utils/validation';

interface NavbarProps {
  currentPage?: PageSlug;
  onOpenEnquiry: (enquiryType: EnquiryType, source: string) => void;
}

const NAV_LINKS = [
  { label: 'Parking', hash: '#parking' },
  { label: 'Highlights', hash: '#overview' },
  { label: 'Amenities', hash: '#amenities' },
  { label: 'Pricing', hash: '#pricing' },
  { label: 'Location', hash: '#location' },
];

export function Navbar({ currentPage = 'home', onOpenEnquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = currentPage === 'home';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);

  const handleMobileNavClick = (hash: string) => {
    setMobileMenuOpen(false);
    if (isHome) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.location.href = `/${hash}`;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 xl:right-[320px] z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen || !isHome
          ? 'bg-[#07172B]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#07172B]/85 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href={isHome ? '#top' : '/'}
          className="font-display text-2xl md:text-[26px] font-semibold tracking-wide text-[#FAF8F3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9B66E]"
        >
          {PROJECT_DATA.brandShort}
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium tracking-wide text-[#FAF8F3]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.hash}
              href={resolveHref(link.hash)}
              className="relative py-1 hover:text-[#D9B66E] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#D9B66E] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9B66E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenEnquiry('Site Visit', 'Navbar Book A Site Visit')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs md:text-sm font-semibold tracking-wide text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F3]"
          >
            BOOK A SITE VISIT
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF8F3] hover:text-[#D9B66E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9B66E]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#07172B] border-t border-white/10 px-6 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.hash}
                href={resolveHref(link.hash)}
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                    handleMobileNavClick(link.hash);
                  } else {
                    setMobileMenuOpen(false);
                  }
                }}
                className="py-2 text-base font-medium text-[#FAF8F3] hover:text-[#D9B66E] border-b border-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry('Cost Sheet', 'Mobile Menu Get Latest Cost Sheet');
                }}
                className="w-full py-3.5 px-4 text-sm font-semibold text-[#07172B] bg-[#D9B66E] hover:bg-[#E6C98A] transition-colors cursor-pointer"
              >
                GET LATEST COST SHEET
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry('Site Visit', 'Mobile Menu Book A Site Visit');
                }}
                className="w-full py-3.5 px-4 text-sm font-medium text-[#FAF8F3] border border-[#D9B66E]/60 hover:border-[#D9B66E] transition-colors cursor-pointer"
              >
                BOOK A SITE VISIT
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
