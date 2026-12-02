import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicVideo } from './hooks/useCinematicVideo';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface SectionVideoBridgeProps {
  id: string;
  ariaLabel: string;
  videoSrc: string;
  posterSrc?: string;
  bridgeIndexLabel: string;
  bridgeTitle: string;
  startSec?: number;
  endSec?: number;
  toneClassName?: string;
  manualReducedMotion?: boolean;
}

/**
 * Scroll-synchronized architectural video bridge connecting consecutive
 * cinematic acts without blank pauses, black frames, or abrupt cuts.
 */
export const SectionVideoBridge: React.FC<SectionVideoBridgeProps> = ({
  id,
  ariaLabel,
  videoSrc,
  posterSrc,
  bridgeIndexLabel,
  bridgeTitle,
  startSec = 0.2,
  endSec = 6.2,
  toneClassName = 'bg-[#CAB29A]',
  manualReducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const sliceRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const exitTintRef = useRef<HTMLDivElement | null>(null);

  const [isSectionActive, setIsSectionActive] = useState<boolean>(false);
  const [videoAvailable, setVideoAvailable] = useState<boolean>(true);
  const [osReducedMotion, setOsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const isReducedMotion = Boolean(manualReducedMotion || osReducedMotion);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setOsReducedMotion(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, []);

  const bridgeVideo = useCinematicVideo({
    enabled: isSectionActive && videoAvailable && !isReducedMotion,
    autoPlayWhenVisible: false,
    autoObserve: false,
    loop: true,
    preload: isSectionActive ? 'auto' : 'metadata',
    manualReducedMotion,
    onError: () => setVideoAvailable(false),
  });

  const seekToRef = useRef(bridgeVideo.seekTo);
  const playRef = useRef(bridgeVideo.play);
  const pauseRef = useRef(bridgeVideo.pause);
  const prepareRef = useRef(bridgeVideo.prepare);
  seekToRef.current = bridgeVideo.seekTo;
  playRef.current = bridgeVideo.play;
  pauseRef.current = bridgeVideo.pause;
  prepareRef.current = bridgeVideo.prepare;

  // Pre-warm nearby video so first scrubbed frame is already decoded on arrival
  useEffect(() => {
    const container = containerRef.current;
    if (!container || isReducedMotion || typeof IntersectionObserver === 'undefined') return;

    const prewarmObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            prepareRef.current();
          }
        });
      },
      { threshold: 0.01, rootMargin: '500px 0px' }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsSectionActive(entry.isIntersecting);
          if (!entry.isIntersecting) {
            pauseRef.current();
          }
        });
      },
      { threshold: 0.01, rootMargin: '140px 0px' }
    );

    prewarmObserver.observe(container);
    activeObserver.observe(container);
    return () => {
      prewarmObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [isReducedMotion]);

  // On mobile (<768px), play autonomously while visible instead of heavy per-frame scrubbing
  useEffect(() => {
    if (isReducedMotion || typeof window === 'undefined') return;
    if (window.innerWidth >= 768) return;
    if (isSectionActive && videoAvailable) {
      void playRef.current();
    } else {
      pauseRef.current();
    }
  }, [isSectionActive, isReducedMotion, videoAvailable]);

  // GSAP ScrollTrigger pin + slice reveal + bidirectional video scrub
  useEffect(() => {
    if (!containerRef.current || !viewportRef.current || isReducedMotion) return;

    const ctx = gsap.context(() => {
      // Keep full-bleed coverage at yPercent: 0 from pixel 0 (zero exposed dark top gap)
      // while emerging smoothly from the preceding act's stone veil.
      gsap.set(sliceRef.current, { yPercent: 0, autoAlpha: 1, scale: 1.03 });
      gsap.set(labelRef.current, { autoAlpha: 0, y: 12 });
      gsap.set(exitTintRef.current, { opacity: 0.22 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
          pin: viewportRef.current,
          anticipatePin: 1,
          onToggle: (self) => {
            if (self.isActive) {
              setIsSectionActive(true);
              prepareRef.current();
              if (typeof window !== 'undefined' && window.innerWidth >= 768) {
                const v = bridgeVideo.videoRef.current;
                if (v && v.duration && v.currentTime < startSec) {
                  seekToRef.current(startSec);
                }
              }
            } else {
              pauseRef.current();
            }
          },
          onUpdate: (self) => {
            if (typeof window === 'undefined' || window.innerWidth < 768) return;
            const v = bridgeVideo.videoRef.current;
            if (!v || !v.duration) return;
            const clampedEnd = Math.min(endSec, Math.max(startSec + 0.5, v.duration - 0.15));
            const targetTime = startSec + self.progress * (clampedEnd - startSec);
            seekToRef.current(targetTime);
          },
        },
      });

      // Architectural settle & smooth emergence out of dark tonal veil
      tl.to(
        sliceRef.current,
        {
          scale: 1,
          duration: 0.5,
          ease: 'power2.out',
        },
        0
      );

      tl.to(
        exitTintRef.current,
        {
          opacity: 0.04,
          duration: 0.42,
          ease: 'power2.out',
        },
        0
      );

      tl.to(
        labelRef.current,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          ease: 'power2.out',
        },
        0.14
      );

      // Hold contemplative travel plateau
      tl.to({}, { duration: 0.58 }, 0.36);

      // Soften gently into next act while preserving video visibility
      tl.to(
        labelRef.current,
        {
          autoAlpha: 0,
          y: -10,
          duration: 0.42,
          ease: 'power1.in',
        },
        0.74
      );

      tl.to(
        exitTintRef.current,
        {
          opacity: 0.22,
          duration: 0.5,
          ease: 'power1.inOut',
        },
        0.74
      );
    }, containerRef);

    return () => ctx.revert();
  }, [bridgeVideo.videoRef, endSec, isReducedMotion, startSec]);

  if (isReducedMotion) {
    return null;
  }

  // Keep video layer mounted & opaque whenever decoded frame is ready so poster never flashes back in on scroll exit
  const videoVisible =
    bridgeVideo.isPlayableReady || bridgeVideo.isReady || bridgeVideo.isActive;

  return (
    <section
      ref={containerRef}
      id={id}
      aria-label={ariaLabel}
      className={`relative w-full max-w-full box-border h-[135vh] min-h-[135dvh] cinematic-scroll-container ${toneClassName} text-[#2C241E]`}
    >
      <div
        ref={viewportRef}
        className="w-full h-[100dvh] max-h-[100dvh] overflow-hidden relative cinematic-pinned-viewport select-none"
      >
        <div
          ref={sliceRef}
          className="absolute inset-0 w-full h-full border-t border-[#E8A365] overflow-hidden bg-[#CAB29A]"
        >
          {posterSrc && (
            <img
              src={posterSrc}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                videoVisible ? 'opacity-0' : 'opacity-95'
              }`}
            />
          )}
          {videoAvailable && (
            <video
              ref={bridgeVideo.videoRef}
              src={videoSrc}
              poster={posterSrc}
              aria-label={ariaLabel}
              {...bridgeVideo.videoProps}
              onLoadedData={(e) => {
                bridgeVideo.videoProps.onLoadedData(e);
                if (typeof window !== 'undefined' && window.innerWidth >= 768) {
                  seekToRef.current(startSec);
                }
              }}
              className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.95] contrast-[1.04] transition-opacity duration-500 ease-out ${
                videoVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Subtle solid tone transition veil (no gradient) */}
          <div
            ref={exitTintRef}
            aria-hidden="true"
            className={`absolute inset-0 ${toneClassName} pointer-events-none`}
          />

          {/* Translucent Warm Paper Glass Bridge Datum */}
          <div
            ref={labelRef}
            className="absolute bottom-5 left-4 right-4 sm:bottom-8 sm:left-10 sm:right-auto max-w-xl bg-[#FAFAFA]/[0.84] backdrop-blur-[12px] border border-[#2C241E]/15 border-l-2 border-l-[#993333] shadow-[0_2px_10px_rgba(44,36,30,0.08)] px-4 py-3 flex items-center justify-between gap-4 font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.18em] text-[#2C241E] pointer-events-none"
          >
            <span className="inline-flex items-center gap-2 font-bold text-[#993333] shrink-0">
              <span className="w-1.5 h-1.5 bg-[#993333] inline-block" aria-hidden="true" />
              <span>{bridgeIndexLabel}</span>
            </span>
            <span className="hidden sm:inline text-[#2C241E]/80 text-right truncate">{bridgeTitle}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
