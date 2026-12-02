import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GARMENT_CATALOG } from '../../data/catalog';
import { Garment } from '../../types';
import { useBag } from '../../context/BagContext';
import { useNavigation } from '../../context/NavigationContext';
import { useCinematicVideo } from './hooks/useCinematicVideo';
import { CollectionSpecimenCard } from './CollectionSpecimenCard';
import { CollectionFolioBar } from './CollectionFolioBar';
import { WovenBackdrop } from '../../components/04-content/WovenBackdrop';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type ArrivalStage = 'DORMANT' | 'PLAYING' | 'SETTLED' | 'FALLBACK';

export interface Act05CollectionSceneProps {
  manualReducedMotion?: boolean;
}

export const Act05CollectionScene: React.FC<Act05CollectionSceneProps> = ({ manualReducedMotion = false }) => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'COATS' | 'TUNICS' | 'TROUSERS'>('ALL');
  const { addItem } = useBag();
  const { openBag } = useNavigation();

  const arrivalRegionRef = useRef<HTMLDivElement | null>(null);
  const vistaFrameRef = useRef<HTMLDivElement | null>(null);

  // Single-shot arrival latches so back-and-forth scrolling never retriggers autoplay
  const hasTriggeredAutoArrivalRef = useRef<boolean>(false);
  const hasSettledArrivalRef = useRef<boolean>(false);

  const [osPrefersReducedMotion, setOsPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const isReducedMotion = Boolean(manualReducedMotion || osPrefersReducedMotion);

  const [isPrewarmed, setIsPrewarmed] = useState<boolean>(false);
  const [videoAvailable, setVideoAvailable] = useState<boolean>(true);
  const [arrivalStage, setArrivalStage] = useState<ArrivalStage>('DORMANT');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => setOsPrefersReducedMotion(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
  }, []);

  const vistaVideo = useCinematicVideo({
    enabled: !isReducedMotion && videoAvailable,
    autoPlayWhenVisible: false,
    autoObserve: false,
    loop: false,
    preload: isPrewarmed ? 'auto' : 'metadata',
    manualReducedMotion: isReducedMotion,
    loadTimeoutMs: 5000,
    stallTimeoutMs: 4500,
    onEnded: () => {
      hasSettledArrivalRef.current = true;
      setArrivalStage('SETTLED');
    },
    onError: () => {
      setVideoAvailable(false);
      setArrivalStage('FALLBACK');
    },
    onTimeout: () => {
      setVideoAvailable(false);
      setArrivalStage('FALLBACK');
    },
  });

  const prepareRef = useRef(vistaVideo.prepare);
  const playRef = useRef(vistaVideo.play);
  const pauseRef = useRef(vistaVideo.pause);
  prepareRef.current = vistaVideo.prepare;
  playRef.current = vistaVideo.play;
  pauseRef.current = vistaVideo.pause;

  // Separate pre-warm & arrival visibility observers without decoder contention with Act 04
  useEffect(() => {
    const target = arrivalRegionRef.current;
    if (!target || isReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const prewarmObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsPrewarmed(true);
            prepareRef.current();
          }
        });
      },
      { threshold: 0.01, rootMargin: '260px 0px' }
    );

    const arrivalObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsPrewarmed(true);

            // Play the panoramic arrival vista once on first arrival; never replay automatically on re-entry
            if (!hasTriggeredAutoArrivalRef.current && videoAvailable && !isReducedMotion) {
              hasTriggeredAutoArrivalRef.current = true;
              setArrivalStage('PLAYING');
              void playRef.current().then((started) => {
                if (!started && !hasSettledArrivalRef.current) {
                  setArrivalStage((prev) => (prev === 'FALLBACK' ? 'FALLBACK' : 'SETTLED'));
                }
              });
            }
          } else {
            pauseRef.current();
            setArrivalStage((prev) => (prev === 'PLAYING' ? 'SETTLED' : prev));
          }
        });
      },
      { threshold: 0.15 }
    );

    prewarmObserver.observe(target);
    arrivalObserver.observe(target);

    return () => {
      prewarmObserver.disconnect();
      arrivalObserver.disconnect();
    };
  }, [isReducedMotion, videoAvailable]);

  // Subtle unpinned architectural widening cue as Act 05 enters view (never hides cards or filters)
  useEffect(() => {
    if (!arrivalRegionRef.current || !vistaFrameRef.current || isReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        vistaFrameRef.current,
        { scale: 1.025, y: 12, opacity: 0.9 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: arrivalRegionRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, arrivalRegionRef);

    return () => ctx.revert();
  }, [isReducedMotion]);

  const categories = [
    { id: 'ALL', label: 'ALL', count: GARMENT_CATALOG.length },
    { id: 'COATS', label: 'COATS', count: GARMENT_CATALOG.filter((g) => g.category === 'COATS').length },
    { id: 'TUNICS', label: 'TUNICS', count: GARMENT_CATALOG.filter((g) => g.category === 'TUNICS').length },
    { id: 'TROUSERS', label: 'TROUSERS', count: GARMENT_CATALOG.filter((g) => g.category === 'TROUSERS').length },
  ] as const;

  const filteredGarments = selectedCategory === 'ALL'
    ? GARMENT_CATALOG
    : GARMENT_CATALOG.filter((g) => g.category === selectedCategory);

  const handleAddToFolio = (garment: Garment, size: string) => {
    addItem(garment, size);
  };

  const videoVisible =
    videoAvailable &&
    !isReducedMotion &&
    !vistaVideo.isFallback &&
    vistaVideo.isPlayableReady &&
    (vistaVideo.isActive ||
      vistaVideo.isPaused ||
      arrivalStage === 'PLAYING' ||
      arrivalStage === 'SETTLED');

  const arrivalStatusLabel = isReducedMotion
    ? 'STATIC ARCHIVAL VIEW'
    : !videoAvailable || vistaVideo.isFallback
      ? 'ARCHIVAL STILL VIEW'
      : arrivalStage === 'PLAYING' && vistaVideo.isActive
        ? 'PANORAMIC ARRIVAL'
        : hasSettledArrivalRef.current || arrivalStage === 'SETTLED'
          ? 'SANCTUARY OVERVIEW'
          : 'PAVILION VISTA';

  return (
    <section
      id="act-05"
      aria-label="Act 05: The Collection"
      className="relative w-full max-w-full bg-[#CAB29A] text-[#2C241E] pt-[84px] pb-12 sm:pt-[108px] sm:pb-16 px-4 sm:px-8 lg:px-12 box-border border-t-2 border-[#E8A365] overflow-hidden"
    >
      <WovenBackdrop textureOpacityClassName="opacity-[0.22]" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-10 sm:space-y-14">
        {/* Architectural Gallery Threshold Datum (Warm Editorial Linen Glass) */}
        <div className="w-full flex items-center justify-between gap-2 bg-[#E3DDD5]/[0.84] backdrop-blur-[12px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] shadow-[0_1px_8px_rgba(44,36,30,0.06)] px-4 py-3 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#2C241E]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-1.5 h-1.5 rounded-none bg-[#993333] inline-block shrink-0" />
            <span className="truncate font-semibold text-[#2C241E]">
              <span className="hidden sm:inline">EXHIBITION CONCOURSE // </span>
              <span>SANCTUARY ARCHIVE</span>
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden sm:inline text-[#2C241E]/80">FINAL MOVEMENT</span>
            <span className="text-[#FAFAFA] bg-[#993333] px-2 py-0.5 font-bold">05 / 05</span>
          </div>
        </div>

        {/* Restrained Architectural Gallery Vista Arrival Stage (Card A Paper Plate Frame) */}
        <div
          ref={arrivalRegionRef}
          data-act05-arrival
          className="w-full box-border"
        >
          <div
            ref={vistaFrameRef}
            className="w-full bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-2 sm:p-3 box-border"
          >
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] max-h-[42vh] sm:max-h-[48vh] min-h-[190px] overflow-hidden bg-[#CAB29A]">
              {/* Permanent poster photograph guarantees zero blank frames & reduced-motion fallback */}
              <img
                src="/assets/architecture/wide-gallery.jpg"
                alt="Panoramic view of the MITTIKĀ architectural gallery room with limestone plinths and natural skylight"
                className="w-full h-full object-cover object-center filter brightness-[0.94] contrast-[1.04]"
              />

              {/* Single-shot restrained architectural gallery vista video */}
              {!isReducedMotion && videoAvailable && (
                <video
                  ref={vistaVideo.videoRef}
                  src="/assets/videos/gallery-exploration-vista.mp4"
                  poster="/assets/architecture/wide-gallery.jpg"
                  aria-label="Panoramic gallery vista sweeping across the MITTIKĀ garment plinths"
                  tabIndex={-1}
                  {...vistaVideo.videoProps}
                  className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.95] contrast-[1.04] pointer-events-none transition-opacity duration-700 ease-out ${
                    videoVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}

              <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 pointer-events-none">
                <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] bg-[#1C2A39] text-[#FAFAFA] px-2.5 py-1 font-bold border-l-2 border-l-[#993333] inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-none bg-[#E8A365] inline-block" />
                  <span>GALLERY ARRIVAL · SPATIAL OVERVIEW</span>
                </span>
              </div>
            </div>

            <div className="pt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#2C241E]">
              <span>PLATE 05 · PAVILION ENSEMBLE VISTA</span>
              <span className="text-[#993333] font-semibold">{arrivalStatusLabel}</span>
            </div>
          </div>
        </div>

        {/* Curatorial Act Header — Editorial Card A Container over Woven Ground */}
        <header className="bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] px-6 py-8 sm:px-10 sm:py-10 text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center gap-2 bg-[#1C2A39] px-3 py-1 font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.25em] text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
            <span className="w-1.5 h-1.5 rounded-none bg-[#E8A365] inline-block" />
            <span>ACT 05 / 05 · THE COLLECTION</span>
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#2C241E]">
            THE COLLECTION.
          </h2>

          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-[#993333] font-semibold">
            THE COMPLETE BODY OF WORK
          </p>

          <div className="w-12 h-0.5 bg-[#E8A365] mx-auto my-4" />

          <p className="font-sans text-xs sm:text-sm lg:text-base text-[#2C241E] leading-relaxed max-w-2xl mx-auto">
            From the single thread of Phulia to the volume of the tailored coat, the collection stands as a unified exploration of handloom cloth and structural silhouette. Each garment exists in architectural dialogue with the whole.
          </p>
        </header>

        {/* Category Filters Bar (Card B Warm Linen Bar + Card C Selected Pill) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#E3DDD5] border border-[#1C2A39]/15 border-l-2 border-l-[#993333] px-4 py-4">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#2C241E]">
            FILTER SPECIMENS:
          </span>

          <div
            role="group"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const formattedCount = cat.count < 10 ? `0${cat.count}` : cat.count;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[44px] px-4 py-2 font-mono text-xs uppercase tracking-wider border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C2A39] ${
                    isActive
                      ? 'bg-[#1C2A39] border-[#1C2A39] text-[#FAFAFA] font-bold'
                      : 'bg-[#FAFAFA] border-[#E3DDD5] text-[#2C241E] hover:border-[#993333] font-medium'
                  }`}
                >
                  {cat.label} [{formattedCount}]
                </button>
              );
            })}
          </div>
        </div>

        {/* Curatorial Specimen Grid with Restrained Editorial Asymmetry */}
        <main
          aria-label="Collection Garment Exhibits"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start"
        >
          {filteredGarments.map((garment, index) => {
            // Apply subtle editorial pedestal offset on desktop for natural gallery monograph rhythm
            const isStaggered = selectedCategory === 'ALL' && index % 2 === 1;
            const isSingleSpecimen = filteredGarments.length === 1;

            return (
              <div
                key={garment.id}
                className={`w-full ${isStaggered ? 'md:mt-14' : ''} ${
                  isSingleSpecimen ? 'md:col-span-2 md:max-w-xl md:mx-auto' : ''
                }`}
              >
                <CollectionSpecimenCard
                  garment={garment}
                  onAddToFolio={handleAddToFolio}
                  manualReducedMotion={manualReducedMotion}
                />
              </div>
            );
          })}
        </main>

        {/* Collection Folio Action Bar */}
        <div className="pt-8">
          <CollectionFolioBar onOpenFolio={openBag} />
        </div>
      </div>
    </section>
  );
};
