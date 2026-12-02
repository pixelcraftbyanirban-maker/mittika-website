import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useCinematicVideo } from './hooks/useCinematicVideo';

export interface SanctuaryTransitionSceneProps {
  onComplete: () => void;
  onSkip: () => void;
  manualReducedMotion?: boolean;
}

export type SanctuaryState = 'PLAYING' | 'REVEALING' | 'COMPLETED';

/**
 * SanctuaryTransitionScene
 *
 * Sequence 01 of the Sequential Cinematic Entrance:
 * Plays `spatial-minimalist-traversal.mp4` as a dedicated full-screen transition sequence
 * immediately following the doorway opening. Once playback completes (or upon visitor skip /
 * safety timeout ceiling of 9.5s), crossfades smoothly over 800ms into Sequence 02:
 * Act 01 Sanctuary broadsheet with static architecture and normal scroll narrative.
 */
export const SanctuaryTransitionScene: React.FC<SanctuaryTransitionSceneProps> = ({
  onComplete,
  onSkip,
  manualReducedMotion = false,
}) => {
  const [state, setState] = useState<SanctuaryState>('PLAYING');

  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasRevealedRef = useRef<boolean>(false);
  const skipButtonRef = useRef<HTMLButtonElement | null>(null);

  // Complete transition and notify parent
  const handleTransitionComplete = useCallback(() => {
    setState('COMPLETED');
    onComplete();
    // Accessible focus shift to Act 01 container or heading
    if (typeof document !== 'undefined') {
      const act01 = document.getElementById('act-01');
      if (act01) {
        act01.focus({ preventScroll: true });
      }
    }
  }, [onComplete]);

  // Clean, strictly idempotent reveal transition to Act 01 broadsheet
  const startReveal = useCallback(() => {
    if (hasRevealedRef.current) return;
    hasRevealedRef.current = true;

    setState('REVEALING');
    revealTimerRef.current = setTimeout(() => {
      handleTransitionComplete();
    }, 800); // 800ms editorial crossfade
  }, [handleTransitionComplete]);

  // Unified Cinematic Video Lifecycle Controller
  const cinematicVideo = useCinematicVideo({
    manualReducedMotion,
    safetyTimeoutMs: 9500, // 9.5s fallback safety ceiling for ~7.92s video
    autoPlayWhenVisible: true,
    loop: false,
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

  // Skip intro immediately to Act 01
  const handleSkip = useCallback(() => {
    if (hasRevealedRef.current) return;
    hasRevealedRef.current = true;
    cinematicVideo.pause();
    if (revealTimerRef.current) {
      clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    setState('COMPLETED');
    onSkip();
    if (typeof document !== 'undefined') {
      const act01 = document.getElementById('act-01');
      if (act01) {
        act01.focus({ preventScroll: true });
      }
    }
  }, [cinematicVideo, onSkip]);

  // If reduced-motion is detected or enabled, bypass immediately
  useEffect(() => {
    if (cinematicVideo.isReducedMotion) {
      onSkip();
    }
  }, [cinematicVideo.isReducedMotion, onSkip]);

  // Ensure playback starts on mount if eligible
  useEffect(() => {
    if (!cinematicVideo.isReducedMotion) {
      cinematicVideo.play();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  return (
    <div
      role="region"
      aria-label="Entrance Sequence: Sanctuary Traversal"
      className={`fixed inset-0 z-50 w-full h-full bg-canvas-dark text-bone-white overflow-hidden transition-opacity duration-800 ease-in-out ${
        isRevealing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Architectural Video & Fallback Canvas */}
      <div className="absolute inset-0 w-full h-full bg-canvas-dark overflow-hidden">
        {/* Architectural Fallback / Static Poster */}
        <img
          src="/assets/architecture/entrance-sanctuary.jpg"
          alt="Architectural colonnade corridor of the Mittka textile sanctuary"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            cinematicVideo.isReady && !cinematicVideo.isFallback ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Spatial Sanctuary Traversal Video */}
        {!cinematicVideo.isFallback && (
          <video
            ref={cinematicVideo.videoRef}
            src="/assets/videos/spatial-minimalist-traversal.mp4"
            {...cinematicVideo.videoProps}
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.94] contrast-[1.04]"
          />
        )}

        {/* Subtle Architectural Vignette & Texture Grain */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-canvas-dark/30 to-canvas-dark/75 pointer-events-none" />
      </div>

      {/* Top Utility Header: Atelier Mark & Skip Button */}
      <header className="absolute top-0 inset-x-0 z-20 p-4 sm:p-8 flex items-center justify-between font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="font-serif font-bold text-sm sm:text-base text-bone-white lowercase italic tracking-normal">
            mittka
          </span>
          <span className="text-neutral-600">|</span>
          <span className="text-neutral-300 hidden xs:inline">
            SANCTUARY THRESHOLD // ENTRANCE SEQUENCE
          </span>
        </div>

        <button
          ref={skipButtonRef}
          type="button"
          onClick={handleSkip}
          aria-label="Skip sanctuary traversal intro and enter Act 01 directly"
          className="min-h-[44px] px-3.5 sm:px-4 py-2 border border-neutral-700/80 bg-neutral-900/60 backdrop-blur-sm text-neutral-300 hover:border-ochre hover:text-ochre transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre"
        >
          <span>SKIP INTRO</span>
          <span>→</span>
        </button>
      </header>

      {/* Center Subtle Watermark / Title Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
        <div className="max-w-md space-y-2 opacity-90 transition-opacity duration-1000">
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-ochre font-bold block">
            ACT 01 // PRELUDE
          </span>
          <h2 className="font-serif font-normal text-2xl sm:text-3xl text-bone-white tracking-tight">
            ENTERING THE SANCTUARY
          </h2>
          <p className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-neutral-400">
            A SPATIAL TRAVERSAL INTO BENGAL HANDLOOM
          </p>
        </div>
      </div>

      {/* Bottom Telemetry & Navigation Guide */}
      <footer className="absolute bottom-4 sm:bottom-8 inset-x-4 sm:inset-x-8 z-20 flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-neutral-400 max-w-5xl mx-auto border-t border-neutral-800/80 pt-3 pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-ochre inline-block" />
          <span className="text-neutral-300">SEQUENCE 01 · THE SANCTUARY</span>
        </div>
        <div className="text-neutral-500">
          <span>PHULIA // SHANTIPUR ARCHIVE</span>
        </div>
      </footer>
    </div>
  );
};
