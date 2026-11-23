import React, { useCallback, useEffect, useRef, useState } from 'react';
import { videoPlaybackCoordinator } from './VideoPlaybackCoordinator';

export interface AmbientVideoProps {
  src: string;
  fallbackSrc?: string;
  poster: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
  objectFit?: 'cover' | 'contain';
  opacity?: number;
  isActive?: boolean;
  onLoadedData?: () => void;
  onPlaying?: () => void;
  onWaiting?: () => void;
  onEnded?: () => void;
  onError?: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
  onPlaybackError?: (error: unknown) => void;
  ariaLabel?: string;
}

export const AmbientVideo: React.FC<AmbientVideoProps> = ({
  src,
  fallbackSrc,
  poster,
  className = '',
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  preload = 'metadata',
  objectFit = 'cover',
  opacity,
  isActive = true,
  onLoadedData,
  onPlaying,
  onWaiting,
  onEnded,
  onError,
  onPlaybackError,
  ariaLabel = 'Atmospheric ambient motion sequence',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const ownerIdRef = useRef(Symbol('cinematic-video'));
  const generationRef = useRef<number | null>(null);
  const eligibilityRef = useRef(false);
  const onPlaybackErrorRef = useRef(onPlaybackError);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean | null>(() =>
    typeof window === 'undefined'
      ? null
      : window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isInViewport, setIsInViewport] = useState(true);
  const [isPreempted, setIsPreempted] = useState(false);

  const canPlay =
    prefersReducedMotion === false &&
    isActive &&
    autoPlay &&
    isInViewport &&
    !hasError &&
    !isPreempted;

  eligibilityRef.current = canPlay;
  onPlaybackErrorRef.current = onPlaybackError;

  const handleVideoRef = useCallback((video: HTMLVideoElement | null) => {
    if (!video) {
      const previousVideo = videoRef.current;
      if (previousVideo) {
        videoPlaybackCoordinator.release(ownerIdRef.current, generationRef.current ?? undefined);
        previousVideo.pause();
        previousVideo.removeAttribute('src');
        previousVideo.querySelectorAll('source').forEach((source) => source.removeAttribute('src'));
        previousVideo.load();
      }
      videoRef.current = null;
      generationRef.current = null;
      return;
    }

    videoRef.current = video;
    setIsLoaded(false);
    setHasError(false);
  }, []);

  // Resolve the preference before rendering a playable video, then monitor changes.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsInViewport(entry.isIntersecting);
    }, { threshold: 0.1 });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const ownerId = ownerIdRef.current;
    if (!video || !canPlay) {
      videoPlaybackCoordinator.release(ownerId, generationRef.current ?? undefined);
      generationRef.current = null;
      if (video) video.pause();
      if (!isActive) setIsPreempted(false);
      return;
    }

    const generation = videoPlaybackCoordinator.claim(
      ownerId,
      video,
      () => eligibilityRef.current,
      () => setIsPreempted(true),
      (error) => {
        setHasError(true);
        onPlaybackErrorRef.current?.(error);
      },
      () => videoPlaybackCoordinator.play(ownerId, generationRef.current ?? -1)
    );
    generationRef.current = generation;
    videoPlaybackCoordinator.play(ownerId, generation);

    return () => {
      videoPlaybackCoordinator.release(ownerId, generation);
      if (videoRef.current === video) video.pause();
    };
  }, [autoPlay, canPlay, isActive]);

  const handleLoadedData = () => {
    setIsLoaded(true);
    setHasError(false);
    onLoadedData?.();
  };

  const handleError = (event: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    setHasError(true);
    onError?.(event);
  };

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={hasError ? `${ariaLabel} (static image; video unavailable)` : ariaLabel}
      className={`relative overflow-hidden ${className}`}
      style={opacity !== undefined ? { opacity } : undefined}
    >
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-${objectFit} transition-opacity duration-700 ease-out ${
          isLoaded && !hasError && prefersReducedMotion === false ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />

      {!hasError && prefersReducedMotion === false && (
        <video
          key={src}
          ref={handleVideoRef}
          aria-hidden="true"
          tabIndex={-1}
          autoPlay={false}
          loop={loop}
          muted={muted}
          playsInline={playsInline}
          preload={preload}
          onLoadedData={handleLoadedData}
          onPlaying={onPlaying}
          onWaiting={onWaiting}
          onEnded={onEnded}
          onError={handleError}
          className={`w-full h-full object-${objectFit} transition-opacity duration-700 ease-in ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={src} type="video/mp4" />
          {fallbackSrc && <source src={fallbackSrc} type="video/mp4" />}
        </video>
      )}

    </div>
  );
};
