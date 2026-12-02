import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useCinematicVideo } from './hooks/useCinematicVideo';

export interface DoorwayEntrySceneProps {
  onEnterComplete: () => void;
  onSkip?: () => void;
  manualReducedMotion?: boolean;
}

export type DoorwayState = 'CLOSED' | 'OPENING' | 'REVEALING' | 'COMPLETED';

export const DoorwayEntryScene: React.FC<DoorwayEntrySceneProps> = ({
  onEnterComplete,
  onSkip,
  manualReducedMotion = false,
}) => {
  const [state, setState] = useState<DoorwayState>('CLOSED');

  const switchButtonRef = useRef<HTMLButtonElement | null>(null);
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasRevealedRef = useRef<boolean>(false);
  const isActivatingRef = useRef<boolean>(false);

  // Complete transition and notify parent
  const handleTransitionComplete = useCallback(() => {
    setState('COMPLETED');
    onEnterComplete();
    // Accessible focus shift to Act 01 container or heading
    if (typeof document !== 'undefined') {
      const act01 = document.getElementById('act-01');
      if (act01) {
        act01.focus({ preventScroll: true });
      }
    }
  }, [onEnterComplete]);

  // Clean, strictly idempotent transition to next sequence
  const startReveal = useCallback(() => {
    if (hasRevealedRef.current) return;
    hasRevealedRef.current = true;

    setState('REVEALING');
    revealTimerRef.current = setTimeout(() => {
      handleTransitionComplete();
    }, 800); // 800ms crossfade duration
  }, [handleTransitionComplete]);

  // Unified Cinematic Video Lifecycle Controller
  const cinematicVideo = useCinematicVideo({
    manualReducedMotion,
    safetyTimeoutMs: 9500, // 9.5s fallback safety ceiling for 7.93s video
    onEnded: () => {
      cinematicVideo.pause();
      startReveal();
    },
    onTimeout: () => {
      cinematicVideo.pause();
      startReveal();
    },
    onError: () => {
      cinematicVideo.pause();
      startReveal();
    },
  });

  // Initial focus on the interactive door switch
  useEffect(() => {
    if (switchButtonRef.current) {
      switchButtonRef.current.focus();
    }
  }, []);

  // Handle visitor activating the door opening mechanism
  const handleOpenDoor = async () => {
    if (state !== 'CLOSED' || isActivatingRef.current) return;
    isActivatingRef.current = true;

    // Reduced motion path: immediate clean bypass without video playback
    if (cinematicVideo.isReducedMotion) {
      if (onSkip) {
        onSkip();
      } else {
        startReveal();
      }
      return;
    }

    // Normal motion path: play opening video via lifecycle controller
    setState('OPENING');
    const started = await cinematicVideo.play();
    if (!started) {
      startReveal();
    }
  };

  // Skip intro immediately: bypasses both intro videos when onSkip is provided
  const handleSkip = () => {
    cinematicVideo.pause();
    if (onSkip) {
      onSkip();
    } else {
      startReveal();
    }
  };

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (revealTimerRef.current) {
        clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }
    };
  }, []);

  if (state === 'COMPLETED') {
    return null;
  }

  const isRevealing = state === 'REVEALING';
  const isOpening = state === 'OPENING';

  return (
    <div
      role="region"
      aria-label="Entry Sequence: The Atelier Doorway"
      className={`fixed inset-0 z-50 w-full h-full bg-canvas-dark text-bone-white overflow-hidden transition-opacity duration-800 ease-in-out ${
        isRevealing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Architectural Canvas & Video */}
      <div className="absolute inset-0 w-full h-full bg-canvas-dark overflow-hidden">
        {/* Closed Door Fallback / Static Poster */}
        <img
          src="/assets/architecture/entrance-sanctuary.jpg"
          alt="Closed architectural indigo door of the Mittka textile sanctuary"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            cinematicVideo.isReady && !cinematicVideo.isFallback ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Cinematic Door-Opening Video */}
        {!cinematicVideo.isFallback && (
          <video
            ref={cinematicVideo.videoRef}
            src="/assets/videos/entrance-indigo-door.mp4"
            {...cinematicVideo.videoProps}
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.94] contrast-[1.04]"
          />
        )}

        {/* Subtle Architectural Vignette & Texture Grain */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-canvas-dark/40 to-canvas-dark/80 pointer-events-none" />
      </div>

      {/* Top Utility Header: Atelier Mark & Skip Button */}
      <header className="absolute top-0 inset-x-0 z-20 p-4 sm:p-8 flex items-center justify-between font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="font-serif font-bold text-sm sm:text-base text-bone-white lowercase italic tracking-normal">
            mittka
          </span>
          <span className="text-neutral-600">|</span>
          <span className="text-neutral-300 hidden xs:inline">
            ATELIER THRESHOLD // EST. 2026
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          aria-label="Skip doorway intro and enter directly to Act 01"
          className="min-h-[44px] px-3.5 sm:px-4 py-2 border border-neutral-700/80 bg-neutral-900/60 backdrop-blur-sm text-neutral-300 hover:border-ochre hover:text-ochre transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre"
        >
          <span>SKIP INTRO</span>
          <span>→</span>
        </button>
      </header>

      {/* Center Doorway Interaction Controls (Active in CLOSED state) */}
      <div
        className={`relative z-10 w-full h-full flex flex-col items-center justify-between py-16 sm:py-20 px-4 sm:px-8 box-border transition-all duration-500 ease-out ${
          isOpening ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
        }`}
      >
        {/* Curatorial Header */}
        <div className="text-center space-y-3 max-w-md mx-auto pt-8 sm:pt-12">
          <div className="inline-flex items-center gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-ochre font-bold">
            <span className="w-1.5 h-1.5 rounded-none bg-ochre inline-block" />
            <span>ENTRY SEQUENCE 00 · THE DOORWAY</span>
          </div>

          <h1 className="font-serif font-normal text-2xl sm:text-4xl text-bone-white tracking-tight leading-tight">
            THE TEXTILE SANCTUARY.
          </h1>

          <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Behind these indigo doors lies the five-act exploration of Bengal handloom cloth and architectural silhouette.
          </p>
        </div>

        {/* Architectural Door Opening Mechanism (Physical Switch / Latch) */}
        <div className="flex flex-col items-center justify-center space-y-4 my-auto">
          {/* Physical Latch Plaque */}
          <div className="border border-ochre/40 bg-[#161514]/90 backdrop-blur-md p-6 sm:p-8 text-center max-w-xs sm:max-w-sm w-full shadow-2xl relative">
            {/* Architectural Registration Mark */}
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-5 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-neutral-400">
              <span>LATCH MECHANISM</span>
              <span className="text-ochre font-bold">UNLATCH</span>
            </div>

            {/* Tactile Opening Switch Button */}
            <button
              ref={switchButtonRef}
              type="button"
              onClick={handleOpenDoor}
              aria-label="Enter the atelier: unlatch and open the architectural indigo doors"
              className="w-full min-h-[52px] px-6 py-3.5 bg-ochre hover:bg-[#D4A76A] active:bg-[#B3874A] text-canvas-dark font-mono font-bold text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-200 border border-ochre shadow-lg flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre group"
            >
              <span className="w-2 h-2 rounded-none bg-canvas-dark group-hover:scale-125 transition-transform inline-block" />
              <span>ENTER THE ATELIER</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>

            {/* Subtitle / Interaction Guide */}
            <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-neutral-400 pt-3">
              ACTIVATE MECHANISM TO OPEN DOORS
            </p>
          </div>
        </div>

        {/* Footer Telemetry */}
        <footer className="w-full max-w-lg mx-auto flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-neutral-500 border-t border-neutral-800/80 pt-4">
          <div className="flex items-center gap-2">
            <span className="text-ochre">■</span>
            <span>PHULIA // SHANTIPUR // BENGAL</span>
          </div>
          <div>
            <span>HANDLOOM ARCHIVE</span>
          </div>
        </footer>
      </div>

      {/* Opening State Indicator (Subtle overlay during video playback) */}
      {isOpening && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-ochre bg-canvas-dark/80 backdrop-blur-sm px-4 py-1.5 border border-ochre/30 animate-pulse pointer-events-none">
          OPENING ATELIER DOORS...
        </div>
      )}
    </div>
  );
};
