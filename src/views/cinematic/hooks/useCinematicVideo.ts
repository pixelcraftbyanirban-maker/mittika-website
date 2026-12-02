import { useState, useRef, useEffect, useCallback, useMemo } from 'react';

/**
 * Standard lifecycle states for a cinematic video in MITTIKĀ.
 *
 * DORMANT  - Element initialized or released; waiting offscreen, waiting for interaction, or dormant.
 * READY    - Video metadata/data loaded; first frame available; ready for activation.
 * ACTIVE   - Actively progressing (playing at native framerate or actively scrubbed).
 * PAUSED   - Video paused (held at current frame; zero active decoding cycles).
 * FALLBACK - Video failed to load, timed out/stalled, play was rejected, or reduced motion suppressed playback.
 */
export type CinematicVideoState = 'DORMANT' | 'READY' | 'ACTIVE' | 'PAUSED' | 'FALLBACK';

export type CinematicVideoPreload = 'none' | 'metadata' | 'auto';

export interface UseCinematicVideoOptions {
  /** Optional external ref if caller already manages a videoRef */
  videoRef?: React.RefObject<HTMLVideoElement>;
  /** Whether the video controller is enabled/eligible for playback (default: true). When false, playback is suppressed */
  enabled?: boolean;
  /** Automatically play when element enters viewport (default: false) */
  autoPlayWhenVisible?: boolean;
  /** Whether to attach a viewport IntersectionObserver automatically (default: true) */
  autoObserve?: boolean;
  /** Preload hint applied via videoProps (default: 'metadata') */
  preload?: CinematicVideoPreload;
  /** Whether the video should loop when playing (default: false) */
  loop?: boolean;
  /** Developer / QA override for reduced motion (e.g. from prototype toggle) */
  manualReducedMotion?: boolean;
  /** IntersectionObserver threshold (0.0 to 1.0, default: 0.1) */
  visibilityThreshold?: number;
  /** Root margin for IntersectionObserver to pre-warm slightly before entering view (default: '100px 0px') */
  rootMargin?: string;
  /** Legacy maximum safety duration in ms before triggering onTimeout (0 or undefined disables) */
  safetyTimeoutMs?: number;
  /** Initial load timeout in ms if playback fails to start after play() is requested (default: 5000, 0 disables) */
  loadTimeoutMs?: number;
  /** Playback stall timeout in ms if active playback stalls without progress (default: 4500, 0 disables) */
  stallTimeoutMs?: number;
  /** Callback fired when video finishes playing naturally */
  onEnded?: () => void;
  /** Callback fired when playback fails or error event occurs */
  onError?: (error?: unknown) => void;
  /** Callback fired when safety timeout, load timeout, or stall timeout expires */
  onTimeout?: () => void;
  /** Callback fired specifically when initial load timeout expires */
  onLoadTimeout?: () => void;
  /** Callback fired specifically when mid-playback stall timeout expires */
  onStall?: () => void;
  /** Callback fired during active playback with currentTime and duration in seconds */
  onTimeProgress?: (currentTime: number, duration: number) => void;
  /** Callback fired when lifecycle state changes */
  onStateChange?: (state: CinematicVideoState) => void;
}

export interface UseCinematicVideoReturn {
  /** Ref to be attached to the <video> element */
  videoRef: React.RefObject<HTMLVideoElement>;
  /** Current lifecycle state */
  state: CinematicVideoState;
  /** Convenience boolean flags */
  isDormant: boolean;
  isReady: boolean;
  isActive: boolean;
  isPaused: boolean;
  isFallback: boolean;
  /** True when readyState >= 3 (HAVE_FUTURE_DATA / canplay reached) for the current source */
  isPlayableReady: boolean;
  /** True while actively loading/buffering before playback starts or while waiting mid-stream */
  isLoading: boolean;
  /** True if load or playback stall timeout triggered */
  isStalled: boolean;
  /** Effective reduced-motion state (OS preference || manual override) */
  isReducedMotion: boolean;
  /** Pre-warm video buffering without starting playback */
  prepare: () => void;
  /** Imperative play action; returns Promise resolving to true if active, false if blocked/suppressed */
  play: () => Promise<boolean>;
  /** Imperative pause action; safely pauses and releases active decoding */
  pause: () => void;
  /** Imperative seek action with decoder-throttling guards */
  seekTo: (timeInSeconds: number) => void;
  /** Reset video to beginning (0s) and pause */
  reset: () => void;
  /** Explicitly pause, clear timers, and detach source to free decoder memory */
  release: () => void;
  /** Helper props to attach directly to the <video> element */
  videoProps: {
    muted: boolean;
    playsInline: boolean;
    loop: boolean;
    preload: CinematicVideoPreload;
    onLoadedData: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onLoadedMetadata: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onCanPlay: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onCanPlayThrough: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onPlaying: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onWaiting: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onStalled: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onTimeUpdate: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onEnded: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
    onError: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
  };
}

const DEFAULT_LOAD_TIMEOUT_MS = 5000;
const DEFAULT_STALL_TIMEOUT_MS = 4500;

/**
 * Unified, production-conscious lifecycle controller for cinematic videos in MITTIKĀ.
 *
 * Implements the SINGLE-ACTIVE-MOTION-VIDEO POLICY:
 * - Supports both viewport-observed ambient playback and explicitly gated sequential transitions.
 * - Tracks true playback readiness (HAVE_FUTURE_DATA / canplay) separately from lifecycle state.
 * - Separates initial load timeouts from mid-playback stall detection, respecting hidden tabs and pauses.
 * - Guards against stale async play() promises, rapid retries, and unmount races via generation tokens.
 * - Enforces OS and manual prefers-reduced-motion overrides by transitioning cleanly to FALLBACK.
 * - Cleans up active playback, timers, rAF loops, and observers on unmount without detaching active transition sources.
 */
export function useCinematicVideo(options: UseCinematicVideoOptions = {}): UseCinematicVideoReturn {
  const {
    videoRef: externalRef,
    enabled = true,
    autoPlayWhenVisible = false,
    autoObserve = true,
    preload = 'metadata',
    loop = false,
    manualReducedMotion = false,
    visibilityThreshold = 0.1,
    rootMargin = '100px 0px',
    safetyTimeoutMs,
    loadTimeoutMs = DEFAULT_LOAD_TIMEOUT_MS,
    stallTimeoutMs = DEFAULT_STALL_TIMEOUT_MS,
    onEnded,
    onError,
    onTimeout,
    onLoadTimeout,
    onStall,
    onTimeProgress,
    onStateChange,
  } = options;

  const internalRef = useRef<HTMLVideoElement>(null);
  const videoRef = (externalRef || internalRef) as React.RefObject<HTMLVideoElement>;

  // Lifecycle & readiness state (mirrored in refs to avoid stale closures and observer churn)
  const [state, setState] = useState<CinematicVideoState>('DORMANT');
  const stateRef = useRef<CinematicVideoState>('DORMANT');

  const [isPlayableReady, setIsPlayableReady] = useState<boolean>(false);
  const isPlayableReadyRef = useRef<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const isLoadingRef = useRef<boolean>(false);

  const [isStalled, setIsStalled] = useState<boolean>(false);

  // Generation counter invalidates stale async callbacks after release(), reset(), error, or unmount
  const generationRef = useRef<number>(0);
  const isMountedRef = useRef<boolean>(true);
  const playPromiseRef = useRef<Promise<void> | null>(null);
  const isActivatingRef = useRef<boolean>(false);
  const hasStartedPlayingRef = useRef<boolean>(false);
  const lastProgressTimeRef = useRef<number>(0);
  const lastReportedSrcRef = useRef<string>('');
  const isIntersectingRef = useRef<boolean>(false);

  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafIdRef = useRef<number | null>(null);

  // Stable callback & config refs
  const onEndedRef = useRef(onEnded);
  const onErrorRef = useRef(onError);
  const onTimeoutRef = useRef(onTimeout);
  const onLoadTimeoutRef = useRef(onLoadTimeout);
  const onStallRef = useRef(onStall);
  const onTimeProgressRef = useRef(onTimeProgress);
  const onStateChangeRef = useRef(onStateChange);

  onEndedRef.current = onEnded;
  onErrorRef.current = onError;
  onTimeoutRef.current = onTimeout;
  onLoadTimeoutRef.current = onLoadTimeout;
  onStallRef.current = onStall;
  onTimeProgressRef.current = onTimeProgress;
  onStateChangeRef.current = onStateChange;

  const enabledRef = useRef(enabled);
  const autoPlayWhenVisibleRef = useRef(autoPlayWhenVisible);
  const loopRef = useRef(loop);
  const loadTimeoutMsRef = useRef(loadTimeoutMs);
  const stallTimeoutMsRef = useRef(stallTimeoutMs);
  const safetyTimeoutMsRef = useRef(safetyTimeoutMs);

  enabledRef.current = enabled;
  autoPlayWhenVisibleRef.current = autoPlayWhenVisible;
  loopRef.current = loop;
  loadTimeoutMsRef.current = loadTimeoutMs;
  stallTimeoutMsRef.current = stallTimeoutMs;
  safetyTimeoutMsRef.current = safetyTimeoutMs;

  // OS prefers-reduced-motion listener
  const [osReducedMotion, setOsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setOsReducedMotion(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
  }, []);

  const isReducedMotion = manualReducedMotion || osReducedMotion;
  const isReducedMotionRef = useRef(isReducedMotion);
  isReducedMotionRef.current = isReducedMotion;

  const updateState = useCallback((newState: CinematicVideoState) => {
    if (!isMountedRef.current) return;
    if (stateRef.current !== newState) {
      stateRef.current = newState;
      setState(newState);
      onStateChangeRef.current?.(newState);
    }
  }, []);

  const setPlayableReady = useCallback((ready: boolean) => {
    if (!isMountedRef.current) return;
    if (isPlayableReadyRef.current !== ready) {
      isPlayableReadyRef.current = ready;
      setIsPlayableReady(ready);
    }
  }, []);

  const setLoadingFlag = useCallback((loading: boolean) => {
    if (!isMountedRef.current) return;
    if (isLoadingRef.current !== loading) {
      isLoadingRef.current = loading;
      setIsLoading(loading);
    }
  }, []);

  const clearProgressRaf = useCallback(() => {
    if (rafIdRef.current !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const clearAllTimers = useCallback(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (loadTimerRef.current) {
      clearTimeout(loadTimerRef.current);
      loadTimerRef.current = null;
    }
    if (stallTimerRef.current) {
      clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  }, []);

  const clearLoadTimer = useCallback(() => {
    if (loadTimerRef.current) {
      clearTimeout(loadTimerRef.current);
      loadTimerRef.current = null;
    }
  }, []);

  const clearStallTimer = useCallback(() => {
    if (stallTimerRef.current) {
      clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  }, []);

  const armLoadTimer = useCallback(
    (expectedGen: number) => {
      clearLoadTimer();
      const timeout = loadTimeoutMsRef.current;
      if (!timeout || timeout <= 0) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      if (hasStartedPlayingRef.current) return;

      loadTimerRef.current = setTimeout(() => {
        if (!isMountedRef.current || expectedGen !== generationRef.current) return;
        if (typeof document !== 'undefined' && document.hidden) return;
        if (hasStartedPlayingRef.current || stateRef.current === 'PAUSED') return;

        generationRef.current += 1;
        isActivatingRef.current = false;
        setLoadingFlag(false);
        setIsStalled(true);
        try {
          videoRef.current?.pause();
        } catch {
          // ignore pause errors
        }
        updateState('FALLBACK');
        onLoadTimeoutRef.current?.();
        onTimeoutRef.current?.();
      }, timeout);
    },
    [clearLoadTimer, setLoadingFlag, updateState, videoRef]
  );

  const armStallTimer = useCallback(
    (expectedGen: number) => {
      clearStallTimer();
      const timeout = stallTimeoutMsRef.current;
      if (!timeout || timeout <= 0) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      if (stateRef.current !== 'ACTIVE') return;

      const video = videoRef.current;
      if (!video || video.paused || video.ended) return;

      stallTimerRef.current = setTimeout(() => {
        if (!isMountedRef.current || expectedGen !== generationRef.current) return;
        if (typeof document !== 'undefined' && document.hidden) return;
        if (stateRef.current !== 'ACTIVE') return;

        const currentVideo = videoRef.current;
        if (!currentVideo || currentVideo.paused || currentVideo.ended) return;

        generationRef.current += 1;
        isActivatingRef.current = false;
        clearProgressRaf();
        setLoadingFlag(false);
        setIsStalled(true);
        try {
          currentVideo.pause();
        } catch {
          // ignore pause errors
        }
        updateState('FALLBACK');
        onStallRef.current?.();
        onTimeoutRef.current?.();
      }, timeout);
    },
    [clearStallTimer, clearProgressRaf, setLoadingFlag, updateState, videoRef]
  );

  // High-resolution progress tick active ONLY while playing and caller supplies onTimeProgress
  const startProgressRaf = useCallback(
    (expectedGen: number) => {
      clearProgressRaf();
      if (typeof window === 'undefined' || !onTimeProgressRef.current) return;

      const tick = () => {
        if (!isMountedRef.current || expectedGen !== generationRef.current) return;
        if (stateRef.current !== 'ACTIVE') return;
        const video = videoRef.current;
        if (!video || video.paused || video.ended) return;

        if (video.duration && !Number.isNaN(video.duration)) {
          onTimeProgressRef.current?.(video.currentTime, video.duration);
        }
        rafIdRef.current = window.requestAnimationFrame(tick);
      };

      rafIdRef.current = window.requestAnimationFrame(tick);
    },
    [clearProgressRaf, videoRef]
  );

  // Track element mounts & src changes so observers and state re-sync cleanly on conditional remounts
  const [elementRevision, setElementRevision] = useState<number>(0);
  const observedElementRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video !== observedElementRef.current) {
      observedElementRef.current = video;
      setElementRevision((r) => r + 1);
      if (!video) {
        isIntersectingRef.current = false;
        return;
      }
    }
    if (!video) return;

    const currentSrc = video.getAttribute('src') || video.currentSrc || '';
    if (currentSrc !== lastReportedSrcRef.current) {
      lastReportedSrcRef.current = currentSrc;
      generationRef.current += 1;
      isActivatingRef.current = false;
      hasStartedPlayingRef.current = false;
      lastProgressTimeRef.current = 0;
      clearAllTimers();
      clearProgressRaf();
      setLoadingFlag(false);
      setIsStalled(false);

      const playable = video.readyState >= 3;
      setPlayableReady(playable);
      updateState(video.readyState >= 2 ? 'READY' : 'DORMANT');
    } else if (video.readyState >= 3 && !isPlayableReadyRef.current && stateRef.current !== 'FALLBACK') {
      setPlayableReady(true);
      if (stateRef.current === 'DORMANT') {
        updateState('READY');
      }
    }
  });

  // Pre-warm buffering without starting playback
  const prepare = useCallback(() => {
    if (isReducedMotionRef.current) {
      updateState('FALLBACK');
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    setIsStalled(false);

    if (video.readyState >= 3) {
      setPlayableReady(true);
      if (stateRef.current === 'DORMANT') {
        updateState('READY');
      }
      return;
    }

    if (video.preload !== 'auto') {
      video.preload = 'auto';
    }

    setLoadingFlag(true);
    if (video.networkState === 0 /* NETWORK_EMPTY */ || video.readyState === 0) {
      try {
        video.load();
      } catch {
        // ignore load errors on detached elements
      }
    }
  }, [setLoadingFlag, setPlayableReady, updateState, videoRef]);

  // Safe, idempotent pause
  const pause = useCallback(() => {
    const expectedGen = generationRef.current;
    isActivatingRef.current = false;
    clearAllTimers();
    clearProgressRaf();
    setLoadingFlag(false);

    const video = videoRef.current;
    if (!video) return;

    if (playPromiseRef.current) {
      playPromiseRef.current
        .then(() => {
          if (!isMountedRef.current || expectedGen !== generationRef.current) return;
          video.pause();
          updateState('PAUSED');
        })
        .catch(() => {
          if (!isMountedRef.current || expectedGen !== generationRef.current) return;
          video.pause();
          updateState('PAUSED');
        })
        .finally(() => {
          if (expectedGen === generationRef.current) {
            playPromiseRef.current = null;
          }
        });
    } else {
      video.pause();
      updateState('PAUSED');
    }
  }, [clearAllTimers, clearProgressRaf, setLoadingFlag, updateState, videoRef]);

  // Explicitly release decoder & media resources (call only after transitions complete, never mid-fade)
  const release = useCallback(() => {
    generationRef.current += 1;
    isActivatingRef.current = false;
    hasStartedPlayingRef.current = false;
    lastProgressTimeRef.current = 0;
    lastReportedSrcRef.current = '';
    playPromiseRef.current = null;

    clearAllTimers();
    clearProgressRaf();
    setLoadingFlag(false);
    setPlayableReady(false);
    setIsStalled(false);

    const video = videoRef.current;
    if (video) {
      try {
        video.pause();
        video.removeAttribute('src');
        video.querySelectorAll('source').forEach((source) => source.removeAttribute('src'));
        video.load();
      } catch {
        // Ignore cleanup errors on already-detached elements
      }
    }

    updateState('DORMANT');
  }, [clearAllTimers, clearProgressRaf, setLoadingFlag, setPlayableReady, updateState, videoRef]);

  // Safe, idempotent play with load/stall recovery and generation guard
  const play = useCallback(async (): Promise<boolean> => {
    if (!enabledRef.current) {
      return false;
    }

    if (isReducedMotionRef.current) {
      updateState('FALLBACK');
      return false;
    }

    const video = videoRef.current;
    if (!video) {
      updateState('FALLBACK');
      return false;
    }

    if (isActivatingRef.current && stateRef.current === 'ACTIVE' && !video.paused) {
      return true;
    }

    const myGen = ++generationRef.current;
    isActivatingRef.current = true;
    hasStartedPlayingRef.current = false;
    lastProgressTimeRef.current = video.currentTime || 0;
    setIsStalled(false);
    setLoadingFlag(video.readyState < 3);

    clearAllTimers();

    // Legacy combined safety timeout (when caller explicitly passes safetyTimeoutMs)
    const legacySafety = safetyTimeoutMsRef.current;
    if (legacySafety && legacySafety > 0) {
      safetyTimerRef.current = setTimeout(() => {
        if (!isMountedRef.current || myGen !== generationRef.current) return;
        isActivatingRef.current = false;
        setLoadingFlag(false);
        onTimeoutRef.current?.();
      }, legacySafety);
    }

    // Separate initial load timeout before playback begins
    armLoadTimer(myGen);

    try {
      if (video.ended) {
        video.currentTime = 0;
        lastProgressTimeRef.current = 0;
      }

      const promise = video.play();
      if (promise !== undefined) {
        playPromiseRef.current = promise;
        await promise;
        if (myGen !== generationRef.current || !isMountedRef.current) {
          return false;
        }
        playPromiseRef.current = null;
      }

      hasStartedPlayingRef.current = true;
      clearLoadTimer();
      setLoadingFlag(false);
      updateState('ACTIVE');
      armStallTimer(myGen);
      startProgressRaf(myGen);
      return true;
    } catch (err) {
      if (myGen === generationRef.current) {
        playPromiseRef.current = null;
        isActivatingRef.current = false;
        clearAllTimers();
        clearProgressRaf();
        setLoadingFlag(false);
      }

      if (!isMountedRef.current || myGen !== generationRef.current) {
        return false;
      }

      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      if (!isAbort) {
        console.warn('[MITTIKĀ CinematicVideo] Video playback prevented or failed:', err);
        setPlayableReady(false);
        updateState('FALLBACK');
        onErrorRef.current?.(err);
      } else {
        updateState('PAUSED');
      }
      return false;
    }
  }, [
    armLoadTimer,
    armStallTimer,
    clearAllTimers,
    clearLoadTimer,
    clearProgressRaf,
    setLoadingFlag,
    setPlayableReady,
    startProgressRaf,
    updateState,
    videoRef,
  ]);

  // Decoder-safe seekTo
  const seekTo = useCallback(
    (targetTime: number) => {
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(targetTime)) return;

      const clamped = Math.max(0.02, Math.min(video.duration - 0.02, targetTime));
      if (!video.seeking && Math.abs(video.currentTime - clamped) > 0.04) {
        video.currentTime = clamped;
      }
    },
    [videoRef]
  );

  // Reset video to start
  const reset = useCallback(() => {
    generationRef.current += 1;
    isActivatingRef.current = false;
    hasStartedPlayingRef.current = false;
    lastProgressTimeRef.current = 0;
    clearAllTimers();
    clearProgressRaf();
    setLoadingFlag(false);
    setIsStalled(false);

    const video = videoRef.current;
    if (video) {
      try {
        video.pause();
        video.currentTime = 0;
      } catch {
        // ignore seek errors before metadata
      }
      setPlayableReady(video.readyState >= 3);
      updateState(video.readyState >= 2 ? 'READY' : 'DORMANT');
    } else {
      setPlayableReady(false);
      updateState('DORMANT');
    }
  }, [clearAllTimers, clearProgressRaf, setLoadingFlag, setPlayableReady, updateState, videoRef]);

  // Reduced-motion runtime enforcement
  useEffect(() => {
    if (isReducedMotion && state === 'ACTIVE') {
      pause();
      updateState('FALLBACK');
    }
  }, [isReducedMotion, state, pause, updateState]);

  // Enabled eligibility effect
  useEffect(() => {
    if (!enabled) {
      if (stateRef.current === 'ACTIVE' || isActivatingRef.current) {
        pause();
      }
    } else if (
      autoObserve &&
      autoPlayWhenVisible &&
      isIntersectingRef.current &&
      !isReducedMotion &&
      stateRef.current !== 'FALLBACK'
    ) {
      const video = videoRef.current;
      if (video && !video.ended && (loop || stateRef.current !== 'PAUSED')) {
        void play();
      }
    }
  }, [enabled, autoObserve, autoPlayWhenVisible, isReducedMotion, loop, play, pause, videoRef]);

  // Optional viewport IntersectionObserver (re-attaches if video element remounts)
  useEffect(() => {
    if (!autoObserve) return;
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isIntersectingRef.current = true;
            if (enabledRef.current && autoPlayWhenVisibleRef.current && !isReducedMotionRef.current) {
              void play();
            }
          } else {
            isIntersectingRef.current = false;
            if (video && !video.paused) {
              pause();
            }
          }
        });
      },
      {
        threshold: visibilityThreshold,
        rootMargin,
      }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [autoObserve, elementRevision, videoRef, play, pause, visibilityThreshold, rootMargin]);

  // Page visibility guard: pause watchdogs while tab is hidden; resume when tab returns
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearLoadTimer();
        clearStallTimer();
        clearProgressRaf();
      } else if (stateRef.current === 'ACTIVE') {
        const gen = generationRef.current;
        if (!hasStartedPlayingRef.current) {
          armLoadTimer(gen);
        } else {
          armStallTimer(gen);
          startProgressRaf(gen);
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [armLoadTimer, armStallTimer, clearLoadTimer, clearProgressRaf, clearStallTimer, startProgressRaf]);

  // Video element event handlers
  const handleLoadedMetadata = useCallback(
    (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
      const video = e.currentTarget;
      if (video.readyState >= 3) {
        setPlayableReady(true);
      }
      if (stateRef.current === 'DORMANT') {
        updateState('READY');
      }
    },
    [setPlayableReady, updateState]
  );

  const handleLoadedData = useCallback(
    (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
      const video = e.currentTarget;
      if (video.readyState >= 3) {
        setPlayableReady(true);
      }
      if (stateRef.current === 'DORMANT') {
        updateState('READY');
      }
    },
    [setPlayableReady, updateState]
  );

  const handleCanPlay = useCallback(() => {
    setPlayableReady(true);
    setLoadingFlag(false);
    if (stateRef.current === 'DORMANT') {
      updateState('READY');
    }
  }, [setLoadingFlag, setPlayableReady, updateState]);

  const handleCanPlayThrough = useCallback(() => {
    setPlayableReady(true);
    setLoadingFlag(false);
    if (stateRef.current === 'DORMANT') {
      updateState('READY');
    }
  }, [setLoadingFlag, setPlayableReady, updateState]);

  const handlePlaying = useCallback(() => {
    hasStartedPlayingRef.current = true;
    clearLoadTimer();
    setLoadingFlag(false);
    setIsStalled(false);
    setPlayableReady(true);
    if (stateRef.current !== 'FALLBACK') {
      updateState('ACTIVE');
      armStallTimer(generationRef.current);
      startProgressRaf(generationRef.current);
    }
  }, [armStallTimer, clearLoadTimer, setLoadingFlag, setPlayableReady, startProgressRaf, updateState]);

  const handleWaiting = useCallback(() => {
    if (stateRef.current === 'ACTIVE' || isActivatingRef.current) {
      setLoadingFlag(true);
      if (hasStartedPlayingRef.current) {
        armStallTimer(generationRef.current);
      } else {
        armLoadTimer(generationRef.current);
      }
    }
  }, [armLoadTimer, armStallTimer, setLoadingFlag]);

  const handleStalled = useCallback(() => {
    if (stateRef.current === 'ACTIVE' || isActivatingRef.current) {
      setLoadingFlag(true);
      if (hasStartedPlayingRef.current) {
        armStallTimer(generationRef.current);
      } else {
        armLoadTimer(generationRef.current);
      }
    }
  }, [armLoadTimer, armStallTimer, setLoadingFlag]);

  const handleTimeUpdate = useCallback(
    (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
      const video = e.currentTarget;
      if (stateRef.current !== 'ACTIVE') return;

      if (Math.abs(video.currentTime - lastProgressTimeRef.current) > 0.01) {
        lastProgressTimeRef.current = video.currentTime;
        hasStartedPlayingRef.current = true;
        clearLoadTimer();
        setLoadingFlag(false);
        setIsStalled(false);
        armStallTimer(generationRef.current);
      }

      if (video.duration && !Number.isNaN(video.duration)) {
        onTimeProgressRef.current?.(video.currentTime, video.duration);
      }
    },
    [armStallTimer, clearLoadTimer, setLoadingFlag]
  );

  const handleEnded = useCallback(() => {
    isActivatingRef.current = false;
    hasStartedPlayingRef.current = false;
    clearAllTimers();
    clearProgressRaf();
    setLoadingFlag(false);
    updateState('PAUSED');
    onEndedRef.current?.();
  }, [clearAllTimers, clearProgressRaf, setLoadingFlag, updateState]);

  const handleError = useCallback(
    (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
      isActivatingRef.current = false;
      hasStartedPlayingRef.current = false;
      clearAllTimers();
      clearProgressRaf();
      setLoadingFlag(false);
      setPlayableReady(false);
      console.warn('[MITTIKĀ CinematicVideo] Video element emitted error event:', e);
      updateState('FALLBACK');
      onErrorRef.current?.(e);
    },
    [clearAllTimers, clearProgressRaf, setLoadingFlag, setPlayableReady, updateState]
  );

  // Unmount cleanup: bump generation, clear timers/rAF, pause playback; preserve source during transitions
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      generationRef.current += 1;
      clearAllTimers();
      clearProgressRaf();
      const video = videoRef.current;
      if (video && !video.paused) {
        try {
          video.pause();
        } catch {
          // ignore unmount pause errors
        }
      }
    };
  }, [clearAllTimers, clearProgressRaf, videoRef]);

  const videoProps = useMemo(
    () => ({
      muted: true,
      playsInline: true,
      loop,
      preload,
      onLoadedData: handleLoadedData,
      onLoadedMetadata: handleLoadedMetadata,
      onCanPlay: handleCanPlay,
      onCanPlayThrough: handleCanPlayThrough,
      onPlaying: handlePlaying,
      onWaiting: handleWaiting,
      onStalled: handleStalled,
      onTimeUpdate: handleTimeUpdate,
      onEnded: handleEnded,
      onError: handleError,
    }),
    [
      loop,
      preload,
      handleLoadedData,
      handleLoadedMetadata,
      handleCanPlay,
      handleCanPlayThrough,
      handlePlaying,
      handleWaiting,
      handleStalled,
      handleTimeUpdate,
      handleEnded,
      handleError,
    ]
  );

  return {
    videoRef,
    state,
    isDormant: state === 'DORMANT',
    isReady: state === 'READY',
    isActive: state === 'ACTIVE',
    isPaused: state === 'PAUSED',
    isFallback: state === 'FALLBACK',
    isPlayableReady,
    isLoading,
    isStalled,
    isReducedMotion,
    prepare,
    play,
    pause,
    seekTo,
    reset,
    release,
    videoProps,
  };
}
