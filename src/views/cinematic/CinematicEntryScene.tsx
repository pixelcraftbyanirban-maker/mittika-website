import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger once on module evaluation
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface CinematicEntrySceneProps {
  onProgress?: (progress: number) => void;
  manualReducedMotion?: boolean;
}

export const CinematicEntryScene: React.FC<CinematicEntrySceneProps> = ({
  onProgress,
  manualReducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const bgArchRef = useRef<HTMLImageElement | null>(null);
  const heroPlateRef = useRef<HTMLDivElement | null>(null);
  const heroImageRef = useRef<HTMLImageElement | null>(null);
  const editorialCardRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const supportingTextRef = useRef<HTMLParagraphElement | null>(null);
  const curatorialMetaRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const craftDetailRef = useRef<HTMLDivElement | null>(null);
  const transitionCurtainRef = useRef<HTMLDivElement | null>(null);

  const [osPrefersReducedMotion, setOsPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Effective reduced motion state (either OS setting or developer override)
  const isReducedMotion = Boolean(manualReducedMotion || osPrefersReducedMotion);

  // Listen to OS-level accessibility preference changes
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

  // GSAP ScrollTrigger Choreography
  useEffect(() => {
    if (!containerRef.current || !viewportRef.current) return;

    // In reduced-motion mode, skip pinning and scrubbed animations
    if (isReducedMotion) {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === containerRef.current) {
          st.kill();
        }
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(craftDetailRef.current, { autoAlpha: 0, y: 20 });
      gsap.set(transitionCurtainRef.current, { y: 0, yPercent: 100, autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.3, // ~30% slower tactile scrubbing without delaying native scroll
          pin: viewportRef.current,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (onProgress) {
              onProgress(Math.round(self.progress * 100));
            }
          },
        },
      });

      // -----------------------------------------------------------------
      // PHASE 1: Initial Composure -> Narrative Awakening (0.00 -> 0.35)
      // -----------------------------------------------------------------
      tl.to(
        headlineRef.current,
        {
          letterSpacing: '0.07em',
          duration: 0.9,
          ease: 'power1.out',
        },
        0
      );

      tl.fromTo(
        supportingTextRef.current,
        {
          opacity: 0.88,
          y: 4,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
        },
        0.1
      );

      tl.to(
        heroPlateRef.current,
        {
          scale: 1.02,
          y: -8,
          duration: 1.2,
          ease: 'power1.out',
        },
        0
      );

      tl.to(
        heroImageRef.current,
        {
          scale: 1.05,
          duration: 1.4,
          ease: 'none',
        },
        0
      );

      tl.to(
        bgArchRef.current,
        {
          opacity: 0.34,
          scale: 1.02,
          duration: 1.6,
          ease: 'none',
        },
        0
      );

      // -----------------------------------------------------------------
      // PHASE 2: Craft Focus Emergence & Contemplative Hold (0.30 -> 0.65)
      // -----------------------------------------------------------------
      tl.fromTo(
        craftDetailRef.current,
        {
          autoAlpha: 0,
          y: 20,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
        },
        0.95
      );

      // Dwell plateau so Threshold Craft remains intact before exiting
      tl.to({}, { duration: 0.4 }, 1.6);

      // -----------------------------------------------------------------
      // PHASE 3: Complete Threshold Craft Exit & Slide Boundary -> Act 02 (0.67 -> 1.00)
      // Hero card, focus card, and copy exit completely to opacity 0 before Act 02 takes over.
      // -----------------------------------------------------------------
      tl.to(
        heroPlateRef.current,
        {
          autoAlpha: 0,
          scale: 0.94,
          y: -72,
          duration: 0.45,
          ease: 'power2.in',
        },
        2.32
      );

      tl.to(
        [editorialCardRef.current, headlineRef.current, supportingTextRef.current, curatorialMetaRef.current, dividerRef.current],
        {
          autoAlpha: 0,
          y: -44,
          duration: 0.44,
          ease: 'power2.in',
        },
        2.34
      );

      tl.to(
        craftDetailRef.current,
        {
          autoAlpha: 0,
          y: -28,
          duration: 0.4,
          ease: 'power2.in',
        },
        2.32
      );

      tl.to(
        bgArchRef.current,
        {
          opacity: 0.24,
          scale: 1.04,
          duration: 0.55,
          ease: 'power1.inOut',
        },
        2.28
      );

      // Clean architectural edge slice transitioning smoothly into Bridge 01 -> 02 without blanking the room
      tl.fromTo(
        transitionCurtainRef.current,
        {
          y: 0,
          yPercent: 100,
          autoAlpha: 0.16,
        },
        {
          y: 0,
          yPercent: 0,
          autoAlpha: 0.22,
          duration: 0.34,
          ease: 'power2.inOut',
          immediateRender: false,
        },
        2.62
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [isReducedMotion, onProgress]);

  return (
    <section
      ref={containerRef}
      id="act-01"
      tabIndex={-1}
      aria-label="Act 01: Entrance Threshold cinematic narrative scene"
      className={`relative w-full ${
        isReducedMotion ? 'min-h-[100dvh] py-12' : 'h-[340vh]'
      } cinematic-scroll-container bg-[#CAB29A] text-[#2C241E] focus:outline-none`}
    >
      {/* Pinned Cinematic Viewport Frame */}
      <div
        ref={viewportRef}
        className="w-full h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col justify-between px-4 pb-4 pt-[72px] sm:px-8 sm:pb-6 sm:pt-[96px] lg:px-12 lg:pb-8 lg:pt-[96px] relative cinematic-pinned-viewport select-none"
      >
        {/* Layer 0: Atmospheric Architectural Backdrop over Woven Linen Base */}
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
            ref={bgArchRef}
            src="/assets/architecture/wide-gallery.jpg"
            alt=""
            className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.02] opacity-40"
          />
        </div>

        {/* Layer 1: Frame Header Meta (Warm Editorial Translucent Linen Glass) */}
        <header className="relative z-10 flex items-center justify-between bg-[#E3DDD5]/[0.82] backdrop-blur-[12px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] px-3.5 py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#2C241E] shadow-[0_1px_8px_rgba(44,36,30,0.06)]">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-none bg-[#993333] inline-block" />
            <span className="font-bold text-[#993333]">ACT 01</span>
            <span className="text-[#2C241E]/40">/</span>
            <span>THE THRESHOLD OF CRAFT</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[#2C241E]/80">
            <span>SPATIAL RATIO 16:9</span>
            <span className="text-[#2C241E]/30">|</span>
            <span>TRADITIONAL THREAD · CONTEMPORARY FORM</span>
          </div>
        </header>

        {/* Layer 2: Main Editorial Composition Stage */}
        <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center my-auto py-2 sm:py-4 max-w-[1360px] mx-auto w-full">
          {/* Left Column: Card A Editorial Monolith + Card B Specimen Focus */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3 sm:space-y-4 lg:pr-6">
            <div
              ref={editorialCardRef}
              className="bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-5 sm:p-7 space-y-3 sm:space-y-4 rounded-none cinematic-animated-element"
            >
              <div
                ref={curatorialMetaRef}
                className="space-y-1 cinematic-animated-element"
              >
                <p className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#993333]">
                  MODERN DRESSES · TRADITIONAL THREAD
                </p>
                <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-[#2C241E]/80">
                  CURATORIAL MONOLOGUE · MITTKA STUDIO
                </p>
              </div>

              {/* Master Headline on crisp Paper */}
              <h1
                ref={headlineRef}
                className="font-serif font-bold text-2xl sm:text-4xl lg:text-5xl xl:text-6xl text-[#2C241E] leading-[1.08] tracking-tight cinematic-animated-element"
              >
                FORM, WOVEN THROUGH TRADITION.
              </h1>

              <div ref={dividerRef} className="w-12 h-0.5 bg-[#E8A365] cinematic-animated-element" />

              {/* Supporting Narrative */}
              <p
                ref={supportingTextRef}
                className="font-sans text-xs sm:text-sm lg:text-base text-[#2C241E] leading-relaxed max-w-xl cinematic-animated-element"
              >
                Mittka creates modern-day dresses using traditional thread. Every silhouette begins with the organic rhythm of the handloom, honoring authentic Indian textile lineages while shaping an uncompromising, modern garment posture.
              </p>
            </div>

            {/* Card B — Information Panel: Warm Linen Specimen Focus */}
            <div
              ref={craftDetailRef}
              className="hidden lg:block bg-[#E3DDD5] border border-[#1C2A39]/15 border-l-2 border-l-[#993333] p-5 max-w-md rounded-none cinematic-animated-element"
            >
              <span className="font-mono text-[9px] sm:text-[10px] text-[#993333] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2">
                <span className="w-1.5 h-1.5 bg-[#E8A365] inline-block" aria-hidden="true" />
                <span>SPECIMEN FOCUS · 01 / RAW MATKA & KHADI</span>
              </span>
              <p className="font-sans text-[11px] sm:text-xs text-[#2C241E] leading-relaxed">
                Spun with natural slub variations and organic breath. The deliberate surface texture holds air and tactile depth, balancing traditional craft integrity with tailored architectural volume.
              </p>
            </div>
          </div>

          {/* Right Column: Hero Focal Visual Plate (Card A — Paper Museum Plate) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div
              ref={heroPlateRef}
              className="relative w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[380px] aspect-[3/4] max-h-[36vh] sm:max-h-[46vh] lg:max-h-none bg-[#FAFAFA] border border-[#E3DDD5] border-t-2 border-t-[#993333] p-2 sm:p-2.5 rounded-none overflow-hidden flex flex-col cinematic-animated-element"
            >
              <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#CAB29A]">
                <img
                  ref={heroImageRef}
                  src="/assets/models/earthy-editorial-portrait.jpg"
                  alt="Earthy Editorial Portrait in Navy and Linen"
                  className="w-full h-full object-cover object-top filter brightness-[0.98] contrast-[1.02]"
                />
                <div className="absolute top-1.5 left-1.5 pointer-events-none">
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider bg-[#1C2A39] text-[#FAFAFA] px-2 py-0.5 font-bold border-l-2 border-l-[#993333]">
                    PLATE 01 · SANCTUARY
                  </span>
                </div>
              </div>

              {/* Lower plate label */}
              <div className="pt-1.5 px-0.5 flex items-center justify-between shrink-0 font-mono text-[8px] sm:text-[9px] text-[#2C241E] uppercase tracking-widest">
                <span>SPECIMEN FOLIO</span>
                <span className="text-[#993333] font-bold">FIGMA 46:16</span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Boundary Edge Transition Scrim -> Bridge 01 -> 02 */}
        <div
          ref={transitionCurtainRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-[#CAB29A] border-t-2 border-[#E8A365] pointer-events-none cinematic-section-slice opacity-0"
        />
      </div>
    </section>
  );
};

