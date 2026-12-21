'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

type BarPhase = 'idle' | 'loading' | 'finishing';

declare global {
  interface Window {
    __jogjaIpNavigatedFromOtherPage?: boolean;
  }
}

export function RouteProgressBar() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const finishTimerRef = useRef<number | undefined>(undefined);
  const safetyTimerRef = useRef<number | undefined>(undefined);
  const prevPathRef = useRef<string>(pathname);

  const setBarPhase = (phase: BarPhase) => {
    const el = barRef.current;
    if (!el) return;
    el.classList.remove('is-idle', 'is-loading', 'is-finishing');
    el.classList.add(`is-${phase}`);
  };

  useEffect(() => {
    const startLoading = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (finishTimerRef.current !== undefined) window.clearTimeout(finishTimerRef.current);
      if (safetyTimerRef.current !== undefined) window.clearTimeout(safetyTimerRef.current);
      setBarPhase('loading');
      safetyTimerRef.current = window.setTimeout(() => {
        setBarPhase('finishing');
        finishTimerRef.current = window.setTimeout(() => setBarPhase('idle'), 300);
      }, 2800);
    };

    window.addEventListener('jogja-ip:route-start', startLoading);
    return () => {
      window.removeEventListener('jogja-ip:route-start', startLoading);
      if (finishTimerRef.current !== undefined) window.clearTimeout(finishTimerRef.current);
      if (safetyTimerRef.current !== undefined) window.clearTimeout(safetyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (pathname !== '/' && pathname !== '/index.html') {
      window.__jogjaIpNavigatedFromOtherPage = true;
      try {
        sessionStorage.setItem('jogjaIpIntroPlayed', 'true');
      } catch {
        // Ignore storage errors.
      }
    }

    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBarPhase('idle');
      return;
    }

    if (safetyTimerRef.current !== undefined) window.clearTimeout(safetyTimerRef.current);
    if (finishTimerRef.current !== undefined) window.clearTimeout(finishTimerRef.current);

    setBarPhase('finishing');
    finishTimerRef.current = window.setTimeout(() => {
      setBarPhase('idle');
    }, 300);
  }, [pathname]);

  return (
    <div aria-hidden="true" className="route-progress-bar is-idle" ref={barRef}>
      <span className="route-progress-fill" />
    </div>
  );
}
