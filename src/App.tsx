import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ParkingHighlightSection } from './components/ParkingHighlightSection';
import { ProjectOverview } from './components/ProjectOverview';
import { AmenitiesSection } from './components/AmenitiesSection';
import { PriceHighlight } from './components/PriceHighlight';
import { LocationSection } from './components/LocationSection';
import { SeoLandingPage } from './components/SeoLandingPage';
import { EnquirySection } from './components/EnquirySection';
import { EnquiryModal } from './components/EnquiryModal';
import { DesktopEnquiryPanel } from './components/DesktopEnquiryPanel';
import { Footer } from './components/Footer';
import { LegalDocumentType, LegalModal } from './components/LegalModal';
import { GOOGLE_SITE_VERIFICATION } from './config/leadConfig';
import { PageSlug } from './data/seoPagesData';
import { hasConfirmedEnquiryInSession } from './services/leadSubmission';
import { initializeTracking } from './utils/analytics';
import { EnquiryType } from './utils/validation';

const INITIAL_POPUP_DELAY_MS = 3000;
const REOPEN_POPUP_DELAY_MS = 20000;

function resolveCurrentPage(): PageSlug {
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname.toLowerCase();
    if (pathname.includes('/2-bhk-flats-in-kurla-west')) return 'kurla-west';
    if (pathname.includes('/2-bhk-flats-lbs-marg')) return 'lbs-marg';
    if (pathname.includes('/presidence-one-bkc-nex')) return 'project';
  }

  if (typeof document !== 'undefined') {
    const attr = document.getElementById('root')?.dataset.page;
    if (attr === 'kurla-west' || attr === 'lbs-marg' || attr === 'project' || attr === 'home') {
      return attr;
    }
  }

  return 'home';
}

export default function App() {
  const currentPage = useMemo(() => resolveCurrentPage(), []);

  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Price Details');
  const [enquirySource, setEnquirySource] = useState<string>('Auto Enquiry Popup');
  const [legalDocument, setLegalDocument] = useState<LegalDocumentType>(null);

  const modalOpenRef = useRef(false);
  const hasSubmittedRef = useRef(hasConfirmedEnquiryInSession());
  const autoTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    modalOpenRef.current = modalOpen;
  }, [modalOpen]);

  const clearAutoTimer = useCallback(() => {
    if (autoTimerRef.current !== undefined) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = undefined;
    }
  }, []);

  const hasSubmittedThisSession = useCallback(() => {
    return hasSubmittedRef.current || hasConfirmedEnquiryInSession();
  }, []);

  const scheduleAutoPopup = useCallback(
    (delayMs: number) => {
      clearAutoTimer();
      if (hasSubmittedThisSession() || modalOpenRef.current) {
        return;
      }

      autoTimerRef.current = window.setTimeout(() => {
        autoTimerRef.current = undefined;
        if (hasSubmittedThisSession() || modalOpenRef.current) {
          return;
        }
        setEnquiryType('Price Details');
        setEnquirySource('Auto Enquiry Popup');
        setModalOpen(true);
      }, delayMs);
    },
    [clearAutoTimer, hasSubmittedThisSession]
  );

  useEffect(() => {
    initializeTracking();

    if (
      GOOGLE_SITE_VERIFICATION &&
      typeof document !== 'undefined' &&
      !document.querySelector('meta[name="google-site-verification"]')
    ) {
      const meta = document.createElement('meta');
      meta.name = 'google-site-verification';
      meta.content = GOOGLE_SITE_VERIFICATION;
      document.head.appendChild(meta);
    }
  }, []);

  useEffect(() => {
    if (hasSubmittedThisSession()) {
      return;
    }

    const startInitialTimer = () => {
      if (hasSubmittedThisSession() || modalOpenRef.current) return;
      scheduleAutoPopup(INITIAL_POPUP_DELAY_MS);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        startInitialTimer();
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };

    if (document.visibilityState === 'visible') {
      startInitialTimer();
    } else {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
      clearAutoTimer();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [clearAutoTimer, hasSubmittedThisSession, scheduleAutoPopup]);

  const handleOpenEnquiry = useCallback(
    (selectedType: EnquiryType, source: string) => {
      clearAutoTimer();
      setEnquiryType(selectedType);
      setEnquirySource(source);
      setModalOpen(true);
    },
    [clearAutoTimer]
  );

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    modalOpenRef.current = false;
    if (!hasSubmittedThisSession()) {
      scheduleAutoPopup(REOPEN_POPUP_DELAY_MS);
    }
  }, [hasSubmittedThisSession, scheduleAutoPopup]);

  const handleLeadConfirmed = useCallback(() => {
    hasSubmittedRef.current = true;
    clearAutoTimer();
  }, [clearAutoTimer]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#07172B] pb-14 xl:pb-0 xl:pr-[320px]">
      <Navbar currentPage={currentPage} onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        {currentPage === 'home' ? (
          <>
            <HeroSection onOpenEnquiry={handleOpenEnquiry} />
            <ParkingHighlightSection onOpenEnquiry={handleOpenEnquiry} />
            <ProjectOverview onOpenEnquiry={handleOpenEnquiry} />
            <AmenitiesSection onOpenEnquiry={handleOpenEnquiry} />
            <PriceHighlight onOpenEnquiry={handleOpenEnquiry} />
            <LocationSection onOpenEnquiry={handleOpenEnquiry} />
          </>
        ) : (
          <SeoLandingPage page={currentPage} onOpenEnquiry={handleOpenEnquiry} />
        )}

        <EnquirySection
          onOpenEnquiry={handleOpenEnquiry}
          onLeadConfirmed={handleLeadConfirmed}
        />
      </main>

      <Footer currentPage={currentPage} onOpenLegal={setLegalDocument} />

      <DesktopEnquiryPanel
        onOpenEnquiry={handleOpenEnquiry}
        onLeadConfirmed={handleLeadConfirmed}
      />

      <EnquiryModal
        isOpen={modalOpen}
        initialEnquiryType={enquiryType}
        enquirySource={enquirySource}
        onClose={handleCloseModal}
        onLeadConfirmed={handleLeadConfirmed}
      />

      <LegalModal
        documentType={legalDocument}
        onClose={() => setLegalDocument(null)}
      />
    </div>
  );
}
