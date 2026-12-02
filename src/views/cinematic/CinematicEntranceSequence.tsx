import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useCinematicVideo } from './hooks/useCinematicVideo';
import { BrandLogo } from '../../components/04-content/BrandLogo';

export type EntranceSequenceStage =
  | 'CLOSED_DOOR'
  | 'THRESHOLD_OPENING'
  | 'ARRIVAL_TRAVERSAL'
  | 'HANDOFF_VEIL'
  | 'REVEALING_WEBSITE'
  | 'COMPLETED';

interface EntranceVideoStageConfig {
  stage: 'THRESHOLD_OPENING' | 'ARRIVAL_TRAVERSAL';
  indexLabel: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
  ariaLabel: string;
  startTimeSec?: number;
  cueTimeSec: number;
  transitionMs: number;
}

export const ENTRANCE_VIDEO_STAGES: readonly EntranceVideoStageConfig[] = [
  {
    stage: 'THRESHOLD_OPENING',
    indexLabel: '01 / 02',
    title: 'THRESHOLD',
    subtitle: 'UNLATCHING THE INDIGO DOOR',
    videoSrc: '/assets/videos/entrance-indigo-door.mp4',
    posterSrc: '/assets/architecture/entrance-sanctuary.jpg',
    posterAlt: 'Closed dark indigo architectural doors set in sunlit plaster alcove',
    ariaLabel: 'Dark indigo sanctuary door opening inward into sunlit architectural threshold',
    startTimeSec: 0,
    cueTimeSec: 6.85,
    transitionMs: 600,
  },
  {
    stage: 'ARRIVAL_TRAVERSAL',
    indexLabel: '02 / 02',
    title: 'GALLERY TRAVERSAL',
    subtitle: 'BEYOND THE THRESHOLD · ENTERING THE GALLERY',
    videoSrc: '/assets/videos/spatial-minimalist-traversal.mp4',
    posterSrc: '/assets/architecture/wide-gallery.jpg',
    posterAlt: 'Sunlit architectural gallery with hanging handloom panels and stone plinth',
    ariaLabel: 'Camera gliding continuously through open doors across the sunlit MITTKA gallery',
    startTimeSec: 1.05,
    cueTimeSec: 7.45,
    transitionMs: 520,
  },
] as const;

const DOOR_FORWARD_DRIFT_START_SEC = 5.35;
const VEIL_BRAND_DELAY_MS = 220;
const VEIL_HOLD_TOTAL_MS = 1150;
const REVEAL_DISSOLVE_MS = 520;
const REDUCED_MOTION_REVEAL_MS = 320;
const NEXT_STAGE_WAIT_TIMEOUT_MS = 5000;

export interface CinematicEntranceSequenceProps {
  manualReducedMotion?: boolean;
  onRevealStart: () => void;
  onComplete: () => void;
  onStageChange?: (stage: EntranceSequenceStage) => void;
}

export const CinematicEntranceSequence: React.FC<CinematicEntranceSequenceProps> = ({
  manualReducedMotion = false,
  onRevealStart,
  onComplete,
  onStageChange,
}) => {
  const [osReducedMotion, setOsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => setOsReducedMotion(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
  }, []);

  const isReducedMotion = manualReducedMotion || osReducedMotion;

  const [stage, setStage] = useState<EntranceSequenceStage>('CLOSED_DOOR');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [hasActivated, setHasActivated] = useState<boolean>(false);
  const [isButtonPressed, setIsButtonPressed] = useState<boolean>(false);
  const [failedIndex, setFailedIndex] = useState<number | null>(null);
  const [failureReason, setFailureReason] = useState<'load' | 'playback' | 'stall' | null>(null);
  const [waitingNextIndex, setWaitingNextIndex] = useState<number | null>(null);
  const [prewarmAllowed, setPrewarmAllowed] = useState<[boolean, boolean]>([
    true,
    false,
  ]);
  const [doorForwardDrift, setDoorForwardDrift] = useState<boolean>(false);
  const [showVeilBrand, setShowVeilBrand] = useState<boolean>(false);
  const [retryNonces, setRetryNonces] = useState<[number, number]>([0, 0]);
  const [pendingRetryIdx, setPendingRetryIdx] = useState<number | null>(null);

  const stageRef = useRef<EntranceSequenceStage>('CLOSED_DOOR');
  const activeIndexRef = useRef<number>(0);
  const previousIndexRef = useRef<number | null>(null);
  const hasActivatedRef = useRef<boolean>(false);
  const isFinishingRef = useRef<boolean>(false);
  const hasTriggeredCueRef = useRef<[boolean, boolean]>([false, false]);
  const endedStagesRef = useRef<[boolean, boolean]>([false, false]);
  const prealignedStage1Ref = useRef<boolean>(false);
  const transitionInFlightRef = useRef<boolean>(false);

  const crossfadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const brandTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const veilTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const waitTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterButtonRef = useRef<HTMLButtonElement | null>(null);

  stageRef.current = stage;
  activeIndexRef.current = activeIndex;
  previousIndexRef.current = previousIndex;

  useEffect(() => {
    onStageChange?.(stage);
  }, [stage, onStageChange]);

  useEffect(() => {
    if (stage === 'CLOSED_DOOR' && enterButtonRef.current) {
      enterButtonRef.current.focus({ preventScroll: true });
    }
  }, [stage]);

  const clearEntranceTimers = useCallback(() => {
    if (crossfadeTimerRef.current) {
      clearTimeout(crossfadeTimerRef.current);
      crossfadeTimerRef.current = null;
    }
    if (brandTimerRef.current) {
      clearTimeout(brandTimerRef.current);
      brandTimerRef.current = null;
    }
    if (veilTimerRef.current) {
      clearTimeout(veilTimerRef.current);
      veilTimerRef.current = null;
    }
    if (revealTimerRef.current) {
      clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    if (waitTimeoutRef.current) {
      clearTimeout(waitTimeoutRef.current);
      waitTimeoutRef.current = null;
    }
  }, []);

  const clearWaitTimeout = useCallback(() => {
    if (waitTimeoutRef.current) {
      clearTimeout(waitTimeoutRef.current);
      waitTimeoutRef.current = null;
    }
  }, []);

  // Refs to hold slot controllers cleanly for cross-stage callbacks without circular deps
  const controllersRef = useRef<
    [
      ReturnType<typeof useCinematicVideo> | null,
      ReturnType<typeof useCinematicVideo> | null
    ]
  >([null, null]);

  const beginLinenHandoff = useCallback(
    (immediate = false) => {
      if (isFinishingRef.current) return;
      isFinishingRef.current = true;
      clearEntranceTimers();
      setWaitingNextIndex(null);

      // Step 1: Pause settled gallery playback cleanly on its final resting frame
      controllersRef.current.forEach((ctrl) => ctrl?.pause());

      // In reduced-motion or explicit skip, transition calmly over Warm Linen (#E3DDD5) with MITTKA brand
      if (immediate || isReducedMotion) {
        setShowVeilBrand(true);
        setStage('HANDOFF_VEIL');
        onRevealStart();
        revealTimerRef.current = setTimeout(() => {
          controllersRef.current.forEach((ctrl) => ctrl?.release());
          setStage('COMPLETED');
          onComplete();
        }, REDUCED_MOTION_REVEAL_MS);
        return;
      }

      // Step 2 -> 3: Gallery imagery settles beneath rising Warm Linen (#E3DDD5), then MITTKA branding appears
      setShowVeilBrand(false);
      setStage('HANDOFF_VEIL');
      brandTimerRef.current = setTimeout(() => {
        setShowVeilBrand(true);
      }, VEIL_BRAND_DELAY_MS);

      // Step 4 -> 5: Release video decoder behind opaque linen surface, reveal Main Website + settle HUD
      veilTimerRef.current = setTimeout(() => {
        controllersRef.current.forEach((ctrl) => ctrl?.release());
        onRevealStart();
        setStage('REVEALING_WEBSITE');
        revealTimerRef.current = setTimeout(() => {
          setStage('COMPLETED');
          onComplete();
        }, REVEAL_DISSOLVE_MS);
      }, VEIL_HOLD_TOTAL_MS);
    },
    [clearEntranceTimers, isReducedMotion, onComplete, onRevealStart]
  );

  const transitionToNextStage = useCallback(
    async (nextIdx: number) => {
      if (isFinishingRef.current || transitionInFlightRef.current) return;
      if (nextIdx >= ENTRANCE_VIDEO_STAGES.length) {
        beginLinenHandoff(false);
        return;
      }

      const outgoingIdx = activeIndexRef.current;
      const outgoingCtrl = controllersRef.current[outgoingIdx];
      const nextCtrl = controllersRef.current[nextIdx];
      const outgoingConfig = ENTRANCE_VIDEO_STAGES[outgoingIdx];
      const nextConfig = ENTRANCE_VIDEO_STAGES[nextIdx];

      if (!nextCtrl || !nextConfig || !outgoingConfig) {
        beginLinenHandoff(false);
        return;
      }

      transitionInFlightRef.current = true;
      clearWaitTimeout();
      setWaitingNextIndex(null);
      setFailedIndex(null);
      setFailureReason(null);

      // Align traversal start offset with open-door camera perspective before play()
      const targetStart = nextConfig.startTimeSec ?? 0;
      const nextEl = nextCtrl.videoRef.current;
      if (nextEl && targetStart > 0 && nextEl.currentTime < targetStart - 0.12) {
        nextCtrl.seekTo(targetStart);
      }

      // Start incoming video BEFORE fading outgoing frame so frame 1 is live
      const started = await nextCtrl.play();
      if (!started) {
        transitionInFlightRef.current = false;
        if (!isReducedMotion && !isFinishingRef.current) {
          setPreviousIndex(null);
          setActiveIndex(nextIdx);
          setStage(nextConfig.stage);
          setFailedIndex(nextIdx);
          setFailureReason(nextCtrl.isStalled ? 'stall' : 'playback');
        }
        return;
      }

      // Cross-dissolve outgoing over active incoming (never detaches outgoing mid-transition)
      setPreviousIndex(outgoingIdx);
      setActiveIndex(nextIdx);
      setStage(nextConfig.stage);

      if (crossfadeTimerRef.current) {
        clearTimeout(crossfadeTimerRef.current);
      }
      crossfadeTimerRef.current = setTimeout(() => {
        outgoingCtrl?.release();
        setPreviousIndex(null);
        transitionInFlightRef.current = false;
      }, outgoingConfig.transitionMs);
    },
    [beginLinenHandoff, clearWaitTimeout, isReducedMotion]
  );

  // Determine which <=2 slots may be mounted at once:
  // - CLOSED_DOOR: only slot 0
  // - Transitioning (previousIndex !== null): outgoing slot + incoming active slot (max 2)
  // - Steady playback: active slot + immediate next slot ONLY when prewarmAllowed[next] is true
  const mountedSlots = useMemo(() => {
    if (isReducedMotion || stage === 'REVEALING_WEBSITE' || stage === 'COMPLETED') {
      return [false, false] as const;
    }
    const s0 = activeIndex === 0 || previousIndex === 0;
    const s1 =
      activeIndex === 1 ||
      previousIndex === 1 ||
      (previousIndex === null && activeIndex === 0 && prewarmAllowed[1]);
    return [s0, s1] as const;
  }, [activeIndex, isReducedMotion, prewarmAllowed, previousIndex, stage]);

  // Unified lifecycle hooks (Phase B) — two continuous sequential stages (Door -> Gallery)
  const slot0 = useCinematicVideo({
    autoObserve: false,
    preload: 'auto',
    loop: false,
    enabled: !isReducedMotion,
    manualReducedMotion,
    loadTimeoutMs: 5000,
    stallTimeoutMs: 4500,
    onTimeProgress: (currentTime) => {
      if (
        activeIndexRef.current !== 0 ||
        stageRef.current !== 'THRESHOLD_OPENING' ||
        isFinishingRef.current
      ) {
        return;
      }
      if (currentTime >= DOOR_FORWARD_DRIFT_START_SEC) {
        setDoorForwardDrift((prev) => (prev ? prev : true));
      }
      if (hasTriggeredCueRef.current[0]) {
        return;
      }
      if (currentTime >= ENTRANCE_VIDEO_STAGES[0].cueTimeSec) {
        hasTriggeredCueRef.current[0] = true;
        if (controllersRef.current[1]?.isPlayableReady) {
          void transitionToNextStage(1);
        } else {
          setWaitingNextIndex(1);
        }
      }
    },
    onEnded: () => {
      if (activeIndexRef.current !== 0 || stageRef.current !== 'THRESHOLD_OPENING') return;
      endedStagesRef.current[0] = true;
      if (controllersRef.current[1]?.isPlayableReady) {
        void transitionToNextStage(1);
      } else {
        setWaitingNextIndex(1);
      }
    },
    onLoadTimeout: () => {
      if (activeIndexRef.current === 0 && hasActivatedRef.current) {
        setFailedIndex(0);
        setFailureReason('stall');
      }
    },
    onStall: () => {
      if (activeIndexRef.current === 0 && hasActivatedRef.current) {
        setFailedIndex(0);
        setFailureReason('stall');
      }
    },
    onError: () => {
      if (activeIndexRef.current === 0) {
        setFailedIndex(0);
        setFailureReason('load');
      }
    },
  });

  const slot1 = useCinematicVideo({
    autoObserve: false,
    preload: mountedSlots[1] ? 'auto' : 'none',
    loop: false,
    enabled: !isReducedMotion,
    manualReducedMotion,
    loadTimeoutMs: 5000,
    stallTimeoutMs: 4500,
    onTimeProgress: (currentTime) => {
      if (
        activeIndexRef.current !== 1 ||
        stageRef.current !== 'ARRIVAL_TRAVERSAL' ||
        hasTriggeredCueRef.current[1] ||
        isFinishingRef.current
      ) {
        return;
      }
      if (currentTime >= ENTRANCE_VIDEO_STAGES[1].cueTimeSec) {
        hasTriggeredCueRef.current[1] = true;
        beginLinenHandoff(false);
      }
    },
    onEnded: () => {
      if (activeIndexRef.current !== 1 || stageRef.current !== 'ARRIVAL_TRAVERSAL') return;
      endedStagesRef.current[1] = true;
      beginLinenHandoff(false);
    },
    onLoadTimeout: () => {
      if (activeIndexRef.current === 1) {
        setFailedIndex(1);
        setFailureReason('stall');
      }
    },
    onStall: () => {
      if (activeIndexRef.current === 1) {
        setFailedIndex(1);
        setFailureReason('stall');
      }
    },
    onError: () => {
      // Surface failure if currently active OR if pre-warming Stage 02 fails after cue/end
      if (activeIndexRef.current === 1 || waitingNextIndex === 1) {
        setWaitingNextIndex(null);
        setPreviousIndex(null);
        setActiveIndex(1);
        setStage('ARRIVAL_TRAVERSAL');
        setFailedIndex(1);
        setFailureReason('load');
      }
    },
  });

  controllersRef.current = [slot0, slot1];

  // Pre-warm Stage 02 ONLY once Stage 01 is actively playing (max 2 <video> elements mounted)
  useEffect(() => {
    if (isReducedMotion || previousIndex !== null) return;
    if (activeIndex === 0 && hasActivated && slot0.isActive && !prewarmAllowed[1]) {
      setPrewarmAllowed((prev) => [prev[0], true]);
    }
  }, [activeIndex, hasActivated, isReducedMotion, prewarmAllowed, previousIndex, slot0.isActive]);

  // Trigger prepare() as soon as Stage 02 mounts, then pre-seek to the open-door match timestamp
  useEffect(() => {
    if (mountedSlots[1] && activeIndex === 0 && previousIndex === null && !slot1.isPlayableReady && !slot1.isFallback) {
      slot1.prepare();
    }
  }, [activeIndex, mountedSlots, previousIndex, slot1]);

  useEffect(() => {
    const startOffset = ENTRANCE_VIDEO_STAGES[1].startTimeSec ?? 0;
    if (
      mountedSlots[1] &&
      activeIndex === 0 &&
      slot1.isPlayableReady &&
      !prealignedStage1Ref.current &&
      startOffset > 0
    ) {
      prealignedStage1Ref.current = true;
      slot1.seekTo(startOffset);
    }
  }, [activeIndex, mountedSlots, slot1]);

  // Readiness-gated transition resolver for Stage 01 -> Stage 02
  useEffect(() => {
    if (waitingNextIndex === null || isFinishingRef.current) return;
    const nextCtrl = controllersRef.current[waitingNextIndex];
    if (!nextCtrl) return;

    if (nextCtrl.isPlayableReady) {
      void transitionToNextStage(waitingNextIndex);
      return;
    }

    if (nextCtrl.isFallback) {
      clearWaitTimeout();
      setWaitingNextIndex(null);
      setPreviousIndex(null);
      setActiveIndex(waitingNextIndex);
      setStage(ENTRANCE_VIDEO_STAGES[waitingNextIndex].stage);
      setFailedIndex(waitingNextIndex);
      setFailureReason(nextCtrl.isStalled ? 'stall' : 'load');
    }
  }, [
    clearWaitTimeout,
    slot1.isFallback,
    slot1.isPlayableReady,
    slot1.isStalled,
    transitionToNextStage,
    waitingNextIndex,
  ]);

  // If outgoing clip already ended and incoming still isn't ready after NEXT_STAGE_WAIT_TIMEOUT_MS, surface recovery
  useEffect(() => {
    if (waitingNextIndex === null) {
      clearWaitTimeout();
      return;
    }
    const outgoingEnded = endedStagesRef.current[waitingNextIndex - 1];
    if (!outgoingEnded || waitTimeoutRef.current) return;

    if (typeof document !== 'undefined' && document.hidden) return;

    waitTimeoutRef.current = setTimeout(() => {
      waitTimeoutRef.current = null;
      if (isFinishingRef.current) return;
      const nextCtrl = controllersRef.current[waitingNextIndex];
      if (nextCtrl && nextCtrl.isPlayableReady) {
        void transitionToNextStage(waitingNextIndex);
        return;
      }
      setWaitingNextIndex(null);
      setPreviousIndex(null);
      setActiveIndex(waitingNextIndex);
      setStage(ENTRANCE_VIDEO_STAGES[waitingNextIndex].stage);
      setFailedIndex(waitingNextIndex);
      setFailureReason('stall');
    }, NEXT_STAGE_WAIT_TIMEOUT_MS);

    return () => clearWaitTimeout();
  }, [clearWaitTimeout, transitionToNextStage, waitingNextIndex]);

  // Handle retry once remounted video becomes playableReady
  useEffect(() => {
    if (pendingRetryIdx === null) return;
    const ctrl = controllersRef.current[pendingRetryIdx];
    if (!ctrl) return;

    if (ctrl.isPlayableReady) {
      const idx = pendingRetryIdx;
      setPendingRetryIdx(null);
      void ctrl.play().then((started) => {
        if (!started && !isReducedMotion && !isFinishingRef.current) {
          setFailedIndex(idx);
          setFailureReason(ctrl.isStalled ? 'stall' : 'playback');
        }
      });
    } else if (ctrl.isFallback) {
      const idx = pendingRetryIdx;
      setPendingRetryIdx(null);
      setFailedIndex(idx);
      setFailureReason(ctrl.isStalled ? 'stall' : 'load');
    }
  }, [
    isReducedMotion,
    pendingRetryIdx,
    slot0.isFallback,
    slot0.isPlayableReady,
    slot0.isStalled,
    slot1.isFallback,
    slot1.isPlayableReady,
    slot1.isStalled,
  ]);

  // Stage 01 -> 02 activation (user-initiated)
  const handleEnterPress = useCallback(() => {
    if (stageRef.current !== 'CLOSED_DOOR' || hasActivatedRef.current || isFinishingRef.current) {
      return;
    }
    hasActivatedRef.current = true;
    setHasActivated(true);
    setIsButtonPressed(true);

    if (isReducedMotion) {
      beginLinenHandoff(true);
      return;
    }

    setStage('THRESHOLD_OPENING');

    if (slot0.isFallback) {
      setFailedIndex(0);
      setFailureReason(slot0.isStalled ? 'stall' : 'load');
      return;
    }

    void slot0.play().then((started) => {
      if (!started && !isReducedMotion && !isFinishingRef.current) {
        setFailedIndex(0);
        setFailureReason(slot0.isStalled ? 'stall' : 'playback');
      }
    });
  }, [beginLinenHandoff, isReducedMotion, slot0]);

  // Reduced-motion toggle during active playback cleanly exits to Act 01
  useEffect(() => {
    if (
      isReducedMotion &&
      stage !== 'CLOSED_DOOR' &&
      stage !== 'HANDOFF_VEIL' &&
      stage !== 'REVEALING_WEBSITE' &&
      stage !== 'COMPLETED'
    ) {
      beginLinenHandoff(true);
    }
  }, [beginLinenHandoff, isReducedMotion, stage]);

  // Escape key skips entrance cleanly
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'Escape' &&
        stageRef.current !== 'CLOSED_DOOR' &&
        stageRef.current !== 'HANDOFF_VEIL' &&
        stageRef.current !== 'REVEALING_WEBSITE' &&
        stageRef.current !== 'COMPLETED'
      ) {
        e.preventDefault();
        beginLinenHandoff(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [beginLinenHandoff]);

  useEffect(() => {
    return () => {
      clearEntranceTimers();
    };
  }, [clearEntranceTimers]);

  // Recovery handlers
  const handleRetryFailedStage = () => {
    if (failedIndex === null) return;
    const targetIdx = failedIndex;
    hasTriggeredCueRef.current[targetIdx] = false;
    endedStagesRef.current[targetIdx] = false;
    setFailedIndex(null);
    setFailureReason(null);
    controllersRef.current[targetIdx]?.reset();
    setRetryNonces((prev) => {
      const next: [number, number] = [...prev];
      next[targetIdx] += 1;
      return next;
    });
    if (targetIdx === 1) {
      prealignedStage1Ref.current = false;
    }
    setPendingRetryIdx(targetIdx);
  };

  const handleContinueFromFailure = () => {
    if (failedIndex === null) {
      beginLinenHandoff(true);
      return;
    }
    const nextIdx = failedIndex + 1;
    setFailedIndex(null);
    setFailureReason(null);

    if (nextIdx >= ENTRANCE_VIDEO_STAGES.length) {
      beginLinenHandoff(true);
      return;
    }

    const nextConfig = ENTRANCE_VIDEO_STAGES[nextIdx];
    const nextCtrl = controllersRef.current[nextIdx];
    controllersRef.current[failedIndex]?.release();
    setPreviousIndex(null);
    setActiveIndex(nextIdx);
    setStage(nextConfig.stage);

    if (nextCtrl && nextCtrl.videoRef.current && nextCtrl.isPlayableReady) {
      const startOffset = nextConfig.startTimeSec ?? 0;
      if (startOffset > 0 && nextCtrl.videoRef.current.currentTime < startOffset - 0.12) {
        nextCtrl.seekTo(startOffset);
      }
      void nextCtrl.play().then((started) => {
        if (!started && !isReducedMotion && !isFinishingRef.current) {
          setFailedIndex(nextIdx);
          setFailureReason(nextCtrl.isStalled ? 'stall' : 'playback');
        }
      });
    } else {
      setPendingRetryIdx(nextIdx);
    }
  };

  if (stage === 'COMPLETED') {
    return null;
  }

  const isClosedDoor = stage === 'CLOSED_DOOR';
  const isHandoffVeil = stage === 'HANDOFF_VEIL';
  const isRevealingWebsite = stage === 'REVEALING_WEBSITE';
  const currentConfig = ENTRANCE_VIDEO_STAGES[activeIndex] || ENTRANCE_VIDEO_STAGES[0];
  const hasActiveFailure = !isClosedDoor && !isHandoffVeil && !isRevealingWebsite && failedIndex === activeIndex;
  const slots = [slot0, slot1] as const;
  const activeCtrl = slots[activeIndex];

  // Show static fallback image ONLY in reduced-motion, closed-door fallback before ready, or active failure
  const showStaticFallback =
    isReducedMotion ||
    hasActiveFailure ||
    (isClosedDoor && !(slot0.isReady || slot0.isPlayableReady) || (isClosedDoor && slot0.isFallback));

  const isOutgoingBuffering =
    waitingNextIndex !== null && endedStagesRef.current[waitingNextIndex - 1];

  return (
    <div
      role="region"
      aria-label="MITTKA Architectural Entrance Sequence"
      className={`fixed inset-0 z-50 w-full h-[100dvh] bg-[#CAB29A] text-[#FAFAFA] overflow-hidden select-none transition-opacity duration-[520ms] ease-out ${
        isRevealingWebsite ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Sequential Architectural Video & Poster Canvas */}
      <div className="absolute inset-0 w-full h-full bg-[#CAB29A] overflow-hidden">
        {/* Static Architectural Fallback (never flashes between healthy video cuts) */}
        <img
          src={currentConfig.posterSrc}
          alt={currentConfig.posterAlt}
          className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.94] contrast-[1.04] transition-opacity duration-300 ${
            showStaticFallback ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
          }`}
        />

        {/* Maximum 2 mounted <video> slots, controlled by useCinematicVideo */}
        {ENTRANCE_VIDEO_STAGES.map((cfg, idx) => {
          if (!mountedSlots[idx]) return null;

          const ctrl = slots[idx];
          const isActiveSlot = idx === activeIndex;
          const isPreviousSlot = idx === previousIndex;
          const isPrewarmSlot = !isActiveSlot && !isPreviousSlot;
          const isSlotFailed = failedIndex === idx;

          // Outgoing transition duration & subtle matched-momentum scale
          const transitionMs =
            idx === 0 ? ENTRANCE_VIDEO_STAGES[0].transitionMs : ENTRANCE_VIDEO_STAGES[1].transitionMs;

          let layerClass = 'z-0 opacity-0 pointer-events-none';
          let inlineStyle: React.CSSProperties | undefined;

          if (isPreviousSlot) {
            layerClass = 'z-20 opacity-0 pointer-events-none';
            inlineStyle = {
              transitionProperty: 'opacity, transform',
              transitionDuration: `${transitionMs}ms`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              transform: idx === 0 ? 'scale(1.032)' : 'scale(1.015)',
            };
          } else if (isActiveSlot && !isSlotFailed) {
            const visible = !isClosedDoor || ctrl.isPlayableReady || ctrl.isReady;
            const applyDoorDrift = idx === 0 && !isClosedDoor && doorForwardDrift && !isReducedMotion;
            layerClass = visible ? 'z-10 opacity-100' : 'z-10 opacity-0';
            inlineStyle = {
              transitionProperty: 'opacity, transform',
              transitionDuration: applyDoorDrift ? '1500ms' : '420ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              transform: applyDoorDrift ? 'scale(1.028)' : 'scale(1)',
            };
          } else if (isPrewarmSlot) {
            layerClass = 'z-0 opacity-0 pointer-events-none';
          }

          return (
            <video
              key={`${cfg.stage}-${retryNonces[idx]}`}
              ref={ctrl.videoRef}
              src={cfg.videoSrc}
              aria-label={cfg.ariaLabel}
              {...ctrl.videoProps}
              style={inlineStyle}
              className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.94] contrast-[1.04] ${layerClass}`}
            />
          );
        })}

        {/* Flat tonal architectural wash for legibility (zero gradients or glassmorphism) */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-500 ${
            isClosedDoor ? 'bg-[#2C241E]/[0.24]' : 'bg-[#2C241E]/[0.08]'
          }`}
        />

        {/* Warm Linen Architectural Surface (#E3DDD5) with Centered MITTKA Branding -> Main Exhibition Reveal */}
        <div
          data-linen-veil
          aria-hidden={!isHandoffVeil}
          className={`absolute inset-0 z-30 bg-[#E3DDD5] flex flex-col items-center justify-center px-6 pointer-events-none transition-opacity duration-[520ms] ease-out ${
            isHandoffVeil || isRevealingWebsite ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
        >
          <div
            data-linen-brand
            className={`flex flex-col items-center text-center gap-3.5 transition-opacity duration-[340ms] ease-out ${
              showVeilBrand && isHandoffVeil ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}
          >
            <BrandLogo variant="original" className="h-9 sm:h-11 w-auto" />
            <div className="w-12 h-0.5 bg-[#993333]" aria-hidden="true" />
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#2C241E] font-bold">
              BEYOND THE THRESHOLD · EXHIBITION
            </p>
          </div>
        </div>
      </div>

      {/* Top Architectural Header */}
      <header
        className={`absolute top-0 inset-x-0 z-40 px-4 py-4 sm:px-8 sm:py-6 flex items-center justify-between font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.25em] text-bone-white/90 transition-opacity duration-300 ${
          isHandoffVeil || isRevealingWebsite ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="inline-flex items-center border border-[#2C241E]/10 bg-[#FAFAFA] px-2 py-1.5 shadow-sm sm:px-2.5 sm:py-2">
            <BrandLogo className="h-6 sm:h-7 w-auto" />
          </span>
          <span className="text-neutral-500 hidden sm:inline" aria-hidden="true">
            |
          </span>
          <span className="text-neutral-200 hidden sm:inline">
            SANCTUARY THRESHOLD
          </span>
        </div>

        <button
          type="button"
          onClick={() => beginLinenHandoff(true)}
          aria-label="Skip entrance sequence and enter the MITTKA website directly"
          className="min-h-[44px] px-3.5 sm:px-4 py-2 border border-[#E3DDD5]/35 bg-[#1C2A39]/90 text-[#FAFAFA] hover:border-[#993333] hover:bg-[#993333] transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3DDD5]"
        >
          <span>SKIP ENTRANCE</span>
          <span aria-hidden="true">→</span>
        </button>
      </header>

      {/* STAGE 01: THRESHOLD (CLOSED DOOR + ENTER MITTKA) */}
      {isClosedDoor && (
        <div className="relative z-40 w-full h-full flex flex-col justify-between px-4 sm:px-8 pb-8 sm:pb-12 pt-20 pointer-events-none">
          <div className="text-center max-w-lg mx-auto space-y-2 pt-2 sm:pt-4">
            <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-ochre font-bold drop-shadow">
              {isReducedMotion
                ? 'REDUCED MOTION · DIRECT ENTRY'
                : slot0.isFallback
                  ? 'STATIC ARCHITECTURAL THRESHOLD'
                  : 'ARCHITECTURAL THRESHOLD'}
            </p>
            <h1 className="font-serif font-normal text-2xl sm:text-4xl lg:text-5xl text-bone-white tracking-tight drop-shadow-md">
              THE SANCTUARY DOOR
            </h1>
          </div>

          <div className="flex flex-col items-center gap-4 pb-2 sm:pb-4 pointer-events-auto">
            <button
              ref={enterButtonRef}
              type="button"
              disabled={isButtonPressed || hasActivated}
              aria-busy={isButtonPressed}
              onClick={handleEnterPress}
              aria-label="Enter Mittka: open the closed architectural door and begin the entrance sequence"
              className="group relative min-h-[52px] min-w-[240px] sm:min-w-[280px] px-8 py-3.5 bg-ochre text-canvas-dark border border-ochre hover:bg-[#E0B173] hover:border-paper active:scale-[0.985] active:bg-[#C28D4E] font-mono font-bold text-xs sm:text-sm uppercase tracking-[0.25em] shadow-2xl transition-all duration-200 flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-dark disabled:opacity-70 disabled:cursor-wait"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 bg-canvas-dark transition-transform duration-200 group-hover:scale-125"
              />
              <span>ENTER MITTKA</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-bone-white/85 bg-canvas-dark/65 px-3 py-1 border border-bone-white/15">
              {isReducedMotion
                ? 'PRESS TO ENTER THE ARCHIVE DIRECTLY'
                : 'PRESS TO UNLATCH AND ENTER'}
            </p>
          </div>
        </div>
      )}

      {/* STAGES 01–03 ACTIVE PLAYBACK TELEMETRY & RECOVERY */}
      {!isClosedDoor && !isHandoffVeil && !isRevealingWebsite && (
        <>
          {hasActiveFailure && (
            <div
              role="alert"
              aria-live="assertive"
              className="relative z-40 w-full h-full flex items-center justify-center p-4 sm:p-8"
            >
              <div className="max-w-md w-full bg-[#1C2A39] text-[#FAFAFA] border border-[#E3DDD5]/25 border-t-2 border-t-[#993333] p-6 sm:p-8 text-center space-y-4 shadow-2xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#E8A365] font-bold">
                  {failureReason === 'load'
                    ? 'MEDIA UNAVAILABLE · ARCHITECTURAL STILL'
                    : failureReason === 'stall'
                      ? 'PLAYBACK STALLED · ARCHITECTURAL STILL'
                      : 'PLAYBACK REQUIRES CONFIRMATION'}
                </p>
                <h2 className="font-serif text-xl sm:text-2xl text-[#FAFAFA]">
                  {currentConfig.title}
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#E3DDD5] leading-relaxed">
                  The motion sequence could not play uninterrupted. You may retry this passage, continue to the next threshold, or enter the website directly.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center font-mono text-[10px] uppercase tracking-wider">
                  <button
                    type="button"
                    onClick={handleRetryFailedStage}
                    className="min-h-[44px] px-4 py-2 border border-[#E3DDD5]/40 text-[#FAFAFA] hover:border-[#E8A365] hover:text-[#E8A365] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A365]"
                  >
                    ↻ RETRY STAGE
                  </button>
                  <button
                    type="button"
                    onClick={handleContinueFromFailure}
                    className="min-h-[44px] px-4 py-2 bg-[#993333] text-[#FAFAFA] font-bold hover:bg-[#7A2828] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3DDD5]"
                  >
                    {activeIndex + 1 < ENTRANCE_VIDEO_STAGES.length
                      ? 'CONTINUE SEQUENCE →'
                      : 'ENTER WEBSITE →'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => beginLinenHandoff(true)}
                  className="font-mono text-[10px] uppercase tracking-widest text-[#E3DDD5] hover:text-[#E8A365] underline underline-offset-4 pt-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E8A365]"
                >
                  ENTER MITTKA WEBSITE DIRECTLY →
                </button>
              </div>
            </div>
          )}

          {!hasActiveFailure && (
            <footer
              aria-live="polite"
              className="absolute bottom-4 sm:bottom-8 inset-x-4 sm:inset-x-8 z-40 flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#FAFAFA] max-w-6xl mx-auto pointer-events-none"
            >
              <div className="flex items-center gap-2.5 bg-[#1C2A39]/85 border border-[#E3DDD5]/20 px-3 py-1.5">
                <span className="w-1.5 h-1.5 bg-[#993333] inline-block" aria-hidden="true" />
                <span className="text-[#E8A365] font-bold">{currentConfig.indexLabel}</span>
                <span className="text-[#FAFAFA]">{currentConfig.title}</span>
              </div>
              <div className="hidden sm:block bg-[#1C2A39]/85 border border-[#E3DDD5]/20 px-3 py-1.5 text-[#E3DDD5]">
                <span>
                  {isOutgoingBuffering || activeCtrl?.isLoading
                    ? 'PREPARING NEXT THRESHOLD...'
                    : currentConfig.subtitle}
                </span>
              </div>
            </footer>
          )}
        </>
      )}
    </div>
  );
};
