import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectOverview } from './components/ProjectOverview';
import { AmenitiesSection } from './components/AmenitiesSection';
import { PriceHighlight } from './components/PriceHighlight';
import { LocationSection } from './components/LocationSection';
import { EnquirySection } from './components/EnquirySection';
import { EnquiryModal } from './components/EnquiryModal';
import { DesktopEnquiryPanel } from './components/DesktopEnquiryPanel';
import { Footer } from './components/Footer';
import { LegalDocumentType, LegalModal } from './components/LegalModal';
import { initializeTracking } from './utils/analytics';
import { EnquiryType } from './utils/validation';

const AUTO_POPUP_STORAGE_KEY = 'presidence_one_auto_popup_shown';
const AUTO_POPUP_DELAY_MS = 2000;

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Price Details');
  const [enquirySource, setEnquirySource] = useState<string>('Auto Enquiry Popup');
  const [legalDocument, setLegalDocument] = useState<LegalDocumentType>(null);
  const userTriggeredRef = useRef(false);

  useEffect(() => {
    initializeTracking();
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AUTO_POPUP_STORAGE_KEY) === 'true') {
        return;
      }
    } catch {
      // Ignore sessionStorage restrictions
    }

    let timerId: number | undefined;

    const schedulePopup = () => {
      if (timerId !== undefined || userTriggeredRef.current) return;
      timerId = window.setTimeout(() => {
        if (userTriggeredRef.current) return;
        try {
          if (sessionStorage.getItem(AUTO_POPUP_STORAGE_KEY) === 'true') {
            return;
          }
          sessionStorage.setItem(AUTO_POPUP_STORAGE_KEY, 'true');
        } catch {
          // Ignore storage errors
        }
        setEnquiryType('Price Details');
        setEnquirySource('Auto Enquiry Popup');
        setModalOpen(true);
      }, AUTO_POPUP_DELAY_MS);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        schedulePopup();
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };

    if (document.visibilityState === 'visible') {
      schedulePopup();
    } else {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handleOpenEnquiry = useCallback(
    (selectedType: EnquiryType, source: string) => {
      userTriggeredRef.current = true;
      try {
        sessionStorage.setItem(AUTO_POPUP_STORAGE_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
      setEnquiryType(selectedType);
      setEnquirySource(source);
      setModalOpen(true);
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#07172B] xl:pr-[320px]">
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />
        <ProjectOverview onOpenEnquiry={handleOpenEnquiry} />
        <AmenitiesSection />
        <PriceHighlight onOpenEnquiry={handleOpenEnquiry} />
        <LocationSection />
        <EnquirySection onOpenEnquiry={handleOpenEnquiry} />
      </main>

      <Footer onOpenLegal={setLegalDocument} />

      <DesktopEnquiryPanel onOpenEnquiry={handleOpenEnquiry} />

      <EnquiryModal
        isOpen={modalOpen}
        initialEnquiryType={enquiryType}
        enquirySource={enquirySource}
        onClose={() => setModalOpen(false)}
      />

      <LegalModal
        documentType={legalDocument}
        onClose={() => setLegalDocument(null)}
      />
    </div>
  );
}
