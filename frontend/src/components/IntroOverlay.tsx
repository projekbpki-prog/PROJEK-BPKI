'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const INTRO_STORAGE_KEY = 'jogjaIpIntroPlayed';
const DISSOLVE_DURATION_MS = 1400;

export function IntroOverlay() {
  const [visible, setVisible] = useState(true);
  const [dissolving, setDissolving] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldPlayRef = useRef<boolean | null>(null);
  const finishedRef = useRef(false);
  const timerRef = useRef<number | undefined>(undefined);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    setDissolving(true);
    timerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, DISSOLVE_DURATION_MS);
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    const video = videoRef.current;
    if (shouldPlayRef.current === null) {
      const navigationEntry = performance.getEntriesByType('navigation')[0] as
        PerformanceNavigationTiming | undefined;
      const navigationType = navigationEntry?.type ?? 'navigate';
      let introSeen = false;

      try {
        introSeen = sessionStorage.getItem(INTRO_STORAGE_KEY) === 'true';
        sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
      } catch {
        // Playback still works when browser storage is unavailable.
      }

      shouldPlayRef.current = !introSeen || navigationType === 'reload';
    }

    if (!shouldPlayRef.current) {
      setVisible(false);
      return;
    }

    const handleFallbackClick = () => {
      video?.play().catch(finishIntro);
    };

    video?.addEventListener('ended', finishIntro, { once: true });
    video?.addEventListener('error', finishIntro, { once: true });

    video?.play().catch(() => {
      overlay?.classList.add('intro-needs-play');
      overlay?.addEventListener('click', handleFallbackClick, { once: true });
    });

    return () => {
      video?.removeEventListener('ended', finishIntro);
      video?.removeEventListener('error', finishIntro);
      overlay?.removeEventListener('click', handleFallbackClick);
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [finishIntro]);

  if (!visible) return null;

  return (
    <div
      className={`intro-screen${dissolving ? ' intro-dissolve' : ''}`}
      id="introScreen"
      ref={overlayRef}
    >
      <video
        aria-label="Video intro JOGJA IP"
        muted
        playsInline
        preload="auto"
        ref={videoRef}
        src="/legacy/JOGJA_IP_logo_intro.mp4"
      />
      <button className="intro-skip" onClick={finishIntro} type="button">
        Lewati intro
      </button>
    </div>
  );
}
