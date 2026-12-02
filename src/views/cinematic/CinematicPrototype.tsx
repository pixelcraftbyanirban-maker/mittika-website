import React, { useRef, useState, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicEntranceSequence } from './CinematicEntranceSequence';
import { CinematicEntryScene } from './CinematicEntryScene';
import { Act02ThreadScene } from './Act02ThreadScene';
import { Act03TextileScene } from './Act03TextileScene';
import { Act04GarmentScene } from './Act04GarmentScene';
import { Act05CollectionScene } from './Act05CollectionScene';
import { SectionVideoBridge } from './SectionVideoBridge';
import { ShoppingBagDrawer } from '../../components/06-inquiry/ShoppingBagDrawer';
import { OrderReviewModal } from '../../components/06-inquiry/OrderReviewModal';
import { CustomerDetailsModal } from '../../components/06-inquiry/CustomerDetailsModal';
import { InquiryConfirmationModal } from '../../components/06-inquiry/InquiryConfirmationModal';
import { useBag } from '../../context/BagContext';
import { useNavigation } from '../../context/NavigationContext';
import { BrandLogo } from '../../components/04-content/BrandLogo';
import './cinematic.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export type EntranceStage = 'ENTRANCE' | 'REVEALING_MAIN' | 'MAIN_EXPERIENCE';

export const CinematicPrototype: React.FC = () => {
  const progressTextRef = useRef<HTMLSpanElement | null>(null);
  const [manualReducedMotion, setManualReducedMotion] = useState<boolean>(false);
  const [motionAnnouncement, setMotionAnnouncement] = useState<string>('');
  const [entranceStage, setEntranceStage] = useState<EntranceStage>(() => {
    if (typeof window === 'undefined') return 'MAIN_EXPERIENCE';
    const hash = window.location.hash;
    const isDeepLinked = Boolean(hash && hash.startsWith('#act-'));
    return isDeepLinked ? 'MAIN_EXPERIENCE' : 'ENTRANCE';
  });
  const { itemCount } = useBag();
  const { openBag } = useNavigation();

  const isMainMounted =
    entranceStage === 'REVEALING_MAIN' || entranceStage === 'MAIN_EXPERIENCE';

  // Lock document scroll while entrance overlay is active
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (entranceStage !== 'MAIN_EXPERIENCE') {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [entranceStage]);

  // Passive window scroll listener for narrative progress telemetry without React re-renders
  useEffect(() => {
    if (!isMainMounted) return;
    const handleGlobalScroll = () => {
      if (!progressTextRef.current) return;
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        progressTextRef.current.textContent = '0%';
        return;
      }
      const overallPercent = Math.min(100, Math.max(0, Math.round((scrollY / maxScroll) * 100)));
      progressTextRef.current.textContent = `${overallPercent}%`;
    };

    window.addEventListener('scroll', handleGlobalScroll, { passive: true });
    handleGlobalScroll();
    return () => window.removeEventListener('scroll', handleGlobalScroll);
  }, [isMainMounted]);

  // Handle direct hash navigation (e.g. /?cinematic#act-05) after initial layout settles
  useEffect(() => {
    if (typeof window === 'undefined' || entranceStage !== 'MAIN_EXPERIENCE') return;
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [entranceStage]);

  // Refresh GSAP ScrollTrigger geometry after reduced-motion toggles or handoff
  useEffect(() => {
    if (entranceStage !== 'MAIN_EXPERIENCE' || typeof window === 'undefined') return;
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [entranceStage, manualReducedMotion]);

  const handleEntranceRevealStart = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    setEntranceStage('REVEALING_MAIN');
  }, []);

  const handleEntranceComplete = useCallback(() => {
    setEntranceStage('MAIN_EXPERIENCE');
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        const act01 = document.getElementById('act-01');
        if (act01) {
          act01.focus({ preventScroll: true });
        }
      });
    }
  }, []);

  const handleReturnToProduction = () => {
    if (typeof window !== 'undefined') {
      window.location.href = `${window.location.pathname}?experience=production`;
    }
  };

  const scrollToCinematicAct = useCallback(
    (actId: 'act-04' | 'act-05') => {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      window.requestAnimationFrame(() => {
        const target = document.getElementById(actId);
        if (!target) return;
        ScrollTrigger.refresh();
        const prefersReduced =
          manualReducedMotion ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
        const focusDelay = prefersReduced ? 0 : 120;
        window.setTimeout(() => {
          const heading = target.querySelector<HTMLElement>('h2, h3');
          if (heading) {
            if (!heading.hasAttribute('tabindex')) {
              heading.setAttribute('tabindex', '-1');
            }
            heading.focus({ preventScroll: true });
          }
        }, focusDelay);
      });
    },
    [manualReducedMotion]
  );

  const toggleReducedMotion = () => {
    setManualReducedMotion((prev) => {
      const next = !prev;
      setMotionAnnouncement(
        next
          ? 'Reduced motion mode enabled. Static architectural reading view active.'
          : 'Cinematic motion mode enabled.'
      );
      return next;
    });
  };

  return (
    <div className="cinematic-canvas min-h-[100dvh] w-full max-w-full bg-[#CAB29A] text-[#2C241E] flex flex-col font-sans selection:bg-[#1C2A39] selection:text-[#FAFAFA] box-border">
      {/* Screen-reader live announcement for motion mode toggles */}
      <div className="sr-only" role="status" aria-live="polite">
        {motionAnnouncement}
      </div>

      {/* Dedicated 6-Stage Architectural Entrance Sequence */}
      {entranceStage !== 'MAIN_EXPERIENCE' && (
        <CinematicEntranceSequence
          manualReducedMotion={manualReducedMotion}
          onRevealStart={handleEntranceRevealStart}
          onComplete={handleEntranceComplete}
        />
      )}

      {/* Floating Development Preview Controls — Warm Editorial HUD settling into final posture */}
      {isMainMounted && (
        <header
          aria-label="Cinematic Prototype Preview Controls"
          className={`fixed top-2 left-2 right-2 sm:top-4 sm:left-4 sm:right-4 z-50 max-w-5xl mx-auto bg-[#E3DDD5]/[0.88] border border-[#2C241E]/15 border-t-2 border-t-[#993333] shadow-[0_2px_10px_rgba(44,36,30,0.08)] px-2.5 sm:px-6 py-2 sm:py-3 flex items-center justify-between font-mono text-[9px] sm:text-[11px] uppercase tracking-wider text-[#2C241E] box-border transition-all duration-500 ease-out ${
            entranceStage === 'MAIN_EXPERIENCE'
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <BrandLogo variant="original" className="h-5 sm:h-7 w-auto" />
            <span className="text-[#2C241E]/30 hidden sm:inline">|</span>
            <span className="text-[#2C241E]/80 font-bold hidden md:inline">
              EXHIBITION PROTOTYPE · ACTS 01–05
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Real-time telemetry (direct DOM update) */}
            <div className="flex items-center gap-1">
              <span className="text-[#2C241E]/75 hidden xs:inline">PROGRESS:</span>
              <span
                ref={progressTextRef}
                className="font-bold text-[#993333] min-w-[26px] sm:min-w-[34px] text-right font-mono"
              >
                0%
              </span>
            </div>

            {/* Inquiry Folio Trigger Button */}
            <button
              type="button"
              onClick={openBag}
              aria-label={`Open Inquiry Folio, ${itemCount} items`}
              className="px-2 sm:px-3 py-1 bg-[#FAFAFA]/85 text-[#2C241E] border border-[#2C241E]/20 hover:border-[#993333] hover:text-[#993333] font-mono text-[8px] sm:text-[10px] font-bold uppercase tracking-wider transition-colors shrink-0 whitespace-nowrap min-h-[32px] sm:min-h-[36px] flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#993333]"
            >
              <span>FOLIO</span>
              <span className="text-[#993333] font-bold">({itemCount})</span>
            </button>

            {/* Manual Reduced-Motion QA Switch */}
            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={manualReducedMotion}
              className={`px-1.5 sm:px-2.5 py-1 text-[8px] sm:text-[10px] font-bold border transition-colors shrink-0 whitespace-nowrap min-h-[32px] sm:min-h-[36px] flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#993333] ${
                manualReducedMotion
                  ? 'bg-[#993333] text-[#FAFAFA] border-[#993333]'
                  : 'bg-[#FAFAFA]/85 text-[#2C241E] border-[#2C241E]/20 hover:border-[#993333]'
              }`}
            >
              {manualReducedMotion ? '⚡ REDUCED' : '🎬 MOTION'}
            </button>

            {/* Return to production button */}
            <button
              type="button"
              onClick={handleReturnToProduction}
              className="px-2 sm:px-3.5 py-1 bg-[#1C2A39] text-[#FAFAFA] font-bold hover:bg-[#993333] transition-colors border border-[#1C2A39] hover:border-[#993333] text-[8px] sm:text-[10px] shrink-0 whitespace-nowrap min-h-[32px] sm:min-h-[36px] flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#993333]"
            >
              ← RETURN
            </button>
          </div>
        </header>
      )}

      {/* Existing Website Experience: Act 01 -> Act 02 -> Act 03 -> Act 04 -> Act 05
          Mounted only upon entrance reveal/handoff so entrance media never contends with main acts */}
      {isMainMounted && (
        <>
          <main className="w-full max-w-full flex-1 box-border">
            {/* Act 01: The Entrance Threshold */}
            <CinematicEntryScene manualReducedMotion={manualReducedMotion} />

            {/* Bridge 01 → 02: Threshold of Craft into The Thread */}
            <SectionVideoBridge
              id="bridge-01-02"
              ariaLabel="Architectural video bridge transitioning from Act 01 Threshold to Act 02 The Thread"
              videoSrc="/assets/videos/macro-weave-khadi-textile.mp4"
              posterSrc="/assets/materials/jamdani-weave-macro.jpg"
              bridgeIndexLabel="TRANSIT 01 → 02"
              bridgeTitle="ENTERING RAW FIBER · HANDLOOM LATTICE"
              startSec={0.4}
              endSec={6.4}
              toneClassName="bg-[#CAB29A]"
              manualReducedMotion={manualReducedMotion}
            />

            {/* Act 02: The Thread */}
            <Act02ThreadScene manualReducedMotion={manualReducedMotion} />

            {/* Bridge 02 → 03: The Thread into Architecture of Weave */}
            <SectionVideoBridge
              id="bridge-02-03"
              ariaLabel="Architectural portal traversal bridging Act 02 The Thread into Act 03 Architecture of Weave"
              videoSrc="/assets/videos/spatial-minimalist-traversal.mp4"
              posterSrc="/assets/architecture/rotunda-pavilion.jpg"
              bridgeIndexLabel="TRANSIT 02 → 03"
              bridgeTitle="SANCTUARY PORTAL · TOWARD THE PAVILION"
              startSec={0.2}
              endSec={6.2}
              toneClassName="bg-[#CAB29A]"
              manualReducedMotion={manualReducedMotion}
            />

            {/* Act 03: The Textile */}
            <Act03TextileScene manualReducedMotion={manualReducedMotion} />

            {/* Act 04: The Garment */}
            <Act04GarmentScene manualReducedMotion={manualReducedMotion} />

            {/* Act 05: The Collection */}
            <Act05CollectionScene manualReducedMotion={manualReducedMotion} />
          </main>

          {/* Complete Inquiry Folio Overlay & Modal Chain */}
          <ShoppingBagDrawer onExploreCollection={() => scrollToCinematicAct('act-05')} />
          <OrderReviewModal />
          <CustomerDetailsModal />
          <InquiryConfirmationModal
            onReturnToGallery={() => scrollToCinematicAct('act-04')}
            onExploreLookbook={() => scrollToCinematicAct('act-05')}
          />
        </>
      )}
    </div>
  );
};
