import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger once on module evaluation
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Act04GarmentSceneProps {
  onProgress?: (progress: number) => void;
  manualReducedMotion?: boolean;
}

export const Act04GarmentScene: React.FC<Act04GarmentSceneProps> = ({
  onProgress,
  manualReducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  // Video Refs
  const approachVideoRef = useRef<HTMLVideoElement | null>(null);
  const corridorVideoRef = useRef<HTMLVideoElement | null>(null);

  // Telemetry ref
  const progressTextRef = useRef<HTMLSpanElement | null>(null);

  // Phase 1 Elements (The Silhouette Emerges on Plinth)
  const phase1GroupRef = useRef<HTMLDivElement | null>(null);
  const phase1VideoContainerRef = useRef<HTMLDivElement | null>(null);

  // Phase 2 Elements (Form Lives in the Details - 5-Step Editorial Progression)
  const phase2GroupRef = useRef<HTMLDivElement | null>(null);
  const silhouettePlateRef = useRef<HTMLDivElement | null>(null);
  const macroDetailPlateRef = useRef<HTMLDivElement | null>(null);

  // Phase 3 Elements (Cloth Meets the Human Form - Inhabited Presence)
  const phase3GroupRef = useRef<HTMLDivElement | null>(null);
  const modelPortraitPlateRef = useRef<HTMLDivElement | null>(null);
  const dressPlateRef = useRef<HTMLDivElement | null>(null);

  // Exit / Entry transition veil refs
  const phase4GroupRef = useRef<HTMLDivElement | null>(null);
  const corridorVideoContainerRef = useRef<HTMLDivElement | null>(null);
  const entryVeilRef = useRef<HTMLDivElement | null>(null);
  const transitionCurtainRef = useRef<HTMLDivElement | null>(null);

  // Accessibility State
  const [osPrefersReducedMotion, setOsPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Video error & readiness states
  const [approachVideoAvailable, setApproachVideoAvailable] = useState<boolean>(true);
  const [corridorVideoAvailable, setCorridorVideoAvailable] = useState<boolean>(true);
  const [approachVideoReady, setApproachVideoReady] = useState<boolean>(false);
  const [corridorVideoReady, setCorridorVideoReady] = useState<boolean>(false);

  const isReducedMotion = Boolean(manualReducedMotion || osPrefersReducedMotion);

  // Listen for OS-level reduced motion changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setOsPrefersReducedMotion(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, []);

  // Viewport Intersection Management: ensure scrubbed videos remain paused off-screen
  useEffect(() => {
    if (isReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (!entry.isIntersecting) {
            video.pause();
          }
        });
      },
      { threshold: 0.05 }
    );

    const v1 = approachVideoRef.current;
    const v2 = corridorVideoRef.current;
    if (v1) {
      v1.pause();
      observer.observe(v1);
    }
    if (v2) {
      v2.pause();
      observer.observe(v2);
    }

    return () => observer.disconnect();
  }, [isReducedMotion]);

  // GSAP ScrollTrigger Choreography: Four Continuous Phases with Dynamic Height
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
      gsap.set(entryVeilRef.current, { autoAlpha: 0.24 });
      gsap.set(transitionCurtainRef.current, { y: 0, yPercent: 100, autoAlpha: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.75, // ~30% slower physical dampening for readable garment phases
          pin: viewportRef.current,
          anticipatePin: 1,
          onUpdate: (self) => {
            const pct = Math.round(self.progress * 100);
            if (onProgress) {
              onProgress(pct);
            }
            if (progressTextRef.current) {
              progressTextRef.current.textContent = `${pct}%`;
            }

            // Controlled scrubbed video seeking on desktop (>= 768px)
            if (window.innerWidth >= 768) {
              const p = self.progress;

              // Phase 1 Video: garment approach forward axial scrub (0.00 - 0.22)
              // Only active during Phase 1 window
              const v1 = approachVideoRef.current;
              if (v1 && v1.duration) {
                if (p <= 0.28) {
                  const normP = Math.min(1, Math.max(0, p / 0.22));
                  // Sweet spot: 0.05s to 5.4s avoids unseeked t=0 poster flash and pushes in smoothly
                  const targetTime = Math.max(0.05, normP * Math.min(v1.duration, 5.4));
                  if (!v1.seeking && Math.abs(v1.currentTime - targetTime) > 0.04) {
                    v1.currentTime = targetTime;
                  }
                } else if (v1.currentTime !== 0 && p > 0.40) {
                  // Keep dormant when past Phase 1 to release GPU texture
                  v1.pause();
                }
              }

              // Phase 4 Video: colonnade corridor receding pull-back scrub (0.80 - 1.00)
              // Only active during Phase 4 window
              const v2 = corridorVideoRef.current;
              if (v2 && v2.duration) {
                if (p >= 0.76) {
                  const normP = Math.min(1, Math.max(0, (p - 0.80) / (1.00 - 0.80)));
                  // Sweet spot: 0.2s to 5.6s covers the full colonnade pull-back reveal
                  const targetTime = 0.2 + normP * Math.min(v2.duration - 0.2, 5.4);
                  if (!v2.seeking && Math.abs(v2.currentTime - targetTime) > 0.04) {
                    v2.currentTime = targetTime;
                  }
                } else if (v2.currentTime !== 0 && p < 0.70) {
                  // Keep dormant before Phase 4 to release GPU texture
                  v2.pause();
                }
              }
            }
          },
        },
      });

      // Subtle atmospheric entry settle (0.00 -> 0.26) preserving immediate architectural visibility
      tl.to(
        entryVeilRef.current,
        { autoAlpha: 0, duration: 0.26, ease: 'power2.out' },
        0.0
      );

      // -----------------------------------------------------------------
      // PHASE 1: The Silhouette Emerges on the Plinth (0.00 -> 0.70)
      // Axial forward approach toward tailored coat on stone plinth
      // -----------------------------------------------------------------
      tl.fromTo(
        phase1GroupRef.current,
        { autoAlpha: 0.94, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.32, ease: 'power1.out' },
        0.04
      );

      // Phase 1 hold plateau
      tl.to({}, { duration: 0.25 }, 0.35);

      // Phase 1 fades out completely before Phase 2 begins (Zero text collision)
      tl.to(
        phase1GroupRef.current,
        { autoAlpha: 0, y: -14, duration: 0.4, ease: 'power1.in' },
        0.52
      );

      // -----------------------------------------------------------------
      // PHASE 2: Form Lives in the Details — 5-Step Editorial Progression (0.75 -> 1.70)
      // Step 1: Full silhouette reveal
      // Step 2: Optical tightening
      // Step 3: Macro craft detail reveal (navy-suit-detail)
      // Step 4: Balanced tension between form and detail
      // Step 5: Clean return to silhouette
      // -----------------------------------------------------------------
      // Step 1: Full silhouette plate enters
      tl.fromTo(
        silhouettePlateRef.current,
        { autoAlpha: 0, scale: 0.97, y: 16 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.45, ease: 'power2.out' },
        0.75
      );

      tl.fromTo(
        phase2GroupRef.current,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        0.78
      );

      // Step 2: Optical tightening (subtle scale up of silhouette)
      tl.to(
        silhouettePlateRef.current,
        { scale: 1.02, duration: 0.5, ease: 'power1.inOut' },
        1.05
      );

      // Step 3: Macro craft detail plate enters as architectural inset
      tl.fromTo(
        macroDetailPlateRef.current,
        { autoAlpha: 0, x: 18, scale: 0.97 },
        { autoAlpha: 1, x: 0, scale: 1, duration: 0.4, ease: 'power2.out' },
        1.15
      );

      // Step 4: Contemplative plateau (form and detail in dialogue)
      tl.to({}, { duration: 0.35 }, 1.35);

      // Step 5: Detail plate cleanly recedes; silhouette normalizes
      tl.to(
        macroDetailPlateRef.current,
        { autoAlpha: 0, x: -11, scale: 0.98, duration: 0.42, ease: 'power1.in' },
        1.55
      );

      tl.to(
        silhouettePlateRef.current,
        { scale: 1.0, duration: 0.4, ease: 'power1.out' },
        1.60
      );

      // Phase 2 fades out completely before Phase 3 begins
      tl.to(
        phase2GroupRef.current,
        { autoAlpha: 0, y: -12, duration: 0.4, ease: 'power1.in' },
        1.62
      );

      tl.to(
        silhouettePlateRef.current,
        { autoAlpha: 0, duration: 0.4, ease: 'power1.in' },
        1.65
      );

      // -----------------------------------------------------------------
      // PHASE 3: Cloth Meets the Human Form — The Emotional Pivot (1.75 -> 2.50)
      // Primary Event: Unoccupied garment resolves into exact same shirt on male model
      // Secondary: Complementary feminine volume (indigo-woven-dress)
      // -----------------------------------------------------------------
      tl.fromTo(
        modelPortraitPlateRef.current,
        { autoAlpha: 0, scale: 0.98 },
        { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' },
        1.75
      );

      tl.fromTo(
        phase3GroupRef.current,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        1.78
      );

      // Introduce the complementary feminine dress silhouette (hands in pockets, everyday ease)
      tl.fromTo(
        dressPlateRef.current,
        { autoAlpha: 0, y: 24, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: 'power2.out' },
        1.98
      );

      // Generous dwell time for the living human form
      tl.to({}, { duration: 0.4 }, 2.15);

      // Phase 3 fades out completely before Phase 4 begins
      tl.to(
        [phase3GroupRef.current, modelPortraitPlateRef.current, dressPlateRef.current],
        { autoAlpha: 0, y: -14, duration: 0.42, ease: 'power1.in' },
        2.45
      );

      // -----------------------------------------------------------------
      // PHASE 4: Beyond the Singular Form — Colonnade Gateway (2.60 -> 3.20)
      // Verified reverse-dolly corridor movement: camera pulls backward down
      // the colonnade hallway, widening the visual field into the grand gallery
      // -----------------------------------------------------------------
      tl.fromTo(
        corridorVideoContainerRef.current,
        { autoAlpha: 0, scale: 1.03 },
        { autoAlpha: 1, scale: 1.0, duration: 0.4, ease: 'power2.out' },
        2.60
      );

      tl.fromTo(
        phase4GroupRef.current,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' },
        2.68
      );

      // Phase 4 copy exits cleanly BEFORE the transition curtain rises (zero ghosting)
      tl.to(
        phase4GroupRef.current,
        { autoAlpha: 0, y: -11, duration: 0.4, ease: 'power1.in' },
        3.02
      );

      // Clean handoff into Act 05 Paper canvas without half-screen dark veil
      tl.set(
        transitionCurtainRef.current,
        { y: 0, yPercent: 100, autoAlpha: 0 },
        3.18
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isReducedMotion, onProgress]);

  // Accessible Reduced-Motion Editorial View
  if (isReducedMotion) {
    return (
      <section
        id="act-04"
        aria-label="Act 04: The Garment (Accessible Editorial Monograph)"
        className="relative w-full max-w-full bg-[#CAB29A] text-[#2C241E] py-12 sm:py-20 px-4 sm:px-8 lg:px-12 box-border border-b border-[#2C241E]/20"
      >
        <div className="max-w-5xl mx-auto space-y-16 sm:space-y-24">
          {/* Act Header */}
          <header className="border-b border-[#2C241E]/20 pb-4 font-mono text-[9px] sm:text-[11px] tracking-widest uppercase text-[#2C241E] flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-[#993333] font-bold">04</span>
              <span className="text-[#2C241E]/50">/</span>
              <span>05</span>
              <span className="text-[#2C241E] font-semibold ml-2">THE GARMENT</span>
            </div>
            <span className="text-[#2C241E]">STRUCTURE INTO PRESENCE</span>
          </header>

          {/* Part 1: The Silhouette Emerges on the Plinth */}
          <article className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-6 text-[#2C241E]">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#1C2A39] font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
                <span className="w-1 h-1 bg-[#E8A365]" />
                <span>PHASE 01 · THE SILHOUETTE</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E]">
                A Shape Takes Form
              </h2>
              <p className="font-serif italic text-sm text-[#993333]">
                Structure, shaped into presence.
              </p>
              <p className="font-sans text-xs sm:text-sm text-[#2C241E] leading-relaxed">
                In the quiet of the gallery, cloth rises from the stone plinth into three dimensions—an architectural outline shaped by light and gravity.
              </p>
            </div>
            <div className="p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333]">
              <img
                src="/assets/architecture/wide-gallery.jpg"
                alt="Minimalist gallery room with natural raking sunlight on limestone plinth"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="pt-2 px-1 flex justify-between font-mono text-[9px] text-[#2C241E] uppercase">
                <span>PLATE 04 · SANCTUARY PLINTH</span>
                <span className="text-[#993333] font-bold">RAKING LIGHT</span>
              </div>
            </div>
          </article>

          {/* Part 2: Form Lives in the Details */}
          <article className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] order-2 md:order-1">
              <img
                src="/assets/garments/mandarin-collar-shirt.jpg"
                alt="Front architectural silhouette of Handloom Indigo Mandarin-Collar Shirt with terracotta contrast piping"
                className="w-full aspect-[3/4] object-contain bg-[#CAB29A] p-2"
              />
              <div className="pt-2 px-1 flex justify-between font-mono text-[9px] text-[#2C241E] uppercase">
                <span>PLATE 04A · SILHOUETTE</span>
                <span className="text-[#993333] font-bold">STRUCTURED CUT</span>
              </div>
            </div>
            <div className="space-y-4 order-1 md:order-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-6 text-[#2C241E]">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#1C2A39] font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
                <span className="w-1 h-1 bg-[#E8A365]" />
                <span>PHASE 02 · THE CUT</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E]">
                Form Lives in the Details
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#2C241E] leading-relaxed">
                Proportion emerges through the collar, the fold, and the clean edge of the lapel. The surface weave catches the raking light, revealing subtle variations in the thread.
              </p>
              <div className="pt-1 flex flex-wrap gap-2 font-mono text-[8px] uppercase">
                <span className="px-2 py-0.5 bg-[#E3DDD5] border-l-2 border-l-[#993333] text-[#2C241E] font-bold">
                  COLLAR: STRUCTURED BAND
                </span>
                <span className="px-2 py-0.5 bg-[#E3DDD5] border-l-2 border-l-[#993333] text-[#2C241E] font-bold">
                  SURFACE: SLUB RELIEF
                </span>
                <span className="px-2 py-0.5 bg-[#E3DDD5] border-l-2 border-l-[#993333] text-[#2C241E] font-bold">
                  FASTENING: BUTTON ANCHORS
                </span>
              </div>
              <div className="border border-[#E3DDD5] border-l-2 border-l-[#993333] p-2 bg-[#E3DDD5] max-w-xs">
                <img
                  src="/assets/garments/navy-suit-detail.jpg"
                  alt="High-resolution macro detail of lapel roll and button fastenings"
                  className="w-full aspect-[4/3] object-cover"
                />
                <span className="block pt-1.5 font-mono text-[8px] text-[#2C241E] font-bold uppercase tracking-wider">
                  PLATE 04B · OBSERVABLE SEAM
                </span>
              </div>
            </div>
          </article>

          {/* Part 3: Cloth Meets the Human Form */}
          <article className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-6 text-[#2C241E]">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#1C2A39] font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
                <span className="w-1 h-1 bg-[#E8A365]" />
                <span>PHASE 03 · THE LIVING BODY</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E]">
                Cloth Meets the Human Form
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#2C241E] leading-relaxed">
                Worn upon the shoulders, the garment ceases to be a static object. It yields to posture, moves with the body, and takes on living presence.
              </p>
              <p className="font-sans text-xs sm:text-sm text-[#2C241E]/85 leading-relaxed">
                The same-garment correspondence establishes human scale, while the complementary A-line dress reveals fluid drape and relaxed everyday ease.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333]">
                <img
                  src="/assets/models/earthy-editorial-portrait.jpg"
                  alt="Male model wearing the exact same handloom indigo mandarin shirt"
                  className="w-full aspect-[2/3] object-contain bg-[#CAB29A]"
                />
                <span className="block pt-1.5 font-mono text-[8px] text-[#993333] font-bold uppercase">
                  PLATE 04C · INHABITED FORM
                </span>
              </div>
              <div className="p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333]">
                <img
                  src="/assets/models/indigo-woven-dress.jpg"
                  alt="Female model wearing sculptural A-line indigo handloom dress"
                  className="w-full aspect-[2/3] object-contain bg-[#CAB29A]"
                />
                <span className="block pt-1.5 font-mono text-[8px] text-[#993333] font-bold uppercase tracking-wider">
                  PLATE 04D · DRESS VOLUME
                </span>
              </div>
            </div>
          </article>

          {/* Part 4: Beyond the Singular Form & Exit */}
          <article className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333]">
              <img
                src="/assets/architecture/wide-gallery.jpg"
                alt="Architectural gallery hall with natural raking daylight"
                className="w-full aspect-[16/9] object-cover"
              />
              <span className="block pt-1.5 font-mono text-[8px] text-[#993333] font-bold uppercase">
                ARCHITECTURAL GALLERY VISTA
              </span>
            </div>
            <div className="space-y-4 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-6 text-[#2C241E]">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#1C2A39] font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
                <span className="w-1 h-1 bg-[#E8A365]" />
                <span>PHASE 04 · THE GATEWAY</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E]">
                Beyond the Singular Form
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#2C241E] leading-relaxed">
                The perspective widens across the gallery hall, leaving the single silhouette behind as the space opens toward the collection.
              </p>
            </div>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="act-04"
      aria-label="Act 04: The Garment"
      className="relative w-full max-w-full overflow-hidden box-border bg-[#CAB29A] text-[#2C241E] cinematic-scroll-container min-h-[390vh] sm:min-h-[415vh]"
    >
      {/* Pinned Frame Viewport */}
      <div
        ref={viewportRef}
        className="w-full max-w-full box-border flex flex-col justify-between cinematic-pinned-viewport h-[100dvh] max-h-[100dvh] overflow-hidden px-4 pb-4 pt-[72px] sm:px-6 sm:pb-6 sm:pt-[96px] md:px-8 lg:px-10 lg:pb-8 lg:pt-[96px]"
      >
        {/* Layer 0: Ambient Background Visual Elements (Videos on Desktop over Stills, Stills on Mobile) */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Phase 1: Forward axial approach toward plinth */}
          <div
            ref={phase1VideoContainerRef}
            className="absolute inset-0 w-full h-full opacity-100 transition-opacity duration-700"
          >
            <img
              src="/assets/architecture/wide-gallery.jpg"
              alt="Minimalist gallery room with natural raking sunlight on limestone plinth"
              className="w-full h-full object-cover filter brightness-[0.88] contrast-[1.06]"
            />
            {approachVideoAvailable && (
              <video
                ref={approachVideoRef}
                src="/assets/videos/garment-approach-perspective.mp4"
                poster="/assets/architecture/wide-gallery.jpg"
                aria-label="Camera approaching tailored garment on architectural stone plinth in raking natural sunlight"
                muted
                playsInline
                preload="metadata"
                onLoadedData={(e) => {
                  setApproachVideoReady(true);
                  if (typeof window !== 'undefined' && window.innerWidth >= 768 && e.currentTarget.currentTime < 0.04) {
                    e.currentTarget.currentTime = 0.05;
                  }
                }}
                onCanPlay={() => setApproachVideoReady(true)}
                onError={() => setApproachVideoAvailable(false)}
                className={`hidden md:block absolute inset-0 w-full h-full object-cover filter brightness-[0.9] contrast-[1.05] transition-opacity duration-500 ${
                  approachVideoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </div>

          {/* Phase 4: Receding architectural gallery corridor spatial reveal */}
          <div
            ref={corridorVideoContainerRef}
            className="absolute inset-0 w-full h-full opacity-0 cinematic-animated-element"
          >
            <img
              src="/assets/architecture/wide-gallery.jpg"
              alt="Architectural gallery hall with natural raking daylight"
              className="w-full h-full object-cover filter brightness-[0.88] contrast-[1.06]"
            />
            {corridorVideoAvailable && (
              <video
                ref={corridorVideoRef}
                src="/assets/videos/gallery-corridor-traversal.mp4"
                poster="/assets/architecture/wide-gallery.jpg"
                aria-label="Camera receding through the architectural gallery toward the collection vista"
                muted
                playsInline
                preload="metadata"
                onLoadedData={() => setCorridorVideoReady(true)}
                onCanPlay={() => setCorridorVideoReady(true)}
                onError={() => setCorridorVideoAvailable(false)}
                className={`hidden md:block absolute inset-0 w-full h-full object-cover filter brightness-[0.9] contrast-[1.05] transition-opacity duration-500 ${
                  corridorVideoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </div>

          {/* Subtle entry edge veil */}
          <div
            ref={entryVeilRef}
            aria-hidden="true"
            className="absolute inset-0 z-10 bg-[#CAB29A] pointer-events-none cinematic-section-slice opacity-0"
          />
        </div>

        {/* Layer 1: Pinned Header HUD (Warm Editorial Translucent Linen Glass) */}
        <header className="relative z-10 flex items-center justify-between bg-[#E3DDD5]/[0.82] backdrop-blur-[12px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] shadow-[0_1px_8px_rgba(44,36,30,0.06)] px-3.5 py-2 font-mono text-[9px] sm:text-[11px] tracking-widest uppercase text-[#2C241E] w-full box-border">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-[#993333] font-bold">04</span>
            <span className="text-[#2C241E]/40">/</span>
            <span>05</span>
            <h2 className="text-[#2C241E] font-semibold ml-1 sm:ml-2 inline">THE GARMENT</h2>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden sm:inline-block text-[#2C241E]/80 tracking-wider">
              STRUCTURE INTO PRESENCE
            </span>
            <div className="flex items-center gap-1.5 font-bold text-[#993333]">
              <span className="w-1.5 h-1.5 bg-[#993333] inline-block" />
              <span ref={progressTextRef}>0%</span>
            </div>
          </div>
        </header>

        {/* Layer 2: Main Narrative Canvas (Card A — Editorial Paper Cards + Plates) */}
        <div className="relative z-10 flex-1 flex flex-col justify-between py-2 sm:py-3 w-full max-w-full box-border">
          {/* Shared CSS Grid for Phase Headers positioned cleanly above garment silhouette center */}
          <div className="w-full max-w-2xl mx-auto grid grid-cols-1 grid-rows-1 items-start text-center px-2 sm:px-4 box-border">
            {/* Phase 1 Text (Card A — Paper + Clay Accent) */}
            <div
              ref={phase1GroupRef}
              data-phase="1"
              className="col-start-1 row-start-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] flex flex-col items-center space-y-1 sm:space-y-2 px-4 py-3 sm:px-6 sm:py-4 opacity-100 cinematic-animated-element"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none bg-[#1C2A39] font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
                <span className="w-1 h-1 bg-[#E8A365]" />
                <span>PHASE 01 · THE SILHOUETTE</span>
              </div>
              <h3 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E]">
                A Shape Takes Form
              </h3>
              <p className="font-serif italic text-xs sm:text-sm text-[#993333] max-w-lg mx-auto">
                Structure, shaped into presence.
              </p>
              <p className="font-sans text-[11px] sm:text-xs text-[#2C241E] max-w-md mx-auto leading-relaxed">
                In the quiet of the gallery, cloth rises from the stone plinth into three dimensions—an architectural outline shaped by light and gravity.
              </p>
            </div>

            {/* Phase 2 Text (Card A — Paper + Clay Accent) */}
            <div
              ref={phase2GroupRef}
              data-phase="2"
              className="col-start-1 row-start-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] flex flex-col items-center space-y-1.5 sm:space-y-2.5 px-4 py-3 sm:px-6 sm:py-4 invisible opacity-0 pointer-events-none cinematic-animated-element"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none bg-[#1C2A39] font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
                <span className="w-1 h-1 bg-[#E8A365]" />
                <span>PHASE 02 · THE CUT</span>
              </div>
              <h3 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E]">
                Form Lives in the Details
              </h3>
              <p className="font-sans text-[11px] sm:text-xs text-[#2C241E] max-w-lg mx-auto leading-relaxed">
                Proportion emerges through the collar, the fold, and the clean edge of the lapel. The surface weave catches the raking light, revealing subtle variations in the thread.
              </p>
              {/* Observable Craft Callouts */}
              <div className="pt-1 flex flex-wrap justify-center gap-1.5 sm:gap-2 font-mono text-[7px] sm:text-[9px] uppercase tracking-widest">
                <span className="px-2 py-0.5 bg-[#E3DDD5] border-l-2 border-l-[#993333] text-[#2C241E] font-bold">
                  COLLAR: STRUCTURED BAND
                </span>
                <span className="px-2 py-0.5 bg-[#E3DDD5] border-l-2 border-l-[#993333] text-[#2C241E] font-bold">
                  SURFACE: SLUB RELIEF
                </span>
                <span className="px-2 py-0.5 bg-[#E3DDD5] border-l-2 border-l-[#993333] text-[#2C241E] font-bold">
                  FASTENING: BUTTON ANCHORS
                </span>
              </div>
            </div>

            {/* Phase 3 Text (Card A — Paper + Clay Accent) */}
            <div
              ref={phase3GroupRef}
              data-phase="3"
              className="col-start-1 row-start-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] flex flex-col items-center space-y-1 sm:space-y-2 px-4 py-3 sm:px-6 sm:py-4 invisible opacity-0 pointer-events-none cinematic-animated-element"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none bg-[#1C2A39] font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
                <span className="w-1 h-1 bg-[#E8A365]" />
                <span>PHASE 03 · THE LIVING BODY</span>
              </div>
              <h3 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E]">
                Cloth Meets the Human Form
              </h3>
              <p className="font-sans text-[11px] sm:text-xs text-[#2C241E] max-w-lg mx-auto leading-relaxed">
                Worn upon the shoulders, the garment ceases to be a static object. It yields to posture, moves with the body, and takes on living presence.
              </p>
            </div>

            {/* Phase 4 Text (Card A — Paper + Clay Accent) */}
            <div
              ref={phase4GroupRef}
              data-phase="4"
              className="col-start-1 row-start-1 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] flex flex-col items-center space-y-1 sm:space-y-2 px-4 py-3 sm:px-6 sm:py-4 invisible opacity-0 pointer-events-none cinematic-animated-element"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none bg-[#1C2A39] font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#FAFAFA] font-bold border-l-2 border-l-[#993333]">
                <span className="w-1 h-1 bg-[#E8A365]" />
                <span>PHASE 04 · THE GATEWAY</span>
              </div>
              <h3 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2C241E]">
                Beyond the Singular Form
              </h3>
              <p className="font-sans text-[11px] sm:text-xs text-[#2C241E] max-w-lg mx-auto leading-relaxed">
                The perspective widens across the gallery hall, leaving the single silhouette behind as the space opens toward the collection.
              </p>
            </div>
          </div>

          {/* Visual Showcase Stage: Stacked Plates for Phase 2 & Phase 3 */}
          <div className="relative w-full max-w-4xl mx-auto flex items-center justify-center min-h-[38vh] sm:min-h-[46vh] md:min-h-[50vh] box-border px-2">
            {/* Visual Plate 04A: Handloom Indigo Shirt Silhouette (Phase 2 Hero) */}
            <div
              ref={silhouettePlateRef}
              data-plate="silhouette"
              className="absolute inset-x-0 mx-auto w-full max-w-[260px] sm:max-w-[320px] md:max-w-[360px] aspect-[3/4] max-h-[38vh] sm:max-h-[46vh] p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] rounded-none overflow-hidden flex flex-col invisible opacity-0 cinematic-animated-element box-border z-10"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/garments/mandarin-collar-shirt.jpg"
                  alt="Front architectural silhouette of Handloom Indigo Mandarin-Collar Shirt with terracotta contrast piping"
                  className="w-full h-full object-contain filter brightness-[0.98] contrast-[1.04]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[7px] sm:text-[8px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-[#993333]">
                    PLATE 04A · SILHOUETTE
                  </span>
                </div>
              </div>
              <div className="pt-1.5 px-0.5 flex items-center justify-between shrink-0 font-mono text-[7px] sm:text-[9px] text-[#2C241E] uppercase tracking-widest">
                <span>HANDLOOM INDIGO SHIRT</span>
                <span className="text-[#993333] font-bold">STRUCTURED CUT</span>
              </div>
            </div>

            {/* Visual Plate 04B: Macro Craft Inset (Phase 2 Detail Reveal) */}
            <div
              ref={macroDetailPlateRef}
              data-plate="detail"
              className="absolute right-2 sm:right-4 md:right-6 lg:right-6 bottom-1 sm:bottom-2 w-full max-w-[180px] sm:max-w-[225px] md:max-w-[250px] aspect-[4/3] p-1.5 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] rounded-none overflow-hidden flex flex-col invisible opacity-0 cinematic-animated-element box-border z-20"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/garments/navy-suit-detail.jpg"
                  alt="High-resolution macro detail of lapel roll, contrast piping, and button fastenings"
                  className="w-full h-full object-cover filter brightness-[0.96] contrast-[1.06]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[7px] sm:text-[8px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-[#993333]">
                    PLATE 04B · CRAFT DETAIL
                  </span>
                </div>
              </div>
              <div className="pt-1 px-0.5 flex items-center justify-between shrink-0 font-mono text-[7px] sm:text-[8px] text-[#2C241E] uppercase tracking-widest">
                <span>OBSERVABLE SEAM</span>
                <span className="text-[#993333] font-bold">SLUB WEAVE RELIEF</span>
              </div>
            </div>

            {/* Visual Plate 04C: Inhabited Male Model Portrait (Phase 3 Core Event) */}
            <div
              ref={modelPortraitPlateRef}
              data-plate="model-male"
              className="absolute inset-x-0 mx-auto w-full max-w-[260px] sm:max-w-[320px] md:max-w-[360px] aspect-[2/3] max-h-[40vh] sm:max-h-[48vh] p-2 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] rounded-none overflow-hidden flex flex-col invisible opacity-0 cinematic-animated-element box-border z-10"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/models/earthy-editorial-portrait.jpg"
                  alt="Male model in natural light wearing the exact same handloom indigo mandarin shirt with terracotta collar and cuff trim"
                  className="w-full h-full object-contain filter brightness-[0.98] contrast-[1.04]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[7px] sm:text-[8px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-[#993333]">
                    PLATE 04C · INHABITED FORM
                  </span>
                </div>
              </div>
              <div className="pt-1.5 px-0.5 flex items-center justify-between shrink-0 font-mono text-[7px] sm:text-[9px] text-[#2C241E] uppercase tracking-widest">
                <span>SAME-GARMENT CORRESPONDENCE</span>
                <span className="text-[#993333] font-bold">POSTURE & DRAPE</span>
              </div>
            </div>

            {/* Visual Plate 04D: Complementary Feminine Dress Silhouette (Phase 3 Secondary Plate) */}
            <div
              ref={dressPlateRef}
              data-plate="model-female"
              className="absolute left-2 sm:left-4 md:left-6 lg:left-6 bottom-1 sm:bottom-2 w-full max-w-[170px] sm:max-w-[210px] md:max-w-[235px] aspect-[2/3] max-h-[34vh] sm:max-h-[42vh] p-1.5 bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] rounded-none overflow-hidden flex flex-col invisible opacity-0 cinematic-animated-element box-border z-20"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/models/indigo-woven-dress.jpg"
                  alt="Female model wearing sculptural A-line indigo handloom midi dress with hands resting in deep pockets"
                  className="w-full h-full object-contain filter brightness-[0.98] contrast-[1.04]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[7px] sm:text-[8px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-[#993333]">
                    PLATE 04D · DRESS VOLUME
                  </span>
                </div>
              </div>
              <div className="pt-1 px-0.5 flex items-center justify-between shrink-0 font-mono text-[7px] sm:text-[8px] text-[#2C241E] uppercase tracking-widest">
                <span>A-LINE SILHOUETTE</span>
                <span className="text-[#993333] font-bold">EVERYDAY EASE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Boundary Edge Transition Scrim -> Act 05 Collection */}
        <div
          ref={transitionCurtainRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-[#CAB29A] border-t-2 border-[#E8A365] pointer-events-none cinematic-section-slice opacity-0"
        />
      </div>
    </section>
  );
};
