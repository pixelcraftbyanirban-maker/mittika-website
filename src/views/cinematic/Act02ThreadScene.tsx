import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicVideo } from './hooks/useCinematicVideo';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Act02ThreadSceneProps {
  onProgress?: (progress: number) => void;
  manualReducedMotion?: boolean;
}

export const Act02ThreadScene: React.FC<Act02ThreadSceneProps> = ({
  onProgress,
  manualReducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const bgArchRef = useRef<HTMLImageElement | null>(null);
  const monologueCardRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const supportingGroupRef = useRef<HTMLDivElement | null>(null);
  const craftDetailRef = useRef<HTMLDivElement | null>(null);
  const primaryPlateRef = useRef<HTMLDivElement | null>(null);
  const secondaryPlateRef = useRef<HTMLDivElement | null>(null);
  const threadTensionLinesRef = useRef<SVGSVGElement | null>(null);
  const transitionCurtainRef = useRef<HTMLDivElement | null>(null);

  const [isSectionActive, setIsSectionActive] = useState<boolean>(false);
  const [threadVideoAvailable, setThreadVideoAvailable] = useState<boolean>(true);
  const [osPrefersReducedMotion, setOsPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const isReducedMotion = Boolean(manualReducedMotion || osPrefersReducedMotion);

  // Viewport-synchronized Thread video lifecycle (macro-weave-matka-silk.mp4)
  const threadVideo = useCinematicVideo({
    enabled: isSectionActive && !isReducedMotion && threadVideoAvailable,
    autoPlayWhenVisible: true,
    autoObserve: true,
    loop: true,
    preload: isSectionActive ? 'auto' : 'metadata',
    visibilityThreshold: 0.08,
    rootMargin: '120px 0px',
    manualReducedMotion,
    onError: () => setThreadVideoAvailable(false),
  });

  // Keep the close-up textile movement deliberately slow while it is visible.
  useEffect(() => {
    const video = threadVideo.videoRef.current;
    if (video) video.playbackRate = 0.55;
  }, [threadVideo.isPlayableReady]);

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

  // Track section viewport presence so video activates strictly on entering Act 02
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsSectionActive(entry.isIntersecting);
        });
      },
      { threshold: 0.01, rootMargin: '140px 0px' }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger Choreography for Act 02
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
      // Deterministic starting state for zero overlap and repeatable scrub reversals
      gsap.set(secondaryPlateRef.current, { autoAlpha: 0, y: 20, scale: 0.96 });
      gsap.set(craftDetailRef.current, { autoAlpha: 0, y: 18 });
      gsap.set(transitionCurtainRef.current, { y: 0, yPercent: 100, autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.65,
          pin: viewportRef.current,
          anticipatePin: 1,
          onToggle: (self) => {
            if (self.isActive) {
              setIsSectionActive(true);
            }
          },
          onUpdate: (self) => {
            if (onProgress) {
              onProgress(Math.round(self.progress * 100));
            }
          },
        },
      });

      // -----------------------------------------------------------------
      // PHASE 1: Intimate Material Threshold (0.00 -> 0.30)
      // -----------------------------------------------------------------
      tl.to(
        headlineRef.current,
        {
          letterSpacing: '0.08em',
          duration: 0.9,
          ease: 'power1.out',
        },
        0
      );

      tl.fromTo(
        supportingGroupRef.current,
        {
          autoAlpha: 0.85,
          y: 12,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        0.1
      );

      tl.fromTo(
        primaryPlateRef.current,
        {
          y: 12,
          scale: 0.98,
        },
        {
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power1.out',
        },
        0
      );

      tl.to(
        bgArchRef.current,
        {
          opacity: 0.28,
          scale: 1.03,
          duration: 1.8,
          ease: 'none',
        },
        0
      );

      // -----------------------------------------------------------------
      // PHASE 2: Thread Tension & Secondary Loom Plate (0.30 -> 0.68)
      // Non-overlapping vertical stagger alongside primary plate.
      // -----------------------------------------------------------------
      tl.fromTo(
        threadTensionLinesRef.current,
        {
          opacity: 0,
          scaleY: 0.88,
        },
        {
          opacity: 0.42,
          scaleY: 1,
          duration: 0.9,
          ease: 'power1.out',
        },
        0.55
      );

      tl.fromTo(
        secondaryPlateRef.current,
        {
          autoAlpha: 0,
          y: 14,
          scale: 0.96,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          ease: 'power2.out',
        },
        0.85
      );

      tl.fromTo(
        craftDetailRef.current,
        {
          autoAlpha: 0,
          y: 13,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: 'power2.out',
        },
        1.0
      );

      // Dwell plateau so both cards finish moving before exit
      tl.to({}, { duration: 0.45 }, 1.7);

      // -----------------------------------------------------------------
      // PHASE 3: Clean Synchronized Exit & Slice Wipe -> Act 03 (0.68 -> 1.00)
      // All cards and copy exit completely to opacity 0 before Act 03 takes over.
      // -----------------------------------------------------------------
      tl.to(
        [monologueCardRef.current, headlineRef.current, supportingGroupRef.current, eyebrowRef.current, dividerRef.current, craftDetailRef.current],
        {
          autoAlpha: 0,
          y: -26,
          duration: 0.85,
          ease: 'power2.in',
        },
        2.15
      );

      tl.to(
        [primaryPlateRef.current, secondaryPlateRef.current],
        {
          autoAlpha: 0,
          scale: 0.95,
          y: -30,
          duration: 0.85,
          ease: 'power2.in',
        },
        2.15
      );

      tl.to(
        threadTensionLinesRef.current,
        {
          opacity: 0,
          duration: 0.65,
        },
        2.15
      );

      // Clean handoff into Bridge 02 -> 03 without half-screen dark veil
      tl.set(
        transitionCurtainRef.current,
        {
          y: 0,
          yPercent: 100,
          autoAlpha: 0,
        },
        2.7
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [isReducedMotion, onProgress]);

  return (
    <section
      ref={containerRef}
      id="act-02"
      aria-label="Act 02: The Thread cinematic narrative scene"
      className={`relative w-full max-w-full box-border ${
        isReducedMotion ? 'min-h-[100dvh] py-10' : 'h-[340vh]'
      } cinematic-scroll-container bg-[#CAB29A] text-[#2C241E]`}
    >
      {/* Pinned Viewport Frame */}
      <div
        ref={viewportRef}
        className="w-full max-w-full h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col justify-between px-4 pb-4 pt-[72px] sm:px-8 sm:pb-6 sm:pt-[96px] lg:px-12 lg:pb-8 lg:pt-[96px] relative cinematic-pinned-viewport select-none box-border"
      >
        {/* Layer 0: Woven Thread Poster/Fallback + Viewport-Synchronized Thread Video */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden z-0 max-w-full bg-[#CAB29A]"
          aria-hidden="true"
        >
          <img
            ref={bgArchRef}
            src="/assets/materials/jamdani-weave-macro.jpg"
            alt=""
            className={`w-full h-full object-cover filter brightness-[0.88] contrast-[1.06] transition-opacity duration-500 ${
              threadVideo.isPlayableReady || threadVideo.isReady ? 'opacity-0' : 'opacity-45'
            }`}
          />
          {!isReducedMotion && threadVideoAvailable && (
            <video
              ref={threadVideo.videoRef}
              src="/assets/videos/macro-weave-matka-silk.mp4"
              poster="/assets/materials/jamdani-weave-macro.jpg"
              {...threadVideo.videoProps}
              className={`absolute inset-0 w-full h-full object-cover filter brightness-[0.9] contrast-[1.06] transition-opacity duration-700 ease-out ${
                threadVideo.isPlayableReady || threadVideo.isReady
                  ? 'opacity-100'
                  : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Layer 0.5: Hairline Thread Tension Guides (Restrained, box-bound vector layer) */}
        <svg
          ref={threadTensionLinesRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-0 transition-opacity overflow-hidden"
        >
          <line
            x1="15%"
            y1="0"
            x2="15%"
            y2="100%"
            stroke="#C4975A"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
          <line
            x1="50%"
            y1="0"
            x2="50%"
            y2="100%"
            stroke="#F7F5F0"
            strokeWidth="0.5"
            strokeOpacity="0.2"
          />
          <line
            x1="85%"
            y1="0"
            x2="85%"
            y2="100%"
            stroke="#C4975A"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
        </svg>

        {/* Layer 1: Frame Header Meta (Warm Editorial Translucent Linen Glass) */}
        <header className="relative z-10 flex items-center justify-between font-mono text-[9px] sm:text-[11px] uppercase tracking-widest text-[#2C241E] border border-[#2C241E]/15 border-t-2 border-t-[#993333] bg-[#E3DDD5]/[0.82] backdrop-blur-[12px] shadow-[0_1px_8px_rgba(44,36,30,0.06)] px-3.5 py-2 w-full box-border">
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-none bg-[#993333] inline-block" />
            <span className="font-bold text-[#993333]">ACT 02</span>
            <span className="text-[#2C241E]/40">/</span>
            <span className="text-[#2C241E]">THE THREAD</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[#2C241E]/80 shrink-0">
            <span>RAW FIBER & WEAVE PREPARATION</span>
            <span className="text-[#2C241E]/30">|</span>
            <span>MATERIAL INTEGRITY</span>
          </div>
        </header>

        {/* Layer 2: Main Composition Stage */}
        <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-center my-auto py-2 sm:py-4 max-w-[1360px] mx-auto w-full box-border">
          {/* Left Column: Card A Editorial Monologue + Card B Material Information Panel */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-3 sm:space-y-4 w-full box-border">
            <div
              ref={monologueCardRef}
              className="bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 sm:p-7 space-y-3 sm:space-y-4 max-w-xl cinematic-animated-element text-[#2C241E]"
            >
              <div
                ref={eyebrowRef}
                className="space-y-1.5 cinematic-animated-element"
              >
                <p className="inline-block bg-[#993333] text-[#FAFAFA] px-2.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em]">
                  RAW FIBER · ORGANIC TENSION
                </p>
                <p className="font-mono text-[8px] sm:text-[10px] uppercase tracking-widest text-[#2C241E]/75">
                  THE GENESIS OF MATERIAL · CHAPTER 02
                </p>
              </div>

              {/* Master Headline */}
              <h2
                ref={headlineRef}
                className="font-serif font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl text-[#2C241E] leading-[1.08] tracking-tight cinematic-animated-element"
              >
                THE THREAD.
              </h2>

              <div ref={dividerRef} className="w-10 sm:w-12 h-0.5 bg-[#E8A365] cinematic-animated-element" />

              {/* Supporting Copy */}
              <div ref={supportingGroupRef} className="space-y-2.5 cinematic-animated-element">
                <p className="font-sans text-xs sm:text-sm lg:text-base text-[#2C241E] leading-relaxed font-normal">
                  Every form begins somewhere. Before the silhouette, before the weave, before the garment — there is the thread.
                </p>
                <p className="font-sans text-[11px] sm:text-xs text-[#2C241E]/85 leading-relaxed">
                  Tactile, textured, and deliberate. Spun with organic irregularities, each yarn carries an honest density, setting the architectural foundation long before it meets the rhythm of the loom.
                </p>
              </div>
            </div>

            {/* Card B: Information Panel (#E3DDD5 Linen) */}
            <div
              ref={craftDetailRef}
              className="hidden lg:block bg-[#E3DDD5] border-l-2 border-l-[#993333] p-4 max-w-xl rounded-none cinematic-animated-element text-[#2C241E]"
            >
              <span className="font-mono text-[9px] sm:text-[10px] text-[#993333] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                <span>MATERIAL PURITY · TENSION & TEXTURE</span>
              </span>
              <p className="font-sans text-[11px] sm:text-xs text-[#2C241E] leading-relaxed">
                Skeins are carefully prepared, preserving natural slubs and surface variation. The interaction of warp and weft establishes the tactile character that defines every Mittka silhouette.
              </p>
            </div>
          </div>

          {/* Right Column: Visual Plates */}
          <div className="lg:col-span-6 flex items-center justify-center gap-3 sm:gap-5 w-full box-border">
            {/* Primary Plate: Traditional Yarn Preparation */}
            <div
              ref={primaryPlateRef}
              className="relative w-full max-w-[210px] sm:max-w-[260px] lg:max-w-[310px] aspect-[3/4] max-h-[32vh] sm:max-h-[42vh] lg:max-h-none border border-[#E3DDD5] p-1.5 sm:p-2.5 bg-[#FAFAFA] rounded-none overflow-hidden flex flex-col cinematic-animated-element box-border text-[#2C241E]"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/materials/traditional-yarn-dyeing.jpg"
                  alt="Traditional yarn preparation in rustic workspace with suspended thread skeins"
                  className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.05]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-l-[#993333]">
                    PLATE 02 · RAW SKEINS
                  </span>
                </div>
              </div>

              {/* Lower plate caption */}
              <div className="pt-1.5 px-0.5 flex items-center justify-between shrink-0 font-mono text-[8px] sm:text-[9px] text-[#2C241E]/80 uppercase tracking-widest">
                <span>MATERIAL STUDY</span>
                <span>YARN PREPARATION</span>
              </div>
            </div>

            {/* Secondary Accent Plate: Loom Preparation */}
            <div
              ref={secondaryPlateRef}
              className="hidden sm:flex flex-col relative w-full max-w-[160px] sm:max-w-[190px] lg:max-w-[230px] aspect-[3/4] max-h-[26vh] sm:max-h-[34vh] lg:max-h-none border border-[#E3DDD5] p-2 bg-[#FAFAFA] rounded-none overflow-hidden cinematic-animated-element mt-6 lg:mt-10 box-border text-[#2C241E]"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  src="/assets/materials/jamdani-weaver-loom.jpg"
                  alt="Artisan weaver adjusting warp tension on traditional loom"
                  className="w-full h-full object-cover filter brightness-[0.92] contrast-[1.08]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-l-[#E8A365]">
                    PLATE 02B · WARP
                  </span>
                </div>
              </div>

              <div className="pt-1.5 px-0.5 flex items-center justify-between shrink-0 font-mono text-[8px] sm:text-[9px] text-[#2C241E]/80 uppercase tracking-widest">
                <span>PIT LOOM</span>
                <span>STRUCTURAL TENSION</span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Boundary Edge Transition Scrim -> Bridge 02 -> 03 */}
        <div
          ref={transitionCurtainRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-[#CAB29A] border-t-2 border-[#E8A365] pointer-events-none cinematic-section-slice opacity-0"
        />
      </div>
    </section>
  );
};
