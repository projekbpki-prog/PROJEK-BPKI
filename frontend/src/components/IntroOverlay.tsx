'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const INTRO_STORAGE_KEY = 'jogjaIpIntroPlayed';
const DISSOLVE_DURATION_MS = 560;
const INTRO_START_TIMEOUT_MS = 2600;
const INTRO_STALL_TIMEOUT_MS = 2800;
// Always release the page even if the browser reports playback but the video
// is visually frozen (for example, during a decode or GPU hiccup).
const INTRO_HARD_TIMEOUT_MS = 10000;

/** Tracks whether the intro has already been evaluated in the current JS document load. */
let introHandledForCurrentDocumentLoad = false;

export function IntroOverlay() {
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '/index.html';
  const [visible, setVisible] = useState(false);
  const [dissolving, setDissolving] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldPlayRef = useRef<boolean | null>(null);
  const finishedRef = useRef(false);
  const timerRef = useRef<number | undefined>(undefined);

  const releaseVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.pause();
      video.removeAttribute('src');
      video.load();
    } catch {
      // Ignore cleanup errors on detached media element.
    }
  }, []);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      releaseVideo();
      setVisible(false);
      return;
    }

    videoRef.current?.pause();
    setDissolving(true);
    timerRef.current = window.setTimeout(() => {
      releaseVideo();
      setVisible(false);
    }, DISSOLVE_DURATION_MS);
  }, [releaseVideo]);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    if (shouldPlayRef.current === null) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const navigationEntry = performance.getEntriesByType('navigation')[0] as
        | PerformanceNavigationTiming
        | undefined;
      const navigationType = navigationEntry?.type ?? 'navigate';
      const cameFromOtherPageInSpa =
        introHandledForCurrentDocumentLoad || Boolean(window.__jogjaIpNavigatedFromOtherPage);
      let introSeen = false;

      try {
        introSeen = sessionStorage.getItem(INTRO_STORAGE_KEY) === 'true';
        sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
      } catch {
        // Playback still works when browser storage is unavailable.
      }

      introHandledForCurrentDocumentLoad = true;

      // Play ONLY on Beranda (/) on first visit or real F5/reload; never when returning from another page.
      shouldPlayRef.current =
        !prefersReducedMotion &&
        !cameFromOtherPageInSpa &&
        (!introSeen || navigationType === 'reload');
    }

    if (!shouldPlayRef.current || finishedRef.current) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      if (!finishedRef.current) {
        setVisible(true);
      }
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome || !visible) {
      return;
    }

    const overlay = overlayRef.current;
    const video = videoRef.current;

    const startTimer: number | undefined = window.setTimeout(finishIntro, INTRO_START_TIMEOUT_MS);
    let stallTimer: number | undefined;
    let playbackTimer: number | undefined;
    let playbackStarted = false;

    const clearTimer = (timer: number | undefined) => {
      if (timer !== undefined) window.clearTimeout(timer);
    };

    const handlePlaying = () => {
      if (playbackStarted) return;
      playbackStarted = true;
      clearTimer(startTimer);
      clearTimer(stallTimer);

      const duration = video?.duration;
      const naturalEndTimeout = Number.isFinite(duration)
        ? Math.max((duration as number) * 1000 + 1800, 6500)
        : INTRO_HARD_TIMEOUT_MS;
      playbackTimer = window.setTimeout(
        finishIntro,
        Math.min(naturalEndTimeout, INTRO_HARD_TIMEOUT_MS),
      );
    };

    const handleStall = () => {
      clearTimer(stallTimer);
      stallTimer = window.setTimeout(finishIntro, INTRO_STALL_TIMEOUT_MS);
    };

    const handleFallbackClick = () => {
      video?.play().catch(finishIntro);
    };

    video?.addEventListener('playing', handlePlaying);
    video?.addEventListener('timeupdate', handlePlaying);
    video?.addEventListener('waiting', handleStall);
    video?.addEventListener('stalled', handleStall);
    video?.addEventListener('ended', finishIntro, { once: true });
    video?.addEventListener('error', finishIntro, { once: true });

    // This timer is deliberately independent of `playing` and `timeupdate`.
    // Those events can continue firing even when a frame is stuck on screen.
    const hardStopTimer = window.setTimeout(finishIntro, INTRO_HARD_TIMEOUT_MS);
    video?.play().catch(() => {
      overlay?.classList.add('intro-needs-play');
      overlay?.addEventListener('click', handleFallbackClick, { once: true });
    });

    return () => {
      video?.removeEventListener('playing', handlePlaying);
      video?.removeEventListener('timeupdate', handlePlaying);
      video?.removeEventListener('waiting', handleStall);
      video?.removeEventListener('stalled', handleStall);
      video?.removeEventListener('ended', finishIntro);
      video?.removeEventListener('error', finishIntro);
      overlay?.removeEventListener('click', handleFallbackClick);
      clearTimer(startTimer);
      clearTimer(stallTimer);
      clearTimer(playbackTimer);
      clearTimer(hardStopTimer);
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
      }
      releaseVideo();
    };
  }, [finishIntro, isHome, releaseVideo, visible]);

  if (!isHome || !visible) return null;

  return (
    <div
      className={`intro-screen${dissolving ? ' intro-dissolve' : ''}`}
      id="introScreen"
      ref={overlayRef}
    >
      <video
        aria-label="Video intro JOGJA IP"
        autoPlay
        muted
        playsInline
        preload={visible && !dissolving ? 'metadata' : 'none'}
        ref={videoRef}
        src="/legacy/JOGJA_IP_logo_intro.mp4"
      />
      <button className="intro-skip" onClick={finishIntro} type="button">
        Lewati intro
      </button>
    </div>
  );
}
