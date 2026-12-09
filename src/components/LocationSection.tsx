import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Expand, MapPin, Navigation, Train, X } from 'lucide-react';
import { PROJECT_DATA } from '../data/projectData';
import { SafeImage } from './SafeImage';

export function LocationSection() {
  const { locationSection, fullAddress } = PROJECT_DATA;
  const [mapExpanded, setMapExpanded] = useState(false);

  useEffect(() => {
    if (!mapExpanded) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMapExpanded(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mapExpanded]);

  return (
    <section
      id="location"
      className="py-20 md:py-28 bg-[#FAF8F3] text-[#07172B] border-t border-[#07172B]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Exact Address */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#07172B]/10">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.18em] uppercase text-[#B8934A] font-semibold mb-3">
              {locationSection.kicker}
            </p>
            <h2
              className="font-display font-medium text-[#07172B] leading-[1.1] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              {locationSection.title}
            </h2>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#07172B]/10 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#B8934A] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#3D4C5E] font-medium">
                  {locationSection.addressLabel}
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-[#07172B] leading-relaxed">
                  {fullAddress}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Map + Connectivity Destinations */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Official Brochure Location Map */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <button
              type="button"
              onClick={() => setMapExpanded(true)}
              className="group relative w-full h-full min-h-[340px] overflow-hidden bg-[#07172B] border border-[#07172B]/15 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07172B]"
            >
              <SafeImage
                src={locationSection.mapImage.src}
                alt={locationSection.mapImage.alt}
                fallbackTitle="Location Map"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07172B]/85 via-transparent to-transparent"
              />
              <div className="absolute top-4 right-4 px-3.5 py-2 flex items-center gap-2 bg-[#07172B]/85 text-[#FAF8F3] border border-white/15 text-xs font-medium">
                <Expand className="w-3.5 h-3.5 text-[#D9B66E]" />
                <span>Expand Map</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs tracking-[0.14em] uppercase text-[#D9B66E]">
                  LBS Marg · Kurla West · BKC Corridor
                </p>
                <p className="font-display text-xl sm:text-2xl text-[#FAF8F3] mt-1">
                  {locationSection.mapImage.caption}
                </p>
              </div>
            </button>
          </motion.div>

          {/* Brochure Connectivity Destinations */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {locationSection.connectivityGroups.map((group, idx) => (
              <div
                key={group.title}
                className="bg-[#FFFFFF] border border-[#07172B]/10 p-6 sm:p-7 flex-1"
              >
                <div className="flex items-center gap-2.5 pb-4 border-b border-[#07172B]/10">
                  {idx === 0 ? (
                    <Navigation className="w-4 h-4 text-[#B8934A] shrink-0" />
                  ) : (
                    <Train className="w-4 h-4 text-[#B8934A] shrink-0" />
                  )}
                  <h3 className="font-display text-2xl font-medium text-[#07172B]">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {group.items.map((destination) => (
                    <li
                      key={destination}
                      className="flex items-center justify-between text-sm text-[#07172B] py-1.5 border-b border-[#07172B]/6 last:border-b-0"
                    >
                      <span className="font-medium">{destination}</span>
                      <span className="text-xs text-[#B8934A]" aria-hidden="true">
                        ·
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable Location Map Lightbox */}
      {mapExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Location Map"
          className="fixed inset-0 z-50 bg-[#07172B]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setMapExpanded(false)}
        >
          <div
            className="flex items-center justify-between text-[#FAF8F3]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs tracking-[0.16em] uppercase text-[#D9B66E]">
              {locationSection.mapImage.caption}
            </p>
            <button
              type="button"
              onClick={() => setMapExpanded(false)}
              aria-label="Close location map"
              className="w-11 h-11 flex items-center justify-center border border-white/15 text-[#FAF8F3] hover:border-[#D9B66E] hover:text-[#D9B66E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="max-w-6xl w-full mx-auto my-auto max-h-[82vh] overflow-hidden border border-white/10 bg-[#0C213D]"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={locationSection.mapImage.src}
              alt={locationSection.mapImage.alt}
              fallbackTitle="Location Map"
              className="w-full max-h-[82vh] object-contain mx-auto"
            />
          </div>

          <p className="text-center text-xs sm:text-sm text-[#CBD5E1]">{fullAddress}</p>
        </div>
      )}
    </section>
  );
}
