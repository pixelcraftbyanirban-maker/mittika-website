import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicVideo } from './hooks/useCinematicVideo';

// Register ScrollTrigger once on module evaluation
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Act03TextileSceneProps {
  onProgress?: (progress: number) => void;
  manualReducedMotion?: boolean;
}

export const Act03TextileScene: React.FC<Act03TextileSceneProps> = ({
  onProgress,
  manualReducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const macroVideoRef = useRef<HTMLVideoElement | null>(null);

  // Phase 1 Elements (The Pavilion)
  const phase1GroupRef = useRef<HTMLDivElement | null>(null);
  const loomPlateRef = useRef<HTMLDivElement | null>(null);

  // Phase 2 Elements (The Interlaced Weave - Centerpiece)
  const phase2GroupRef = useRef<HTMLDivElement | null>(null);
  const macroPlateRef = useRef<HTMLDivElement | null>(null);

  // Phase 3 Elements (Suspension & Gravity)
  const phase3GroupRef = useRef<HTMLDivElement | null>(null);
  const drapePlateRef = useRef<HTMLDivElement | null>(null);

  // Phase 4 Elements (The Tailoring Threshold & Exit)
  const chalkGridRef = useRef<HTMLDivElement | null>(null);
  const transitionCurtainRef = useRef<HTMLDivElement | null>(null);

  const [isSectionActive, setIsSectionActive] = useState<boolean>(false);
  const [isMacroPhaseActive, setIsMacroPhaseActive] = useState<boolean>(false);
  const [macroVideoAvailable, setMacroVideoAvailable] = useState<boolean>(true);
  const [bgVideoAvailable, setBgVideoAvailable] = useState<boolean>(true);

  // Keep the ambient source mounted throughout Act 03 so phase changes do not
  // release and reload its decoder. Playback is paused while the macro plate plays.
  const bgCinematic = useCinematicVideo({
    enabled: isSectionActive && bgVideoAvailable,
    autoPlayWhenVisible: false,
    autoObserve: false,
    loop: true,
    preload: isSectionActive ? 'auto' : 'metadata',
    manualReducedMotion,
    visibilityThreshold: 0.08,
    rootMargin: '80px 0px',
    onError: () => setBgVideoAvailable(false),
  });

  const isReducedMotion = bgCinematic.isReducedMotion;

  // Centerpiece Macro Weave Video Lifecycle Controller (Synchronized with Phase 2)
  const macroCinematic = useCinematicVideo({
    videoRef: macroVideoRef,
    enabled: isSectionActive && isMacroPhaseActive && macroVideoAvailable && !isReducedMotion,
    autoPlayWhenVisible: false,
    autoObserve: false,
    loop: true,
    preload: isSectionActive ? 'auto' : 'metadata',
    manualReducedMotion,
    onError: () => setMacroVideoAvailable(false),
  });

  const macroSeekToRef = useRef(macroCinematic.seekTo);
  const macroPlayRef = useRef(macroCinematic.play);
  const macroPauseRef = useRef(macroCinematic.pause);
  const bgPlayRef = useRef(bgCinematic.play);
  const bgPauseRef = useRef(bgCinematic.pause);
  macroSeekToRef.current = macroCinematic.seekTo;
  macroPlayRef.current = macroCinematic.play;
  macroPauseRef.current = macroCinematic.pause;
  bgPlayRef.current = bgCinematic.play;
  bgPauseRef.current = bgCinematic.pause;

  // Play ambient textile pavilion video while Act 03 is intersecting the viewport;
  // on desktop, keep bgVideo uninterrupted during Phase 2 while macroVideo scrubs frame-by-frame.
  useEffect(() => {
    if (isReducedMotion || !isSectionActive || !bgVideoAvailable) {
      bgPauseRef.current();
      return;
    }
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    if (isMobile && isMacroPhaseActive && macroVideoAvailable) {
      bgPauseRef.current();
      return;
    }
    void bgPlayRef.current();
  }, [isSectionActive, isMacroPhaseActive, isReducedMotion, bgVideoAvailable, macroVideoAvailable]);

  // Track section viewport entry/exit cleanly with generous pre-roll margin to avoid edge pauses
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsSectionActive(entry.isIntersecting);
          if (!entry.isIntersecting) {
            setIsMacroPhaseActive(false);
          }
        });
      },
      { threshold: 0.01, rootMargin: '140px 0px' }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Mobile (<768px): autonomously play macro weave during Phase 2, pause otherwise
  useEffect(() => {
    if (isReducedMotion || typeof window === 'undefined') return;
    if (window.innerWidth >= 768) return;
    if (isSectionActive && isMacroPhaseActive && macroVideoAvailable) {
      void macroPlayRef.current();
    } else {
      macroPauseRef.current();
    }
  }, [isSectionActive, isMacroPhaseActive, isReducedMotion, macroVideoAvailable]);

  // GSAP ScrollTrigger Choreography (Four Continuous Phases)
  useEffect(() => {
    if (!containerRef.current || !viewportRef.current) return;

    if (isReducedMotion) {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === containerRef.current) {
          st.kill();
        }
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Deterministic starting states: zero overlap on mount or backward scrub
      gsap.set(
        [phase2GroupRef.current, phase3GroupRef.current, macroPlateRef.current, drapePlateRef.current],
        { autoAlpha: 0, y: 20, scale: 0.96 }
      );
      gsap.set(chalkGridRef.current, { opacity: 0 });
      gsap.set(transitionCurtainRef.current, { y: 0, yPercent: 100, autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.75, // ~30% slower tactile dampening for readable textile phases
          pin: viewportRef.current,
          anticipatePin: 1,
          onToggle: (self) => {
            if (self.isActive) {
              setIsSectionActive(true);
            } else {
              setIsMacroPhaseActive(false);
            }
          },
          onUpdate: (self) => {
            if (onProgress) {
              onProgress(Math.round(self.progress * 100));
            }

            const p = self.progress;
            const inMacroWindow = p >= 0.24 && p <= 0.66;
            setIsMacroPhaseActive((prev) => (prev !== inMacroWindow ? inMacroWindow : prev));

            // Sync macro video seeking on desktop when within Phase 2 window
            const mVideo = macroVideoRef.current;
            if (mVideo && mVideo.duration && window.innerWidth >= 768 && inMacroWindow) {
              const phaseProgress = Math.max(0, Math.min(1, (p - 0.24) / (0.66 - 0.24)));
              const targetTime = 1.5 + phaseProgress * 4.5;
              macroSeekToRef.current(targetTime);
            }
          },
        },
      });

      // -----------------------------------------------------------------
      // PHASE 1: The Architectural Pavilion (Timeline 0.00 -> 0.85)
      // Completes full exit before dead-zone buffer (0.85 -> 0.94).
      // -----------------------------------------------------------------
      tl.fromTo(
        phase1GroupRef.current,
        { autoAlpha: 0.88, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power1.out' },
        0.0
      );

      tl.fromTo(
        loomPlateRef.current,
        { autoAlpha: 0.9, scale: 0.97, y: 12 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.45, ease: 'power2.out' },
        0.05
      );

      tl.to(
        [phase1GroupRef.current, loomPlateRef.current],
        { autoAlpha: 0, y: -24, scale: 0.95, duration: 0.28, ease: 'power2.in' },
        0.57
      );

      // -----------------------------------------------------------------
      // PHASE 2: The Interlaced Weave (Timeline 0.94 -> 2.02)
      // Enters cleanly after Phase 1 reaches autoAlpha: 0; exits before Phase 3.
      // -----------------------------------------------------------------
      tl.fromTo(
        macroPlateRef.current,
        { autoAlpha: 0, scale: 0.97, y: 14 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.34, ease: 'power2.out' },
        0.94
      );

      tl.fromTo(
        phase2GroupRef.current,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' },
        0.96
      );

      // Phase 2 plateau hold
      tl.to({}, { duration: 0.44 }, 1.3);

      tl.to(
        [macroPlateRef.current, phase2GroupRef.current],
        { autoAlpha: 0, scale: 0.97, y: -18, duration: 0.42, ease: 'power2.in' },
        1.74
      );

      // -----------------------------------------------------------------
      // PHASE 3: Suspension & Gravity (Timeline 2.10 -> 2.86)
      // Strict non-overlapping window; exits completely to autoAlpha: 0.
      // -----------------------------------------------------------------
      tl.fromTo(
        drapePlateRef.current,
        { autoAlpha: 0, scale: 0.97, y: 14 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.30, ease: 'power2.out' },
        2.10
      );

      tl.fromTo(
        phase3GroupRef.current,
        { autoAlpha: 0, y: 11 },
        { autoAlpha: 1, y: 0, duration: 0.30, ease: 'power2.out' },
        2.12
      );

      tl.to({}, { duration: 0.20 }, 2.42);

      tl.to(
        [drapePlateRef.current, phase3GroupRef.current],
        { autoAlpha: 0, scale: 0.97, y: -18, duration: 0.38, ease: 'power2.in' },
        2.62
      );

      // -----------------------------------------------------------------
      // PHASE 4: The Tailoring Threshold & Clean Slice Exit (Timeline 2.76 -> 3.60)
      // -----------------------------------------------------------------
      tl.fromTo(
        chalkGridRef.current,
        { opacity: 0 },
        { opacity: 0.16, duration: 0.18, ease: 'power1.out' },
        2.76
      );

      tl.to(
        chalkGridRef.current,
        { autoAlpha: 0, y: -9, duration: 0.38, ease: 'power1.in' },
        2.98
      );

      // Hand off cleanly into Act 04 without introducing a half-screen veil band
      tl.set(
        transitionCurtainRef.current,
        { y: 0, yPercent: 100, autoAlpha: 0 },
        3.14
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [isReducedMotion, onProgress]);

  // =========================================================================
  // RENDER: REDUCED MOTION (Accessible Static Editorial Fallback)
  // =========================================================================
  if (isReducedMotion) {
    return (
      <section
        ref={containerRef}
        id="act-03"
        aria-label="Act 03: The Textile narrative scene (Reduced Motion View)"
        className="relative w-full max-w-full box-border min-h-[100dvh] py-12 px-4 sm:px-8 lg:px-12 bg-[#CAB29A] text-[#2C241E]"
      >
        <div className="max-w-4xl mx-auto space-y-12 sm:space-y-16">
          {/* Section Header */}
          <header className="border-b border-[#2C241E]/20 pb-6">
            <span className="inline-flex items-center gap-2 font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.25em] text-[#993333] font-bold">
              <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" />
              ACT 03 · THE TEXTILE
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2C241E] mt-2 mb-3">
              The Architecture of Weave
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#2C241E] leading-relaxed max-w-xl">
              Between warp and weft, space is negotiated. Individual threads surrender their solitude to form a continuous structural membrane.
            </p>
          </header>

          {/* Part 1: The Pit Loom */}
          <article className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333]">
              <img
                src="/assets/materials/jamdani-weaver-loom.jpg"
                alt="Artisan weaver adjusting warp tension on traditional handloom"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="pt-2 px-1 flex justify-between font-mono text-[9px] text-[#2C241E] uppercase">
                <span>PLATE 03A · THE PIT LOOM</span>
                <span className="text-[#993333] font-bold">WARP TENSION</span>
              </div>
            </div>
            <div className="space-y-3 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-6 text-[#2C241E]">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2C241E]">
                Loom Architecture
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#2C241E] leading-relaxed">
                Before the cloth emerges, hundreds of parallel warp threads are mounted under balanced manual tension. The loom serves as a spatial instrument where every shed opening creates an ephemeral chamber for the shuttle.
              </p>
            </div>
          </article>

          {/* Part 2: The Interlaced Weave */}
          <article className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-3 order-2 md:order-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-6 text-[#2C241E]">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#993333] font-bold">
                TACTILE TOPOGRAPHY
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2C241E]">
                Rhythm Held in Tension
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#2C241E] leading-relaxed">
                Crossed at right angles, longitudinal warp meets transverse weft. The surface retains natural handloom irregularities—subtle slub nodules, breathing pores, and textural relief that diffuse light across the plane.
              </p>
              <div className="pt-2 grid grid-cols-2 gap-2 font-mono text-[8px] sm:text-[9px] text-[#2C241E] uppercase">
                <div className="bg-[#E3DDD5] border-l-2 border-[#993333] p-2">
                  <span className="block text-[#993333] font-bold">STRUCTURE</span>
                  <span className="text-[#2C241E] font-bold">TWO-AXIS INTERLACE</span>
                </div>
                <div className="bg-[#E3DDD5] border-l-2 border-[#993333] p-2">
                  <span className="block text-[#993333] font-bold">SURFACE</span>
                  <span className="text-[#2C241E] font-bold">NATURAL SLUB GRAIN</span>
                </div>
              </div>
            </div>
            <div className="p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] order-1 md:order-2">
              <img
                src="/assets/materials/jamdani-weave-macro.jpg"
                alt="Macroscopic photograph of handwoven textile showing thread interlacing"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="pt-2 px-1 flex justify-between font-mono text-[9px] text-[#2C241E] uppercase">
                <span>PLATE 03B · WEAVE RELIEF</span>
                <span className="text-[#993333] font-bold">ORGANIC SURFACE</span>
              </div>
            </div>
          </article>

          {/* Part 3: Suspension in Gravity */}
          <article className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333]">
              <img
                src="/assets/materials/red-draped-fabric.jpg"
                alt="Sculptural draped textile responding to gravity"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="pt-2 px-1 flex justify-between font-mono text-[9px] text-[#2C241E] uppercase">
                <span>PLATE 03C · LIVING MATERIAL</span>
                <span className="text-[#993333] font-bold">NATURAL DRAPE</span>
              </div>
            </div>
            <div className="space-y-3 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-6 text-[#2C241E]">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2C241E]">
                Fabric in Space
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#2C241E] leading-relaxed">
                Before cutting begins, cloth must settle. Suspended in air, handwoven fibers respond to ambient air and gravity—revealing their natural drape and sculptural poise long before the shears meet the weave.
              </p>
            </div>
          </article>
        </div>
      </section>
    );
  }

  // =========================================================================
  // RENDER: CINEMATIC PINNED SCENE (Standard Experience)
  // =========================================================================
  return (
    <section
      ref={containerRef}
      id="act-03"
      aria-label="Act 03: The Textile cinematic narrative scene"
      className="relative w-full max-w-full box-border h-[340vh] cinematic-scroll-container bg-[#CAB29A] text-[#2C241E] overflow-visible"
    >
      {/* Pinned Viewport Frame */}
      <div
        ref={viewportRef}
        className="w-full h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col justify-between px-4 pb-4 pt-[72px] sm:px-8 sm:pb-6 sm:pt-[96px] lg:px-12 lg:pb-8 lg:pt-[96px] relative cinematic-pinned-viewport select-none box-border"
      >
        {/* Layer 0: Underlying Woven Base + Rotunda Image + Viewport-Synced Pavilion Video */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#CAB29A]"
          aria-hidden="true"
        >
          <img
            src="/assets/materials/jamdani-weave-macro.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-[0.18]"
          />
          <img
            src="/assets/architecture/rotunda-pavilion.jpg"
            alt=""
            className={`relative w-full h-full object-cover filter brightness-[0.88] contrast-[1.05] transition-opacity duration-500 ${
              isSectionActive && (bgCinematic.isPlayableReady || bgCinematic.isReady) ? 'opacity-0' : 'opacity-40'
            }`}
          />
          {bgVideoAvailable && (
            <video
              ref={bgCinematic.videoRef}
              src="/assets/videos/textile-pavilion-ambience.mp4"
              poster="/assets/architecture/rotunda-pavilion.jpg"
              {...bgCinematic.videoProps}
              className={`absolute inset-0 w-full h-full object-cover filter brightness-[0.9] contrast-[1.05] transition-opacity duration-500 ease-out ${
                isSectionActive && (bgCinematic.isPlayableReady || bgCinematic.isReady)
                  ? 'opacity-100'
                  : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Tailoring Chalk Overlay Lines (Emerges in Phase 4) */}
        <div
          ref={chalkGridRef}
          className="absolute inset-0 pointer-events-none z-0 opacity-0 transition-opacity"
          aria-hidden="true"
        >
          <div className="w-full h-full border-t border-b border-dashed border-[#E8A365]/35 max-w-5xl mx-auto my-12" />
        </div>

        {/* Layer 1: Top Bar Metadata (Warm Editorial Translucent Linen Glass) */}
        <header className="relative z-10 flex items-center justify-between bg-[#E3DDD5]/[0.82] backdrop-blur-[12px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] shadow-[0_1px_8px_rgba(44,36,30,0.06)] px-3.5 py-2 font-mono text-[8px] sm:text-[10px] text-[#2C241E] uppercase tracking-widest w-full box-border">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="w-1.5 h-1.5 bg-[#993333] inline-block" />
            <span className="text-[#993333] font-bold">ACT 03 · THE TEXTILE</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden sm:inline text-[#2C241E]/80">PAVILION ROTUNDA</span>
            <span className="text-[#2C241E] font-semibold">INTERLACED GEOMETRY</span>
          </div>
        </header>

        {/* Layer 2: Main Dynamic Content Arena */}
        <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-center my-auto w-full max-w-6xl mx-auto box-border overflow-visible">
          {/* Column A: Editorial Narrative & Observations (Card A — Editorial Paper + Clay Accent) */}
          <div className="lg:col-span-5 grid grid-cols-1 grid-rows-1 items-center relative w-full box-border min-h-[160px] sm:min-h-[200px] lg:min-h-[240px]">
            {/* Phase 1 Copy: The Pavilion */}
            <div
              ref={phase1GroupRef}
              data-textile-phase="1"
              className="col-start-1 row-start-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 sm:p-6 space-y-2 sm:space-y-3 cinematic-animated-element w-full"
            >
              <span className="font-mono text-[8px] sm:text-[10px] uppercase tracking-[0.2em] text-[#993333] font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                <span>SANCTUARY OF WOVEN SPACE</span>
              </span>
              <h2 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E] leading-[1.1]">
                The Architecture of Weave
              </h2>
              <p className="font-sans text-[11px] sm:text-xs lg:text-sm text-[#2C241E] leading-relaxed">
                Between warp and weft, space is negotiated. Individual threads surrender their independence to form a continuous structural membrane.
              </p>
            </div>

            {/* Phase 2 Copy: The Interlaced Weave (Centerpiece) */}
            <div
              ref={phase2GroupRef}
              data-textile-phase="2"
              className="col-start-1 row-start-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 sm:p-6 space-y-2.5 sm:space-y-3 invisible opacity-0 cinematic-animated-element w-full"
            >
              <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#993333] flex items-center gap-1.5 font-bold">
                <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                <span>PHASE 02 · INTERLACED STRUCTURE</span>
              </span>
              <h3 className="font-serif text-base sm:text-xl lg:text-2xl font-bold text-[#2C241E]">
                Rhythm Held in Tension
              </h3>
              <p className="font-sans text-[10px] sm:text-xs lg:text-[13px] text-[#2C241E] leading-relaxed">
                Crossed at right angles, longitudinal warp meets transverse weft. The surface retains natural handloom irregularities—subtle slub nodules, breathing pores, and textural relief that diffuse light across the plane.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[7px] sm:text-[8px] lg:text-[9px] uppercase tracking-wider">
                <div className="bg-[#E3DDD5] border-l-2 border-l-[#993333] p-2">
                  <span className="text-[#993333] block font-bold">AXIS</span>
                  <span className="text-[#2C241E] font-bold">WARP × WEFT</span>
                </div>
                <div className="bg-[#E3DDD5] border-l-2 border-l-[#993333] p-2">
                  <span className="text-[#993333] block font-bold">SURFACE</span>
                  <span className="text-[#2C241E] font-bold">ORGANIC RELIEF</span>
                </div>
              </div>
            </div>

            {/* Phase 3 Copy: Suspension & Gravity */}
            <div
              ref={phase3GroupRef}
              data-textile-phase="3"
              className="col-start-1 row-start-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 sm:p-6 space-y-2 invisible opacity-0 cinematic-animated-element w-full"
            >
              <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#993333] flex items-center gap-1.5 font-bold">
                <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                <span>PHASE 03 · LIVING MATERIAL</span>
              </span>
              <h3 className="font-serif text-base sm:text-lg lg:text-xl font-bold text-[#2C241E]">
                Fabric in Space
              </h3>
              <p className="font-sans text-[10px] sm:text-xs text-[#2C241E] leading-relaxed">
                Before cutting begins, cloth must settle. Suspended in air, handwoven fibers respond to ambient gravity—discovering natural drape and sculptural poise.
              </p>
            </div>
          </div>

          {/* Column B: Primary Cinematic Visual Stage (Right Column on Desktop) */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[220px] sm:min-h-[300px] lg:min-h-[420px] w-full box-border">
            {/* Visual Plate 1: The Artisan Pit Loom (Phase 1) */}
            <div
              ref={loomPlateRef}
              data-textile-plate="loom"
              className="absolute inset-x-0 mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[420px] aspect-[4/3] max-h-[32vh] sm:max-h-[38vh] lg:max-h-none p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] rounded-none overflow-hidden flex flex-col cinematic-animated-element box-border"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/materials/jamdani-weaver-loom.jpg"
                  alt="Artisan weaver adjusting warp tension on traditional handloom"
                  className="w-full h-full object-cover filter brightness-[0.92] contrast-[1.08]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-[#993333]">
                    PLATE 03A · PIT LOOM
                  </span>
                </div>
              </div>
              <div className="pt-1.5 px-0.5 flex items-center justify-between shrink-0 font-mono text-[8px] sm:text-[9px] text-[#2C241E] uppercase tracking-widest">
                <span>WARP MOUNTED</span>
                <span className="text-[#993333] font-bold">MECHANICAL TENSION</span>
              </div>
            </div>

            {/* Visual Plate 2: The Interlaced Weave Macro (Phase 2 - Centerpiece) */}
            <div
              ref={macroPlateRef}
              data-textile-plate="macro"
              className="absolute inset-x-0 mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px] aspect-[16/10] max-h-[32vh] sm:max-h-[38vh] lg:max-h-none p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] rounded-none overflow-hidden flex flex-col invisible opacity-0 cinematic-animated-element box-border"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/materials/jamdani-weave-macro.jpg"
                  alt="Macro photograph showing interlaced warp and weft yarns"
                  className="w-full h-full object-cover filter brightness-[0.96] contrast-[1.06]"
                />
                {macroVideoAvailable && (
                  <video
                    ref={macroVideoRef}
                    src="/assets/videos/macro-weave-bengal-cotton.mp4"
                    poster="/assets/materials/jamdani-weave-macro.jpg"
                    aria-label="Macroscopic weave structure showing interlaced warp and weft yarns in handloom cotton"
                    {...macroCinematic.videoProps}
                    className={`absolute inset-0 w-full h-full object-cover filter brightness-[0.96] contrast-[1.06] transition-opacity duration-500 ease-out ${
                      macroCinematic.isPlayableReady || macroCinematic.isReady
                        ? 'opacity-100'
                        : 'opacity-0'
                    }`}
                  />
                )}
                <div className="absolute top-1.5 left-1.5 pointer-events-none flex gap-1 z-10">
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-[#993333]">
                    PLATE 03B · WEAVE RELIEF
                  </span>
                </div>
              </div>
              <div className="pt-1.5 px-0.5 flex items-center justify-between shrink-0 font-mono text-[8px] sm:text-[9px] text-[#2C241E] uppercase tracking-widest">
                <span>INTERLACED THREADS</span>
                <span className="text-[#993333] font-bold">HANDLOOM STRUCTURE</span>
              </div>
            </div>

            {/* Visual Plate 3: Sculptural Draped Fabric in Gravity (Phase 3) */}
            <div
              ref={drapePlateRef}
              data-textile-plate="drape"
              className="absolute inset-x-0 mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[420px] aspect-[4/3] max-h-[32vh] sm:max-h-[38vh] lg:max-h-none p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] rounded-none overflow-hidden flex flex-col invisible opacity-0 cinematic-animated-element box-border"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/materials/red-draped-fabric.jpg"
                  alt="Sculptural draped crimson textile settling under ambient gravity"
                  className="w-full h-full object-cover filter brightness-[0.94] contrast-[1.08]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-[#993333]">
                    PLATE 03C · DRAPE
                  </span>
                </div>
              </div>
              <div className="pt-1.5 px-0.5 flex items-center justify-between shrink-0 font-mono text-[8px] sm:text-[9px] text-[#2C241E] uppercase tracking-widest">
                <span>GRAVITATIONAL FORM</span>
                <span className="text-[#993333] font-bold">FLUID SUSPENSION</span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Boundary Edge Transition Scrim -> Act 04 */}
        <div
          ref={transitionCurtainRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-[#CAB29A] border-t-2 border-[#E8A365] pointer-events-none cinematic-section-slice opacity-0"
        />
      </div>
    </section>
  );
};
