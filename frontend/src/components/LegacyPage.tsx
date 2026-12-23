'use client';

import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { fetchCurrentUser, getValidationErrors, login, logout } from '@/services/api/auth';
import {
  createSubmission,
  deleteBimtekEvent,
  exportAdminSubmissions,
  fetchAdminBimtekEvaluations,
  fetchAdminBimtekParticipants,
  fetchAdminQuestions,
  fetchAdminSubmissions,
  fetchBimtekEvents,
  fetchAdminKikEntries,
  updateKikStatus,
  saveBimtekEvent,
  trackSubmissions,
  updateQuestionStatus,
  updateSubmissionStatus,
  type BimtekEvent,
  type BimtekEvaluation,
  type BimtekParticipant,
  type KikEntry,
  type TakonMessage,
  type WorkflowSubmission,
} from '@/services/api/workflows';
import { mountKikMap } from '@/lib/kik-map';
import type { AuthenticatedUser } from '@/features/auth/types';

type LegacyPageProps = {
  html?: string;
  beforeMain?: string;
  afterMain?: string;
  children?: ReactNode;
  openLogin?: boolean;
};

const AUTHORITATIVE_ROLE = 'admin';

declare global {
  interface Window {
    jogjaIpSetBackendData?: (applications: WorkflowSubmission[], questions: TakonMessage[]) => void;
    jogjaIpGetBackendData?: () => {
      applications: WorkflowSubmission[];
      questions: TakonMessage[];
    };
    jogjaIpDestroyMap?: () => void;
    jogjaIpCleanupApp?: () => void;
    jogjaIpInitApp?: () => void;
  }
}

const prefetchedRoutes = new Set<string>();

function splitLegacyHtml(rawHtml: string): {
  shellBefore: string;
  mainInner: string;
  shellAfter: string;
} {
  const match = rawHtml.match(/^([\s\S]*?)<main[^>]*>([\s\S]*?)<\/main>([\s\S]*)$/i);
  if (!match) {
    return { shellBefore: '', mainInner: rawHtml, shellAfter: '' };
  }
  return {
    shellBefore: match[1] ?? '',
    mainInner: match[2] ?? '',
    shellAfter: match[3] ?? '',
  };
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function resolveNavCategory(pathname: string): string {
  const clean = normalizePath(pathname);
  if (clean === '/' || clean === '/index.html') return 'beranda';
  if (clean.startsWith('/informasi/bimtek')) return 'pemberdayaan';
  if (clean.startsWith('/informasi/faq')) return 'dukungan';
  if (clean.startsWith('/profil')) return 'profil';
  if (clean.startsWith('/informasi')) return 'informasi';
  if (clean === '/pendaftaran/cobranding' || clean === '/data/cobranding') return 'cobranding';
  if (clean === '/data/hki' || clean.startsWith('/pendaftaran') || clean.startsWith('/penelusuran'))
    return 'pendaftaran';
  if (clean.startsWith('/data')) return 'data';
  if (clean.startsWith('/monetisasi')) return 'monetisasi';
  if (clean.startsWith('/diorama-ip')) return 'diorama-ip';
  if (
    clean.startsWith('/dukungan') ||
    clean.startsWith('/ruang-takon') ||
    clean.startsWith('/takon') ||
    clean.startsWith('/portal') ||
    clean.startsWith('/kontak')
  ) {
    return 'dukungan';
  }
  return '';
}

function syncNavbarActiveState(root: HTMLElement, pathname: string) {
  const cleanPath = normalizePath(pathname);
  const activePathForMenu = cleanPath === '/ruang-takon' ? '/takon' : cleanPath;
  const activeCat = resolveNavCategory(cleanPath);

  root.querySelectorAll<HTMLElement>('#navlinks a[data-nav-key]').forEach((anchor) => {
    const isActive = anchor.dataset.navKey === activeCat;
    if (isActive) {
      anchor.setAttribute('aria-current', 'page');
      anchor.setAttribute('data-active', 'true');
    } else {
      anchor.removeAttribute('aria-current');
      anchor.removeAttribute('data-active');
    }
  });

  root.querySelectorAll<HTMLDetailsElement>('#navlinks details.nav-drop').forEach((drop) => {
    const isActive = drop.dataset.navKey === activeCat;
    const summary = drop.querySelector('summary');
    if (isActive) {
      drop.setAttribute('data-active', 'true');
      summary?.setAttribute('aria-current', 'page');
    } else {
      drop.removeAttribute('data-active');
      summary?.removeAttribute('aria-current');
    }

    drop.querySelectorAll<HTMLAnchorElement>('.drop-menu a[href]').forEach((item) => {
      const rawHref = item.getAttribute('href') ?? '';
      const hasHash = rawHref.includes('#');
      const href = normalizePath(rawHref.split('#')[0] ?? '');
      const hrefMatches = !hasHash && href === activePathForMenu;
      if (isActive && hrefMatches) {
        item.setAttribute('aria-current', 'page');
        item.setAttribute('data-active', 'true');
      } else {
        item.removeAttribute('aria-current');
        item.removeAttribute('data-active');
      }
    });
  });
}

let toastHideTimer: number | undefined;

/** Show a transient message using the legacy toast element. */
function showToast(message: string) {
  const toast = document.querySelector<HTMLElement>('#toast');
  if (!toast) return;
  if (toastHideTimer !== undefined) window.clearTimeout(toastHideTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastHideTimer = window.setTimeout(() => {
    toast.classList.remove('show');
    toastHideTimer = undefined;
  }, 4200);
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character] ?? character,
  );
}

function apiErrorMessage(error: unknown, fallback: string) {
  const fieldErrors = getValidationErrors(error);
  const firstFieldError = Object.values(fieldErrors)[0]?.[0];
  if (firstFieldError) return firstFieldError;
  return fallback;
}

function localDateTime(value: string | null) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return '';
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function dateLabel(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf())
    ? 'Waktu belum ditentukan'
    : date.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

/** Open the staff dashboard and remember the session for this tab. */
function openStaffDashboard(user: AuthenticatedUser) {
  sessionStorage.setItem('jogjaIpAdminSession', JSON.stringify(user));
  sessionStorage.removeItem('jogjaIpAdminDemo');
  const modal = document.querySelector<HTMLElement>('#loginModal');
  modal?.classList.remove('open');
  document.body.style.overflow = '';
  document.querySelector<HTMLElement>('#adminDashboard')?.classList.add('open');
  window.dispatchEvent(new Event('jogja-ip:refresh-admin'));
}

export function LegacyPage({
  html,
  beforeMain,
  afterMain,
  children,
  openLogin = false,
}: LegacyPageProps) {
  const router = useRouter();
  const pathname = usePathname();
  const pageRef = useRef<HTMLDivElement>(null);

  const parsedParts = useMemo(() => {
    if (html === undefined) return null;
    return splitLegacyHtml(html);
  }, [html]);

  const headerHtml = useMemo(
    () => ({ __html: parsedParts ? parsedParts.shellBefore : (beforeMain ?? '') }),
    [beforeMain, parsedParts],
  );
  const mainHtml = useMemo(
    () => (parsedParts ? { __html: parsedParts.mainInner } : null),
    [parsedParts],
  );
  const footerHtml = useMemo(
    () => ({ __html: parsedParts ? parsedParts.shellAfter : (afterMain ?? '') }),
    [afterMain, parsedParts],
  );

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const mainEl = page.querySelector<HTMLElement>('main');
    syncNavbarActiveState(page, pathname);

    let disposed = false;
    const activeTimers = new Set<number>();
    const scheduleTimeout = (callback: () => void, delayMs = 0) => {
      const id = window.setTimeout(() => {
        activeTimers.delete(id);
        if (!disposed) callback();
      }, delayMs);
      activeTimers.add(id);
      return id;
    };

    // Scroll to target #hash anchor after page content mounts (for cross-page hash navigation)
    if (window.location.hash) {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      scheduleTimeout(() => {
        const anchorEl = targetId ? document.getElementById(targetId) : null;
        anchorEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }

    // Mount local MapLibre map + public KIK API only on pages that contain #kikMap
    const destroyKikMap = page.querySelector('#kikMap') ? mountKikMap(page) : undefined;

    // Staggered entrance for above-the-fold elements, IntersectionObserver for below-the-fold,
    // and smooth count-up for numeric statistics
    let revealObserver: IntersectionObserver | null = null;
    let counterObserver: IntersectionObserver | null = null;
    const activeRafIds = new Set<number>();

    const animateCounter = (el: HTMLElement) => {
      if (disposed || el.dataset.counted === 'true') return;
      const rawText = (el.dataset.defaultStat || el.textContent || '').trim();
      if (!/^\d[\d.]*$/.test(rawText)) return;
      const targetValue = Number(rawText.replace(/\./g, ''));
      if (!Number.isFinite(targetValue) || targetValue <= 0) return;

      if (!el.dataset.defaultStat) {
        el.dataset.defaultStat = rawText;
      }
      el.dataset.counted = 'true';
      const durationMs = 760;
      const startTime = performance.now();
      const useThousandsSep = rawText.includes('.');

      let currentRafId = 0;
      const tick = (now: number) => {
        activeRafIds.delete(currentRafId);
        if (disposed) return;
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(targetValue * eased);
        el.textContent = useThousandsSep ? current.toLocaleString('id-ID') : String(current);
        if (progress < 1) {
          currentRafId = window.requestAnimationFrame(tick);
          activeRafIds.add(currentRafId);
        }
      };

      currentRafId = window.requestAnimationFrame(tick);
      activeRafIds.add(currentRafId);
    };

    const prefersReducedMotionInit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (mainEl && !prefersReducedMotionInit) {
      const revealTargets = Array.from(
        mainEl.querySelectorAll<HTMLElement>(
          '.section-head, .flow-heading, .service-card, .flow-card, .editorial-pillar, .diorama-card, .tile, .metric, .cta-box, .map-two-col, .pergub-card, .req-section, .org-chart-card, .org-unit-card, .cobrand-logo-card, .editorial-split, .editorial-strip, .editorial-ledger, .editorial-feed, .editorial-directory',
        ),
      );
      const foldLine = window.innerHeight * 0.94;
      const belowFold: HTMLElement[] = [];

      // Phase 1: batch layout reads first to avoid layout thrashing
      const tops = revealTargets.map((el) => el.getBoundingClientRect().top);
      const belowFoldItems: Array<{ el: HTMLElement; delay: number }> = [];
      for (let i = 0; i < revealTargets.length; i++) {
        if (tops[i] >= foldLine) {
          const el = revealTargets[i];
          const parent = el.parentElement;
          const siblingIndex = parent ? Array.from(parent.children).indexOf(el) : 0;
          const scrollDelay = Math.max(0, Math.min(siblingIndex, 5)) * 60;
          belowFoldItems.push({ el, delay: scrollDelay });
        }
      }

      // Phase 2: batch DOM writes only for below-the-fold elements (above-the-fold stays visible immediately)
      belowFoldItems.forEach(({ el, delay }) => {
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.classList.add('reveal-on-scroll');
        belowFold.push(el);
      });

      if (belowFold.length > 0 && 'IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                revealObserver?.unobserve(entry.target);
              }
            });
          },
          { rootMargin: '0px 0px -36px 0px', threshold: 0.06 },
        );
        belowFold.forEach((el) => revealObserver?.observe(el));

        // Safety fallback so elements never stay hidden if observer does not fire
        scheduleTimeout(() => {
          belowFold.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 1.15) {
              el.classList.add('is-revealed');
            }
          });
        }, 1200);
      } else {
        belowFold.forEach((el) => el.classList.add('is-revealed'));
      }

      const counterTargets = Array.from(
        mainEl.querySelectorAll<HTMLElement>(
          '.metrics strong, .metric strong, .sebaran-summary-row strong',
        ),
      );
      if (counterTargets.length > 0 && 'IntersectionObserver' in window) {
        counterObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && entry.target instanceof HTMLElement) {
                animateCounter(entry.target);
                counterObserver?.unobserve(entry.target);
              }
            });
          },
          { rootMargin: '0px 0px -20px 0px', threshold: 0.15 },
        );
        counterTargets.forEach((el) => counterObserver?.observe(el));
      }
    }

    const legacyRoutes: Record<string, string> = {
      '/index.html': '/',
      '/profil.html': '/profil/tentang',
      '/informasi.html': '/informasi/berita',
      '/data.html': '/data/hki',
      '/pendaftaran.html': '/pendaftaran/hki',
      '/penelusuran.html': '/penelusuran',
      '/ruang-takon.html': '/takon',
    };

    const handleInternalNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self'))
        return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;

      let destination: URL;
      try {
        destination = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (
        destination.origin !== window.location.origin ||
        destination.pathname.startsWith('/legacy/')
      )
        return;
      if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
      ) {
        // Close open dropdowns / mobile drawer on same-page hash navigation and scroll smoothly
        page
          .querySelectorAll<HTMLDetailsElement>('#navlinks details.nav-drop[open]')
          .forEach((drop) => {
            drop.open = false;
          });
        const navLinksEl = page.querySelector<HTMLElement>('#navlinks');
        const menuBtn = page.querySelector<HTMLButtonElement>('#menu');
        if (navLinksEl?.classList.contains('open')) {
          navLinksEl.classList.remove('open');
          document.documentElement.classList.remove('nav-drawer-open');
          document.body.classList.remove('nav-drawer-open');
          document.querySelector('.nav-backdrop')?.classList.remove('is-open');
          if (menuBtn) {
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.setAttribute('aria-label', 'Buka menu');
            menuBtn.textContent = '☰';
          }
        }
        if (destination.hash) {
          event.preventDefault();
          const targetId = decodeURIComponent(destination.hash.slice(1));
          const anchorEl = targetId ? document.getElementById(targetId) : null;
          window.history.replaceState(
            null,
            '',
            `${destination.pathname}${destination.search}${destination.hash}`,
          );
          anchorEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      event.preventDefault();
      // Close any open dropdown menus and mobile drawer before navigating
      page
        .querySelectorAll<HTMLDetailsElement>('#navlinks details.nav-drop[open]')
        .forEach((drop) => {
          drop.open = false;
        });
      const navLinksEl = page.querySelector<HTMLElement>('#navlinks');
      const menuBtn = page.querySelector<HTMLButtonElement>('#menu');
      if (navLinksEl?.classList.contains('open')) {
        navLinksEl.classList.remove('open');
        document.documentElement.classList.remove('nav-drawer-open');
        document.body.classList.remove('nav-drawer-open');
        document.querySelector('.nav-backdrop')?.classList.remove('is-open');
        if (menuBtn) {
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.setAttribute('aria-label', 'Buka menu');
          menuBtn.textContent = '☰';
        }
      }

      const nextPath = legacyRoutes[destination.pathname] ?? destination.pathname;
      const targetUrl = `${nextPath}${destination.search}${destination.hash}`;
      window.dispatchEvent(new Event('jogja-ip:route-start'));
      router.push(targetUrl);
    };

    const handleNavPrefetch = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('#navlinks a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self'))
        return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      let destination: URL;
      try {
        destination = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (
        destination.origin !== window.location.origin ||
        destination.pathname.startsWith('/legacy/')
      )
        return;
      const nextPath = legacyRoutes[destination.pathname] ?? destination.pathname;
      if (!prefetchedRoutes.has(nextPath)) {
        prefetchedRoutes.add(nextPath);
        router.prefetch(nextPath);
      }
    };

    page.addEventListener('click', handleInternalNavigation);
    page.addEventListener('pointerenter', handleNavPrefetch, true);
    page.addEventListener('focusin', handleNavPrefetch, true);

    let adminEvents: BimtekEvent[] = [];
    let refreshTimer: number | undefined;
    let adminLogoutEl: HTMLButtonElement | null = null;
    const pendingSubmissions = new WeakSet<HTMLFormElement>();

    const setConnectionState = (message: string, connected: boolean) => {
      const banner = page.querySelector<HTMLElement>('.admin-demo-banner');
      const pill = page.querySelector<HTMLElement>('.admin-preview-pill');
      if (banner) banner.textContent = message;
      if (pill) pill.textContent = connected ? 'Terhubung ke server' : 'Server tidak terhubung';
    };

    const renderPublicEvents = (events: BimtekEvent[]) => {
      const container = page.querySelector<HTMLElement>('#bimtek-kalender .flow-state');
      if (!container) return;
      container.innerHTML = events.length
        ? events
            .map(
              (item) => `
            <article class="bimtek-event">
              <strong>${escapeHtml(item.title)}</strong>
              <span>${escapeHtml(dateLabel(item.starts_at))} · ${escapeHtml(item.location)}</span>
              <p>${escapeHtml(item.description)}</p>
              ${item.capacity ? `<small>Kuota: ${item.capacity} peserta</small>` : ''}
              ${item.requirements ? `<small>Persyaratan: ${escapeHtml(item.requirements)}</small>` : ''}
            </article>
          `,
            )
            .join('')
        : 'Jadwal kegiatan akan ditampilkan saat agenda resmi tersedia.';
    };

    const renderAdminEvents = (
      events: BimtekEvent[],
      participants: BimtekParticipant[] = [],
      evaluations: BimtekEvaluation[] = [],
    ) => {
      const container = page.querySelector<HTMLElement>('#adminContentBimtek');
      if (!container) return;
      const bimtekNav = page.querySelector<HTMLButtonElement>(
        '[data-admin-focus="adminContentBimtek"]',
      );
      const bimtekNavStatus = bimtekNav?.querySelector('small');
      if (bimtekNavStatus)
        bimtekNavStatus.textContent = events.length
          ? `${events.length} jadwal`
          : 'Jadwal belum tersedia';
      const integrationNote = page.querySelector<HTMLElement>('.admin-integration-note');
      if (integrationNote)
        integrationNote.textContent =
          'Jadwal yang diterbitkan akan tampil pada halaman Informasi publik.';
      const rows = events.length
        ? events
            .map(
              (item) => `
            <article class="bimtek-admin-row">
              <div><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(dateLabel(item.starts_at))} · ${escapeHtml(item.location)}</span><small>${item.is_published ? 'Tayang untuk publik' : 'Draft'}</small></div>
              <div class="bimtek-admin-actions">
                <button class="btn" type="button" data-event-edit="${item.id}">Ubah</button>
                <button class="btn" type="button" data-event-delete="${item.id}">Hapus</button>
              </div>
            </article>
          `,
            )
            .join('')
        : '<div class="flow-state">Belum ada jadwal BIMTEK.</div>';

      container.innerHTML = `
        <span class="admin-content-state">Terhubung ke MySQL</span>
        <h4>Kelola jadwal BIMTEK</h4>
        <form class="admin-bimtek-form" id="bimtekEventForm">
          <input type="hidden" name="eventId">
          <label class="field"><span>Nama kegiatan *</span><input name="title" required maxlength="255"></label>
          <label class="field"><span>Deskripsi *</span><textarea name="description" rows="2" required maxlength="5000"></textarea></label>
          <label class="field"><span>Waktu mulai *</span><input name="starts_at" type="datetime-local" required></label>
          <label class="field"><span>Waktu selesai</span><input name="ends_at" type="datetime-local"></label>
          <label class="field"><span>Lokasi *</span><input name="location" required maxlength="255"></label>
          <label class="field"><span>Kuota peserta</span><input name="capacity" type="number" min="1"></label>
          <label class="field"><span>Persyaratan</span><textarea name="requirements" rows="2" maxlength="5000"></textarea></label>
          <label class="consent"><input name="is_published" type="checkbox"><span>Terbitkan jadwal untuk publik</span></label>
          <div class="bimtek-admin-actions"><button class="btn btn-gold" type="submit">Simpan jadwal</button><button class="btn" type="reset">Kosongkan</button></div>
        </form>
        <div class="bimtek-admin-list">${rows}</div>
      `;

      const eventForm = container.querySelector<HTMLFormElement>('#bimtekEventForm');
      eventForm?.addEventListener('reset', () => {
        scheduleTimeout(() => {
          const idInput = eventForm.elements.namedItem('eventId');
          if (idInput instanceof HTMLInputElement) idInput.value = '';
        });
      });

      const participantRows = participants.length
        ? participants
            .map(
              (participant) => `
                <article class="bimtek-admin-row">
                  <div>
                    <strong>${escapeHtml(participant.certificate_name)}</strong>
                    <span>${escapeHtml(participant.registration_id)} · ${escapeHtml(participant.event_external_id)} · ${escapeHtml(participant.region)}</span>
                    <small>${escapeHtml(participant.attendance_status)} · ${escapeHtml(participant.pass_status)}${participant.certificate_number ? ` · ${escapeHtml(participant.certificate_number)}` : ''}</small>
                  </div>
                </article>
              `,
            )
            .join('')
        : '<div class="flow-state">Belum ada peserta BIMTEK.</div>';

      const evaluationRows = evaluations.length
        ? evaluations
            .map(
              (evaluation) => `
                <article class="bimtek-admin-row">
                  <div>
                    <strong>${escapeHtml(evaluation.participant_name)}</strong>
                    <span>${escapeHtml(evaluation.participant_registration_id)} · Kepuasan ${escapeHtml(evaluation.average_score)}</span>
                    <small>${escapeHtml(evaluation.follow_up_plan)}</small>
                  </div>
                </article>
              `,
            )
            .join('')
        : '<div class="flow-state">Belum ada evaluasi peserta.</div>';

      container.insertAdjacentHTML(
        'beforeend',
        `<h4>Peserta BIMTEK</h4><div class="bimtek-admin-list">${participantRows}</div>
         <h4>Evaluasi peserta</h4><div class="bimtek-admin-list">${evaluationRows}</div>`,
      );
    };

    const renderAdminKik = (entries: KikEntry[]) => {
      const container = page.querySelector<HTMLElement>('#adminContentKik');
      if (!container) return;
      container.innerHTML = `
        <span class="admin-content-state">${entries.length ? 'Terhubung ke MySQL' : 'Belum ada data KIK'}</span>
        <h4>Data KIK &amp; peta</h4>
        ${entries.length
          ? entries
              .map(
                (item) => `
                  <article class="bimtek-admin-row">
                    <div>
                      <strong>${escapeHtml(item.name)}</strong>
                      <span>${escapeHtml(item.id_kik)} · ${escapeHtml(item.category)} · ${escapeHtml(item.regency)}</span>
                      <small>${escapeHtml(item.status)}</small>
                    </div>
                    <select data-kik-status="${item.id}" aria-label="Status ${escapeHtml(item.name)}">
                      ${['Draft', 'Terverifikasi', 'Dipublikasikan']
                        .map((status) => `<option ${status === item.status ? 'selected' : ''}>${status}</option>`)
                        .join('')}
                    </select>
                  </article>
                `,
              )
              .join('')
          : '<p>Belum ada entri KIK tersimpan.</p>'}
      `;

      container.querySelectorAll<HTMLSelectElement>('[data-kik-status]').forEach((select) => {
        select.addEventListener('change', async () => {
          const id = Number(select.dataset.kikStatus);
          try {
            await updateKikStatus(id, select.value as KikEntry['status']);
            await refreshAdminData();
            showToast('Status KIK berhasil diperbarui.');
          } catch (error) {
            showToast(apiErrorMessage(error, 'Status KIK tidak dapat diperbarui.'));
          }
        });
      });
    };

    const refreshAdminData = async () => {
      const [applications, questions, events, kikEntries, bimtekParticipants, bimtekEvaluations] = await Promise.all([
        fetchAdminSubmissions(),
        fetchAdminQuestions(),
        fetchBimtekEvents(true),
        fetchAdminKikEntries(),
        fetchAdminBimtekParticipants(),
        fetchAdminBimtekEvaluations(),
      ]);
      if (disposed) return;
      adminEvents = events;
      window.jogjaIpSetBackendData?.(applications, questions);
      renderAdminEvents(events, bimtekParticipants, bimtekEvaluations);
      renderAdminKik(kikEntries);
      const questionIntro = page.querySelector<HTMLElement>(
        '#adminView-questions .admin-section-title p',
      );
      if (questionIntro)
        questionIntro.textContent =
          'Pesan TAKON tersimpan di MySQL. Petugas dapat memperbarui tindak lanjut.';
      const applicationHeading = page.querySelector<HTMLElement>(
        '#adminView-applications .admin-section-title',
      );
      if (applicationHeading && !applicationHeading.querySelector('[data-export-register]')) {
        const exportButton = document.createElement('button');
        exportButton.type = 'button';
        exportButton.className = 'btn btn-gold';
        exportButton.dataset.exportRegister = 'true';
        exportButton.textContent = 'Ekspor Register CSV';
        applicationHeading.appendChild(exportButton);
      }
      setConnectionState('Pengajuan, pertanyaan, dan jadwal tersimpan di MySQL.', true);
      window.dispatchEvent(new Event('jogja-ip:refresh-admin'));
    };

    const renderTrackingResults = (
      query: string,
      results: Awaited<ReturnType<typeof trackSubmissions>>,
    ) => {
      const box = page.querySelector<HTMLElement>('#trackResults');
      if (!box) return;
      box.innerHTML = results.length
        ? results
            .map(
              (item) => `
            <article class="flow-card">
              <span class="flow-index">${escapeHtml(item.type === 'HKI' ? 'PENGAJUAN HKI' : 'CO-BRANDING')}</span>
              <h3>${escapeHtml(item.title ?? 'Pengajuan')}</h3>
              <p>Kode referensi: <strong>${escapeHtml(item.reference)}</strong></p>
              <p>Status: <strong>${escapeHtml(item.status)}</strong></p>
              <p>Pembaruan: ${escapeHtml(dateLabel(item.updatedAt))}</p>
              <div class="flow-state">${escapeHtml(item.note ?? '')}</div>
            </article>
          `,
            )
            .join('')
        : `<div class="flow-state">Tidak ada pengajuan yang cocok dengan “${escapeHtml(query)}”.</div>`;
    };

    const handleSubmit = async (event: Event) => {
      if (!(event.target instanceof HTMLFormElement)) return;
      const form = event.target;
      const supportedForms = [
        'loginForm',
        'formHki',
        'formRekomendasi',
        'formCobrand',
        'takonForm',
        'complaintForm',
        'trackForm',
        'bimtekEventForm',
      ];
      if (!supportedForms.includes(form.id)) return;
      event.preventDefault();
      event.stopImmediatePropagation();

      if (
        form.id === 'formHki' ||
        form.id === 'formRekomendasi' ||
        form.id === 'formCobrand' ||
        form.id === 'takonForm' ||
        form.id === 'complaintForm'
      ) {
        if (form.id === 'formHki' || form.id === 'formRekomendasi' || form.id === 'formCobrand') {
          const fileInput = form.querySelector<HTMLInputElement>('input[type="file"]');
          if (fileInput?.files?.length) {
            const allowedExt = new Set(['pdf', 'jpg', 'jpeg', 'png']);
            const allowedMime = new Set(['application/pdf', 'image/jpeg', 'image/png']);
            for (const file of Array.from(fileInput.files)) {
              const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
              const mimeOk = !file.type || allowedMime.has(file.type);
              if (!allowedExt.has(ext) || !mimeOk) {
                showToast(
                  `Format file "${file.name}" tidak didukung. Gunakan PDF, JPG, JPEG, atau PNG.`,
                );
                fileInput.focus();
                return;
              }
              if (file.size > 5 * 1024 * 1024) {
                showToast(`Ukuran file "${file.name}" melebihi batas maksimal 5 MB.`);
                fileInput.focus();
                return;
              }
            }
          }
        }
        if (pendingSubmissions.has(form)) return;
        pendingSubmissions.add(form);
        const type =
          form.id === 'formHki' || form.id === 'formRekomendasi'
            ? 'HKI'
            : form.id === 'formCobrand'
              ? 'Co-Branding'
              : 'TAKON';
        const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        submitButton?.setAttribute('disabled', 'disabled');
        try {
          const submission = await createSubmission(new FormData(form), type);
          form.reset();
          if (type === 'TAKON') {
            const noticeSelector =
              form.id === 'complaintForm' ? '#complaintNotice' : '#takonNotice';
            const notice = page.querySelector<HTMLElement>(noticeSelector);
            if (notice)
              notice.textContent =
                form.id === 'complaintForm'
                  ? `Pengaduan berhasil dikirim dengan kode ${submission.reference}.`
                  : `Pertanyaan tercatat dengan kode ${submission.reference}.`;
            showToast(
              form.id === 'complaintForm'
                ? `Pengaduan terkirim (${submission.reference}).`
                : 'Pertanyaan berhasil dikirim ke server.',
            );
          } else {
            const modal = page.querySelector<HTMLElement>('#confirmModal');
            const confirmText = page.querySelector<HTMLElement>('#confirmText');
            const referenceCode = page.querySelector<HTMLElement>('#referenceCode');
            if (confirmText)
              confirmText.textContent = `Pengajuan ${type} atas nama ${submission.title ?? 'pemohon'} berhasil tersimpan di server.`;
            if (referenceCode) referenceCode.textContent = submission.reference;
            if (modal) {
              modal.classList.add('open');
              document.body.style.overflow = 'hidden';
            } else {
              showToast(`Pengajuan berhasil dikirim. Kode referensi: ${submission.reference}`);
            }
          }
        } catch (error) {
          showToast(
            apiErrorMessage(
              error,
              'Pengajuan tidak dapat dikirim. Periksa koneksi lalu coba lagi.',
            ),
          );
        } finally {
          pendingSubmissions.delete(form);
          submitButton?.removeAttribute('disabled');
        }
        return;
      }

      if (form.id === 'trackForm') {
        const query = form.querySelector<HTMLInputElement>('#trackQuery')?.value.trim() ?? '';
        try {
          renderTrackingResults(query, await trackSubmissions(query));
        } catch (error) {
          showToast(apiErrorMessage(error, 'Status pengajuan tidak dapat dimuat. Coba lagi.'));
        }
        return;
      }

      if (form.id === 'bimtekEventForm') {
        const values = new FormData(form);
        const id = Number(values.get('eventId')) || undefined;
        const startsAt = String(values.get('starts_at') ?? '');
        const endsAt = String(values.get('ends_at') ?? '');
        const capacity = String(values.get('capacity') ?? '');
        try {
          const startDate = new Date(startsAt);
          const endDate = endsAt ? new Date(endsAt) : null;
          if (Number.isNaN(startDate.valueOf()) || (endDate && Number.isNaN(endDate.valueOf()))) {
            showToast('Periksa kembali waktu kegiatan.');
            return;
          }
          const payload: Omit<BimtekEvent, 'id'> = {
            title: String(values.get('title') ?? '').trim(),
            description: String(values.get('description') ?? '').trim(),
            starts_at: startDate.toISOString(),
            ends_at: endDate?.toISOString() ?? null,
            location: String(values.get('location') ?? '').trim(),
            capacity: capacity ? Number(capacity) : null,
            requirements: String(values.get('requirements') ?? '').trim() || null,
            is_published: values.get('is_published') === 'on',
          };
          await saveBimtekEvent(payload, id);
          await refreshAdminData();
          const resetForm = page.querySelector<HTMLFormElement>('#bimtekEventForm');
          resetForm?.reset();
          showToast('Jadwal BIMTEK berhasil disimpan.');
        } catch (error) {
          showToast(apiErrorMessage(error, 'Jadwal BIMTEK tidak dapat disimpan.'));
        }
        return;
      }

      const userInput = document.querySelector<HTMLInputElement>('#loginUser');
      const passwordInput = document.querySelector<HTMLInputElement>('#loginPassword');
      const submitButton = document.querySelector<HTMLButtonElement>(
        '#loginForm button[type="submit"]',
      );
      const usernameOrEmail = userInput?.value.trim() ?? '';
      const password = passwordInput?.value ?? '';

      if (!usernameOrEmail || !password) {
        showToast('Masukkan email atau username dan kata sandi.');
        return;
      }

      submitButton?.setAttribute('disabled', 'disabled');
      try {
        const user = await login({ usernameOrEmail, password });
        if (!user.roles.includes(AUTHORITATIVE_ROLE)) {
          await logout().catch(() => undefined);
          showToast('Akun ini tidak memiliki akses ke dashboard pengelola.');
          return;
        }
        await refreshAdminData();
        openStaffDashboard(user);
      } catch (error) {
        const fieldErrors = getValidationErrors(error);
        const message = fieldErrors.usernameOrEmail?.[0] ?? fieldErrors.password?.[0];
        showToast(message ?? 'Tidak dapat menghubungi server. Periksa koneksi lalu coba lagi.');
      } finally {
        submitButton?.removeAttribute('disabled');
      }
    };

    const handleLogout = async () => {
      sessionStorage.removeItem('jogjaIpAdminSession');
      window.jogjaIpSetBackendData?.([], []);
      adminEvents = [];
      try {
        await logout();
      } catch (error) {
        showToast(apiErrorMessage(error, 'Sesi di server belum dapat ditutup. Periksa koneksi.'));
      }
    };

    const handleAdminAction = async (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const exportButton = event.target.closest<HTMLButtonElement>('[data-export-register]');
      if (exportButton) {
        event.preventDefault();
        event.stopPropagation();
        exportButton.disabled = true;
        try {
          await exportAdminSubmissions();
          showToast('Register CSV berhasil diekspor.');
        } catch (error) {
          showToast(apiErrorMessage(error, 'Register tidak dapat diekspor.'));
        } finally {
          exportButton.disabled = false;
        }
        return;
      }
      const saveButton = event.target.closest<HTMLButtonElement>('[data-save-ref]');
      if (saveButton) {
        event.preventDefault();
        event.stopPropagation();
        const reference = saveButton.dataset.saveRef;
        const submission = window
          .jogjaIpGetBackendData?.()
          .applications.find((item) => item.reference === reference);
        const status = Array.from(
          page.querySelectorAll<HTMLSelectElement>('[data-status-ref]'),
        ).find((element) => element.dataset.statusRef === reference)?.value;
        const note =
          Array.from(page.querySelectorAll<HTMLTextAreaElement>('[data-note-ref]'))
            .find((element) => element.dataset.noteRef === reference)
            ?.value.trim() ?? '';
        if (!submission || !status) {
          showToast('Data pengajuan tidak tersedia. Muat ulang dashboard.');
          return;
        }
        saveButton.disabled = true;
        try {
          await updateSubmissionStatus(submission.id, status, note);
          await refreshAdminData();
          showToast('Perubahan status berhasil disimpan ke server.');
        } catch (error) {
          showToast(apiErrorMessage(error, 'Perubahan status tidak dapat disimpan.'));
        } finally {
          saveButton.disabled = false;
        }
        return;
      }

      const editButton = event.target.closest<HTMLButtonElement>('[data-event-edit]');
      if (editButton) {
        const item = adminEvents.find((entry) => entry.id === Number(editButton.dataset.eventEdit));
        const form = page.querySelector<HTMLFormElement>('#bimtekEventForm');
        if (!item || !form) return;
        const setValue = (name: string, value: string) => {
          const field = form.elements.namedItem(name);
          if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
            field.value = value;
        };
        setValue('eventId', String(item.id));
        setValue('title', item.title);
        setValue('description', item.description);
        setValue('starts_at', localDateTime(item.starts_at));
        setValue('ends_at', localDateTime(item.ends_at));
        setValue('location', item.location);
        setValue('capacity', item.capacity ? String(item.capacity) : '');
        setValue('requirements', item.requirements ?? '');
        const published = form.elements.namedItem('is_published');
        if (published instanceof HTMLInputElement) published.checked = item.is_published;
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const deleteButton = event.target.closest<HTMLButtonElement>('[data-event-delete]');
      if (deleteButton) {
        const id = Number(deleteButton.dataset.eventDelete);
        if (!Number.isInteger(id) || !window.confirm('Hapus jadwal BIMTEK ini?')) return;
        deleteButton.disabled = true;
        try {
          await deleteBimtekEvent(id);
          await refreshAdminData();
          showToast('Jadwal BIMTEK berhasil dihapus.');
        } catch (error) {
          showToast(apiErrorMessage(error, 'Jadwal BIMTEK tidak dapat dihapus.'));
        } finally {
          deleteButton.disabled = false;
        }
      }
    };

    const handleQuestionStatus = async (event: Event) => {
      if (
        !(event.target instanceof HTMLSelectElement) ||
        !event.target.matches('[data-question-state]')
      )
        return;
      const id = Number(event.target.dataset.questionState);
      if (!Number.isInteger(id)) return;
      event.stopPropagation();
      try {
        await updateQuestionStatus(id, event.target.value);
        await refreshAdminData();
        showToast('Tindak lanjut pertanyaan berhasil diperbarui.');
      } catch (error) {
        showToast(apiErrorMessage(error, 'Status pertanyaan tidak dapat diperbarui.'));
      }
    };

    // Attach form & admin listeners immediately (do NOT wait for /legacy/app.js script.onload)
    // so form submissions can never race into a native browser HTML reload.
    document.addEventListener('submit', handleSubmit, true);
    document.addEventListener('click', handleAdminAction, true);
    document.addEventListener('change', handleQuestionStatus, true);
    adminLogoutEl = page.querySelector<HTMLButtonElement>('#adminLogout');
    adminLogoutEl?.addEventListener('click', handleLogout);

    // Fetch public BIMTEK events ONLY when #bimtek-kalender is actually present on the active page
    if (page.querySelector('#bimtek-kalender')) {
      fetchBimtekEvents()
        .then((events) => {
          if (!disposed) renderPublicEvents(events);
        })
        .catch(() => {
          if (disposed) return;
          const container = page.querySelector<HTMLElement>('#bimtek-kalender .flow-state');
          if (container)
            container.textContent =
              'Jadwal BIMTEK tidak dapat dimuat. Periksa koneksi lalu coba lagi.';
        });
    }

    const onLegacyAppReady = () => {
      if (disposed) return;
      window.jogjaIpSetBackendData?.([], []);
      window.dispatchEvent(new Event('jogja-ip:refresh-admin'));
      const authNote = page.querySelector<HTMLElement>('#authNote');
      const loginFootnote = page.querySelector<HTMLElement>('.login-footnote');
      if (authNote) authNote.textContent = 'Gunakan akun administrator yang terdaftar.';
      if (loginFootnote)
        loginFootnote.textContent = 'Autentikasi dilakukan melalui server JOGJA IP.';

      if (sessionStorage.getItem('jogjaIpAdminSession')) {
        fetchCurrentUser()
          .then(async (user) => {
            if (disposed) return;
            if (user?.roles.includes(AUTHORITATIVE_ROLE)) {
              sessionStorage.setItem('jogjaIpAdminSession', JSON.stringify(user));
              await refreshAdminData();
            } else {
              sessionStorage.removeItem('jogjaIpAdminSession');
              window.jogjaIpSetBackendData?.([], []);
            }
          })
          .catch(() => {
            if (disposed) return;
            sessionStorage.removeItem('jogjaIpAdminSession');
            window.jogjaIpSetBackendData?.([], []);
            setConnectionState('Tidak dapat memuat data admin. Periksa koneksi server.', false);
          });
      }

      refreshTimer = window.setInterval(() => {
        const hasAdminSession = Boolean(sessionStorage.getItem('jogjaIpAdminSession'));
        const dashboardIsOpen = page.querySelector('#adminDashboard')?.classList.contains('open');
        if (hasAdminSession && dashboardIsOpen) {
          refreshAdminData().catch(() =>
            setConnectionState('Tidak dapat memuat data terbaru. Periksa koneksi server.', false),
          );
        }
      }, 30_000);

      if (openLogin) {
        const modal = document.querySelector<HTMLElement>('#loginModal');
        modal?.classList.add('open');
        document.body.style.overflow = 'hidden';
        document.querySelector<HTMLInputElement>('#loginUser')?.focus();
      }
    };

    let pendingScriptEl: HTMLScriptElement | null = null;
    if (typeof window.jogjaIpInitApp === 'function') {
      window.jogjaIpInitApp();
      onLegacyAppReady();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[data-jogja-app="true"]',
      );
      if (existingScript) {
        pendingScriptEl = existingScript;
        existingScript.addEventListener('load', onLegacyAppReady, { once: true });
      } else {
        const script = document.createElement('script');
        script.src = '/legacy/app.js';
        script.async = true;
        script.dataset.jogjaApp = 'true';
        pendingScriptEl = script;
        script.addEventListener('load', onLegacyAppReady, { once: true });
        document.body.append(script);
      }
    }

    return () => {
      disposed = true;
      activeTimers.forEach((id) => window.clearTimeout(id));
      activeTimers.clear();
      activeRafIds.forEach((id) => window.cancelAnimationFrame(id));
      activeRafIds.clear();
      revealObserver?.disconnect();
      revealObserver = null;
      counterObserver?.disconnect();
      counterObserver = null;
      window.jogjaIpCleanupApp?.();
      window.jogjaIpDestroyMap?.();
      destroyKikMap?.();
      document.documentElement.classList.remove('nav-drawer-open');
      document.body.classList.remove('nav-drawer-open');
      document.querySelector('.nav-backdrop')?.classList.remove('is-open');
      pendingScriptEl?.removeEventListener('load', onLegacyAppReady);
      page.removeEventListener('click', handleInternalNavigation);
      page.removeEventListener('pointerenter', handleNavPrefetch, true);
      page.removeEventListener('focusin', handleNavPrefetch, true);
      document.removeEventListener('submit', handleSubmit, true);
      document.removeEventListener('click', handleAdminAction, true);
      document.removeEventListener('change', handleQuestionStatus, true);
      adminLogoutEl?.removeEventListener('click', handleLogout);
      if (refreshTimer !== undefined) window.clearInterval(refreshTimer);
      window.jogjaIpSetBackendData?.([], []);
    };
  }, [html, beforeMain, afterMain, openLogin, pathname, router]);

  return (
    <div className="page-transition-stage" ref={pageRef}>
      <div className="legacy-shell-fragment" dangerouslySetInnerHTML={headerHtml} />
      {mainHtml !== null ? (
        <main key={pathname} dangerouslySetInnerHTML={mainHtml} />
      ) : (
        <main key={pathname}>{children}</main>
      )}
      <div className="legacy-shell-fragment" dangerouslySetInnerHTML={footerHtml} />
    </div>
  );
}
