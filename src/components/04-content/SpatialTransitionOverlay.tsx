import React, { useEffect, useRef } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { AmbientVideo } from './AmbientVideo';
import { VIDEO_CATALOG } from '../../data/videos';
import { BrandLogo } from './BrandLogo';

export const SpatialTransitionOverlay: React.FC = () => {
  const {
    isSpatialTransitioning,
    spatialTransitionType,
    completeSpatialTransition,
  } = useNavigation();
  const recoveryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completeRef = useRef(completeSpatialTransition);
  const skipButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const hasPlaybackStartedRef = useRef(false);
  const isWaitingRef = useRef(false);
  completeRef.current = completeSpatialTransition;

  const isDoorTransition = spatialTransitionType === 'ENTRANCE_DOOR';
  const activeVideo = isDoorTransition
    ? VIDEO_CATALOG.entranceDoor
    : VIDEO_CATALOG.spatialTraversal;

  const clearRecoveryTimer = () => {
    if (recoveryTimerRef.current !== null) {
      clearTimeout(recoveryTimerRef.current);
      recoveryTimerRef.current = null;
    }
  };

  const startRecoveryTimer = () => {
    clearRecoveryTimer();
    if (document.hidden) return;
    // Recovery applies only before playback starts or while media is stalled.
    // Healthy playback has no duration cutoff and ends through the media event.
    recoveryTimerRef.current = setTimeout(() => {
      recoveryTimerRef.current = null;
      completeRef.current();
    }, 15000);
  };

  useEffect(() => {
    if (!isSpatialTransitioning) return;
    hasPlaybackStartedRef.current = false;
    isWaitingRef.current = false;
    if (!document.hidden) startRecoveryTimer();
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) completeRef.current();
    };
    const handleVisibilityChange = () => {
      clearRecoveryTimer();
      if (!document.hidden && (!hasPlaybackStartedRef.current || isWaitingRef.current)) {
        startRecoveryTimer();
      }
    };
    if (mediaQuery.matches) completeRef.current();
    mediaQuery.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearRecoveryTimer();
      mediaQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isSpatialTransitioning, activeVideo.canonicalPath]);

  useEffect(() => {
    if (!isSpatialTransitioning) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = setTimeout(() => skipButtonRef.current?.focus(), 0);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        completeRef.current();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        skipButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && document.contains(previousFocusRef.current)) {
        previousFocusRef.current.focus();
      }
    };
  }, [isSpatialTransitioning]);

  const handlePlaybackStarted = () => {
    hasPlaybackStartedRef.current = true;
    isWaitingRef.current = false;
    clearRecoveryTimer();
  };

  const handlePlaybackWaiting = () => {
    isWaitingRef.current = true;
    startRecoveryTimer();
  };

  const handlePlaybackFailure = () => {
    clearRecoveryTimer();
    completeRef.current();
  };

  if (!isSpatialTransitioning) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isDoorTransition ? 'Entrance cinematic transition' : 'Spatial cinematic transition'}
      aria-live="polite"
      className="fixed inset-0 z-50 bg-warm-black flex flex-col justify-between p-6 sm:p-8 lg:p-12 text-paper transition-opacity duration-500 ease-out animate-fadeIn"
    >
      {/* Background Traversal / Ingress Video */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-90">
        <AmbientVideo
          key={activeVideo.canonicalPath}
          src={activeVideo.canonicalPath}
          fallbackSrc={activeVideo.originalPath}
          poster={activeVideo.poster}
          className="w-full h-full"
          objectFit="cover"
          preload="auto"
          autoPlay
          loop={false}
          isActive={isSpatialTransitioning}
          onPlaying={handlePlaybackStarted}
          onWaiting={handlePlaybackWaiting}
          onEnded={handlePlaybackFailure}
          onError={handlePlaybackFailure}
          onPlaybackError={handlePlaybackFailure}
          ariaLabel={
            isDoorTransition
              ? 'Chapter 01: Dark Indigo Door Opens Inward Sanctuary Ingress'
              : 'Chapter 02: Spatial Traversal Architectural Colonnade Passage'
          }
        />
        <div className="absolute inset-0 bg-warm-black/25 pointer-events-none" />
      </div>

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-xs">
        <span className="font-bold tracking-widest text-clay-red uppercase text-[10px] sm:text-xs">
          {isDoorTransition
            ? 'CHAPTER 01 · ENTER THE COLLECTION'
            : 'CHAPTER 02 · MOVE BETWEEN COLLECTION SPACES'}
        </span>
        <button
          ref={skipButtonRef}
          type="button"
          onClick={completeSpatialTransition}
          aria-label="Skip spatial cinematic interlude"
          className="text-paper/90 hover:text-paper uppercase tracking-wider underline text-[11px] py-1 px-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-paper transition-colors"
        >
          SKIP ↷
        </button>
      </div>

      {/* Center Cinematic Title Card (Warm Translucent Paper Glass) */}
      <div className="relative z-10 text-center max-w-xl mx-auto space-y-3 bg-[#FAFAFA]/[0.86] backdrop-blur-[14px] border border-[#2C241E]/15 border-t-2 border-t-[#993333] shadow-[0_2px_12px_rgba(44,36,30,0.12)] p-6 sm:p-8">
        <p className="font-mono text-[10px] sm:text-xs text-[#993333] uppercase tracking-[0.25em] font-bold">
          {isDoorTransition
            ? 'WELCOME TO MITTKA'
            : 'EXPLORE THE COLLECTION'}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C241E] leading-tight tracking-wide">
          Modern Dresses, Traditional Thread
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#2C241E]/85 max-w-md mx-auto leading-relaxed">
          {isDoorTransition
            ? 'Explore modern-day dresses made using traditional thread.'
            : 'Continue exploring dresses and their material details.'}
        </p>
      </div>

      {/* Bottom Status / Timeline */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-paper/85 uppercase tracking-widest">
        <span>
          {isDoorTransition
            ? 'COLLECTION ENTRY'
            : 'COLLECTION TRANSITION'}
        </span>
        <BrandLogo className="hidden sm:block h-5 w-auto" />
        <span>MODERN DRESSES · TRADITIONAL THREAD</span>
      </div>
    </div>
  );
};
