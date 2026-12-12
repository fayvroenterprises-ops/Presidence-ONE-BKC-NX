import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ParkingHighlightSection } from './components/ParkingHighlightSection';
import { ProjectOverview } from './components/ProjectOverview';
import { AmenitiesSection } from './components/AmenitiesSection';
import { PriceHighlight } from './components/PriceHighlight';
import { LocationSection } from './components/LocationSection';
import { EnquirySection } from './components/EnquirySection';
import { EnquiryModal } from './components/EnquiryModal';
import { DesktopEnquiryPanel } from './components/DesktopEnquiryPanel';
import { Footer } from './components/Footer';
import { LegalDocumentType, LegalModal } from './components/LegalModal';
import { hasConfirmedEnquiryInSession } from './services/leadSubmission';
import { initializeTracking } from './utils/analytics';
import { EnquiryType } from './utils/validation';

const INITIAL_POPUP_DELAY_MS = 3000;
const REOPEN_POPUP_DELAY_MS = 20000;

export default function App() {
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
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />
        <ParkingHighlightSection onOpenEnquiry={handleOpenEnquiry} />
        <ProjectOverview onOpenEnquiry={handleOpenEnquiry} />
        <AmenitiesSection onOpenEnquiry={handleOpenEnquiry} />
        <PriceHighlight onOpenEnquiry={handleOpenEnquiry} />
        <LocationSection onOpenEnquiry={handleOpenEnquiry} />
        <EnquirySection
          onOpenEnquiry={handleOpenEnquiry}
          onLeadConfirmed={handleLeadConfirmed}
        />
      </main>

      <Footer onOpenLegal={setLegalDocument} />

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
