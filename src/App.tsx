import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectOverview } from './components/ProjectOverview';
import { AmenitiesSection } from './components/AmenitiesSection';
import { PriceHighlight } from './components/PriceHighlight';
import { EnquirySection } from './components/EnquirySection';
import { EnquiryModal } from './components/EnquiryModal';
import { DesktopEnquiryPanel } from './components/DesktopEnquiryPanel';
import { EntryGateForm } from './components/EntryGateForm';
import { Footer } from './components/Footer';
import { LegalDocumentType, LegalModal } from './components/LegalModal';
import { initializeTracking } from './utils/analytics';
import { EnquiryType } from './utils/validation';

export default function App() {
  const [isWebsiteUnlocked, setIsWebsiteUnlocked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Price Details');
  const [enquirySource, setEnquirySource] = useState<string>('Get Best Offer');
  const [legalDocument, setLegalDocument] = useState<LegalDocumentType>(null);

  useEffect(() => {
    initializeTracking();
  }, []);

  const handleUnlockWebsite = useCallback(() => {
    setIsWebsiteUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenEnquiry = useCallback(
    (selectedType: EnquiryType, source: string) => {
      setEnquiryType(selectedType);
      setEnquirySource(source);
      setModalOpen(true);
    },
    []
  );

  if (!isWebsiteUnlocked) {
    return <EntryGateForm onUnlock={handleUnlockWebsite} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#07172B] xl:pr-[320px]">
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />
        <ProjectOverview onOpenEnquiry={handleOpenEnquiry} />
        <AmenitiesSection />
        <PriceHighlight onOpenEnquiry={handleOpenEnquiry} />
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
