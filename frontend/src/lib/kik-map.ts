import { fetchPublicKikEntries, type KikEntry } from '@/services/api/workflows';

type DiyRegion = {
  code: string;
  name: string;
  lng: number;
  lat: number;
  hki: string;
  cobranding: string;
  zoom: number;
};

const DIY_REGIONS: DiyRegion[] = [
  {
    code: '3401',
    name: 'Kabupaten Kulon Progo',
    lng: 110.15305,
    lat: -7.86474,
    hki: '302',
    cobranding: '171',
    zoom: 11.4,
  },
  {
    code: '3402',
    name: 'Kabupaten Bantul',
    lng: 110.32471,
    lat: -7.89331,
    hki: '1.630',
    cobranding: '341',
    zoom: 11.4,
  },
  {
    code: '3403',
    name: 'Kabupaten Gunungkidul',
    lng: 110.52109,
    lat: -7.97628,
    hki: '219',
    cobranding: '57',
    zoom: 11.2,
  },
  {
    code: '3404',
    name: 'Kabupaten Sleman',
    lng: 110.39063,
    lat: -7.69874,
    hki: '2.031',
    cobranding: '533',
    zoom: 11.4,
  },
  {
    code: '3471',
    name: 'Kota Yogyakarta',
    lng: 110.36453,
    lat: -7.8008,
    hki: '1.558',
    cobranding: '404',
    zoom: 12.6,
  },
];

const DIY_VIEW = { center: [110.35, -7.83] as [number, number], zoom: 9.6 };

const DEFAULT_MAP_STYLE = {
  version: 8 as const,
  sources: {
    osm: {
      type: 'raster' as const,
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
    },
  },
  layers: [{ id: 'osm-standard', type: 'raster' as const, source: 'osm' }],
};

const ESRI_STREET_FALLBACK_STYLE = {
  version: 8 as const,
  sources: {
    esriStreet: {
      type: 'raster' as const,
      tiles: [
        'https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      attribution: 'Tiles © Esri',
    },
  },
  layers: [{ id: 'esri-world-street', type: 'raster' as const, source: 'esriStreet' }],
};
const SATELLITE_MAP_STYLE = {
  version: 8 as const,
  sources: {
    imagery: {
      type: 'raster' as const,
      tiles: [
        'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      attribution: 'Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community',
    },
    labels: {
      type: 'raster' as const,
      tiles: [
        'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      attribution: 'Labels and boundaries © Esri',
    },
  },
  layers: [
    { id: 'world-imagery', type: 'raster' as const, source: 'imagery' },
    { id: 'imagery-labels', type: 'raster' as const, source: 'labels' },
  ],
};

const REGION_PIN_SVG =
  '<svg class="diy-marker-pin" viewBox="0 0 32 40" width="32" height="40" fill="none" aria-hidden="true"><path d="M16 1.5C8.544 1.5 2.5 7.544 2.5 15c0 9.6 11.4 21.4 12.82 22.84a.96.96 0 0 0 1.36 0C18.1 36.4 29.5 24.6 29.5 15 29.5 7.544 23.456 1.5 16 1.5Z" fill="#10204a" stroke="#c58a3b" stroke-width="2.2"/><circle cx="16" cy="14.5" r="5" fill="#fdf8ef"/></svg>';

const KIK_PIN_SVG =
  '<svg class="diy-marker-pin" viewBox="0 0 28 36" width="26" height="34" fill="none" aria-hidden="true"><path d="M14 1.5C7.4 1.5 2 6.9 2 13.5c0 8.5 10.1 19 11.35 20.3a.9.9 0 0 0 1.3 0C15.9 32.5 26 22 26 13.5 26 6.9 20.6 1.5 14 1.5Z" fill="#c58a3b" stroke="#10204a" stroke-width="2"/><circle cx="14" cy="13" r="4.3" fill="#fdf8ef"/></svg>';

function escapeHtml(value: string): string {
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

function normalizeRegency(value: string): string {
  const lower = value.toLowerCase().trim();
  if (lower.includes('kulon')) return 'Kabupaten Kulon Progo';
  if (lower.includes('bantul')) return 'Kabupaten Bantul';
  if (lower.includes('gunung')) return 'Kabupaten Gunungkidul';
  if (lower.includes('sleman')) return 'Kabupaten Sleman';
  if (lower.includes('yogyakarta') || lower.includes('jogja')) return 'Kota Yogyakarta';
  return value.trim();
}

function matchesKikCategory(entry: KikEntry, selectedCategory: string, mode: string): boolean {
  if (!selectedCategory || selectedCategory === 'all') return true;
  if (mode === 'sebaran') {
    return selectedCategory === 'kik';
  }
  const cat = `${entry.category} ${entry.sub_category}`.toLowerCase();
  if (selectedCategory === 'ebt') {
    return cat.includes('ebt') || cat.includes('ekspresi') || cat.includes('budaya');
  }
  if (selectedCategory === 'pt') {
    return cat.includes('pt') || cat.includes('pengetahuan');
  }
  if (selectedCategory === 'sdg') {
    return cat.includes('sdg') || cat.includes('sumber daya') || cat.includes('genetik');
  }
  if (selectedCategory === 'indikasi-asal') {
    return cat.includes('indikasi') || cat.includes('asal');
  }
  return true;
}

function parseKikCoords(entry: KikEntry): [number, number] | null {
  if (!entry.latitude || !entry.longitude) return null;
  const lat = Number(entry.latitude);
  const lng = Number(entry.longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -9.0 || lat > -7.0 || lng < 109.0 || lng > 112.0) return null;
  return [lng, lat];
}

function truncateText(value: string, maxLength: number): string {
  const clean = value.trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength - 1).trimEnd()}…`;
}

export function mountKikMap(page: HTMLElement): () => void {
  const kikMapEl = page.querySelector<HTMLElement>('#kikMap');
  if (!kikMapEl) return () => {};

  const mapMode = kikMapEl.dataset.mapMode ?? 'kik';
  const catSelect = page.querySelector<HTMLSelectElement>('#kikCategory');
  const regionSelect = page.querySelector<HTMLSelectElement>('#kikRegion');
  const stateEl = page.querySelector<HTMLElement>('#kikState');
  const styleButtons = Array.from(page.querySelectorAll<HTMLButtonElement>('.map-style-button'));

  const regionViews: Record<string, { center: [number, number]; zoom: number }> = {
    'Semua wilayah DIY': DIY_VIEW,
  };
  DIY_REGIONS.forEach((region) => {
    regionViews[region.name] = { center: [region.lng, region.lat], zoom: region.zoom };
  });

  let disposed = false;
  let mapInstance: import('maplibre-gl').Map | null = null;
  let maplibreModule: typeof import('maplibre-gl') | null = null;
  let activePopup: import('maplibre-gl').Popup | null = null;
  let kikMarkers: import('maplibre-gl').Marker[] = [];
  let activeHideTimer: number | undefined;
  let flyPopupTimer: number | undefined;
  let mapObserver: IntersectionObserver | null = null;
  let mapInitStarted = false;
  let pendingRegionSelection: DiyRegion | null = null;
  let kikEntries: KikEntry[] = [];
  let kikApiStatus: 'loading' | 'loaded' | 'empty' | 'fallback' = 'loading';
  const cleanupListeners: Array<() => void> = [];

  const getFilteredKik = (): KikEntry[] => {
    const selectedCategory = catSelect?.value ?? 'all';
    const selectedRegion = regionSelect?.value ?? 'Semua wilayah DIY';
    return kikEntries.filter((entry) => {
      if (!matchesKikCategory(entry, selectedCategory, mapMode)) return false;
      if (selectedRegion !== 'Semua wilayah DIY') {
        return normalizeRegency(entry.regency) === selectedRegion;
      }
      return true;
    });
  };

  const countKikByRegion = (regionName: string): number => {
    const selectedCategory = catSelect?.value ?? 'all';
    return kikEntries.filter(
      (entry) =>
        normalizeRegency(entry.regency) === regionName &&
        matchesKikCategory(entry, selectedCategory, mapMode),
    ).length;
  };

  const cancelHide = () => {
    if (activeHideTimer !== undefined) {
      window.clearTimeout(activeHideTimer);
      activeHideTimer = undefined;
    }
  };

  const hideActivePopup = (immediate = false) => {
    cancelHide();
    if (!activePopup) return;
    const popupToClose = activePopup;
    const el = popupToClose.getElement();
    if (immediate || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      popupToClose.remove();
      if (activePopup === popupToClose) activePopup = null;
      return;
    }
    el.classList.remove('is-visible');
    activeHideTimer = window.setTimeout(() => {
      popupToClose.remove();
      if (activePopup === popupToClose) activePopup = null;
      activeHideTimer = undefined;
    }, 220);
  };

  const scheduleHide = () => {
    cancelHide();
    activeHideTimer = window.setTimeout(() => hideActivePopup(false), 160);
  };

  const isTouchViewport = () =>
    window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;

  const openPopupAt = (lngLat: [number, number], popupHtml: string) => {
    if (disposed || !mapInstance || !maplibreModule) return;
    cancelHide();
    if (activePopup) activePopup.remove();

    const touchMode = isTouchViewport();
    const point = mapInstance.project(lngLat);
    const rect = kikMapEl.getBoundingClientRect();
    const edgeThreshold = Math.min(135, rect.width * 0.36);
    const nearTop = point.y < 200;
    const nearLeft = point.x < edgeThreshold;
    const nearRight = point.x > rect.width - edgeThreshold;
    let anchor: 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' =
      nearTop ? 'top' : 'bottom';
    if (nearLeft) anchor = nearTop ? 'top-left' : 'bottom-left';
    else if (nearRight) anchor = nearTop ? 'top-right' : 'bottom-right';

    const offset: [number, number] = nearTop ? [0, 8] : [0, -42];
    const maxWidth = window.innerWidth <= 420 ? '230px' : '270px';

    const popup = new maplibreModule.Popup({
      closeButton: touchMode,
      closeOnClick: false,
      anchor,
      offset,
      className: 'diy-map-popup',
      maxWidth,
    })
      .setLngLat(lngLat)
      .setHTML(popupHtml)
      .addTo(mapInstance);

    activePopup = popup;
    const popupEl = popup.getElement();
    if (popupEl) {
      if (!touchMode) {
        popupEl.addEventListener('mouseenter', cancelHide);
        popupEl.addEventListener('mouseleave', scheduleHide);
      }
      window.requestAnimationFrame(() => popupEl.classList.add('is-visible'));
    }
  };

  const showRegionPopup = (region: DiyRegion) => {
    const kikCount = countKikByRegion(region.name);
    const kikStatHtml =
      kikApiStatus === 'loaded'
        ? `<div><span>Data KIK</span><strong>${kikCount}</strong></div>`
        : '';
    const popupHtml = `<div class="diy-popup-card">
      <span class="diy-popup-kicker">DAERAH ISTIMEWA YOGYAKARTA</span>
      <h4>${escapeHtml(region.name)}</h4>
      <div class="diy-popup-stats">
        <div><span>Jumlah HKI</span><strong>${escapeHtml(region.hki)}</strong></div>
        <div><span>Co-Branding</span><strong>${escapeHtml(region.cobranding)}</strong></div>
        ${kikStatHtml}
      </div>
      <a class="diy-popup-detail" href="/data/hki?kab=${encodeURIComponent(region.code)}">Detail <svg class="flow-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/></svg></a>
    </div>`;
    openPopupAt([region.lng, region.lat], popupHtml);
  };

  const showKikPopup = (entry: KikEntry, lngLat: [number, number]) => {
    const locationParts = [entry.village, entry.district, entry.regency].filter(Boolean);
    const popupHtml = `<div class="diy-popup-card">
      <span class="diy-popup-kicker">${escapeHtml(entry.category)} · ${escapeHtml(entry.id_kik)}</span>
      <h4>${escapeHtml(entry.name)}</h4>
      <p style="margin:4px 0 6px;font-size:12px;color:#5d6679">${escapeHtml(locationParts.join(', '))}</p>
      ${entry.description ? `<p style="margin:0 0 8px;font-size:12px;line-height:1.45;color:#1f2a44">${escapeHtml(truncateText(entry.description, 130))}</p>` : ''}
      <div class="diy-popup-stats">
        <div><span>Komunitas</span><strong>${escapeHtml(entry.community || 'Masyarakat DIY')}</strong></div>
        <div><span>Status</span><strong>${escapeHtml(entry.status)}</strong></div>
      </div>
    </div>`;
    openPopupAt(lngLat, popupHtml);
  };

  const renderKikListPreview = (filtered: KikEntry[]) => {
    if (!stateEl || !stateEl.parentElement) return;
    let listEl = stateEl.parentElement.querySelector<HTMLElement>('#kikApiPreview');
    if (kikApiStatus !== 'loaded' || filtered.length === 0) {
      listEl?.remove();
      return;
    }
    if (!listEl) {
      listEl = document.createElement('div');
      listEl.id = 'kikApiPreview';
      listEl.style.marginTop = '12px';
      listEl.style.display = 'grid';
      listEl.style.gap = '8px';
      stateEl.insertAdjacentElement('afterend', listEl);
    }
    const items = filtered.slice(0, 5);
    listEl.innerHTML = items
      .map(
        (entry) => `
        <button
          type="button"
          data-kik-entry-id="${entry.id}"
          class="flow-state"
          style="text-align:left;cursor:pointer;width:100%;margin:0;padding:10px 12px;border:1px solid rgba(16,32,74,0.12);background:#fff"
        >
          <strong style="display:block;color:#10204a;font-size:13px">${escapeHtml(entry.name)}</strong>
          <span style="display:block;font-size:11.5px;color:#5d6679;margin-top:2px">${escapeHtml(entry.category)} · ${escapeHtml(entry.regency)}</span>
        </button>
      `,
      )
      .join('');

    listEl.querySelectorAll<HTMLButtonElement>('[data-kik-entry-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = filtered.find((item) => item.id === Number(btn.dataset.kikEntryId));
        if (!entry || !mapInstance) return;
        const coords = parseKikCoords(entry);
        const fallbackRegion = DIY_REGIONS.find(
          (r) => r.name === normalizeRegency(entry.regency),
        );
        const targetLngLat: [number, number] = coords ?? [
          fallbackRegion?.lng ?? DIY_VIEW.center[0],
          fallbackRegion?.lat ?? DIY_VIEW.center[1],
        ];
        mapInstance.flyTo({
          center: targetLngLat,
          zoom: coords ? 13.2 : (fallbackRegion?.zoom ?? 11.4),
          duration: 850,
          essential: true,
        });
        if (flyPopupTimer !== undefined) window.clearTimeout(flyPopupTimer);
        flyPopupTimer = window.setTimeout(() => {
          flyPopupTimer = undefined;
          showKikPopup(entry, targetLngLat);
        }, 420);
      });
    });
  };

  const renderKikMarkers = () => {
    kikMarkers.forEach((marker) => marker.remove());
    kikMarkers = [];
    if (disposed || !mapInstance || !maplibreModule || kikApiStatus !== 'loaded') return;

    const filtered = getFilteredKik();
    filtered.forEach((entry) => {
      const coords = parseKikCoords(entry);
      if (!coords || !mapInstance || !maplibreModule) return;

      const markerEl = document.createElement('button');
      markerEl.type = 'button';
      markerEl.className = 'diy-map-marker';
      markerEl.setAttribute('aria-label', `KIK ${entry.name} (${entry.category}, ${entry.regency})`);
      markerEl.innerHTML = KIK_PIN_SVG;
      markerEl.addEventListener('mouseenter', () => {
        if (!isTouchViewport()) showKikPopup(entry, coords);
      });
      markerEl.addEventListener('mouseleave', () => {
        if (!isTouchViewport()) scheduleHide();
      });
      markerEl.addEventListener('focus', () => showKikPopup(entry, coords));
      markerEl.addEventListener('click', (event) => {
        event.stopPropagation();
        showKikPopup(entry, coords);
      });

      const marker = new maplibreModule.Marker({ element: markerEl, anchor: 'bottom' })
        .setLngLat(coords)
        .addTo(mapInstance);
      kikMarkers.push(marker);
    });
  };

  const updateFilterState = () => {
    if (!stateEl || !catSelect || !regionSelect) return;
    const selectedRegion = DIY_REGIONS.find((r) => r.name === regionSelect.value);
    const catLabel = catSelect.options[catSelect.selectedIndex]?.text ?? 'Semua kategori';
    const filteredKik = getFilteredKik();

    if (kikApiStatus === 'loaded') {
      if (selectedRegion) {
        stateEl.textContent =
          mapMode === 'sebaran'
            ? `Wilayah dipilih: ${selectedRegion.name} (${catLabel}) · HKI: ${selectedRegion.hki} · Co-Branding: ${selectedRegion.cobranding} · KIK terverifikasi: ${filteredKik.length}.`
            : `Wilayah dipilih: ${selectedRegion.name} (${catLabel}) · Menampilkan ${filteredKik.length} data KIK publik terverifikasi.`;
      } else {
        stateEl.textContent =
          mapMode === 'sebaran'
            ? `Filter dipilih: ${catLabel} · Menampilkan 5 wilayah DIY dan ${filteredKik.length} entri KIK publik terverifikasi.`
            : `Filter dipilih: ${catLabel} · ${regionSelect.options[regionSelect.selectedIndex]?.text ?? 'Semua wilayah DIY'}. Ditemukan ${filteredKik.length} entri KIK publik terverifikasi.`;
      }
    } else if (selectedRegion) {
      stateEl.textContent = `Wilayah dipilih: ${selectedRegion.name} (${catLabel}) · HKI: ${selectedRegion.hki} · Co-Branding: ${selectedRegion.cobranding}.`;
    } else {
      const fallbackSuffix =
        kikApiStatus === 'fallback' || kikApiStatus === 'empty'
          ? ' Menampilkan data wilayah DIY sebagai tampilan bawaan.'
          : '';
      stateEl.textContent = `Filter dipilih: ${catLabel} · ${regionSelect.options[regionSelect.selectedIndex]?.text ?? 'Semua wilayah DIY'}. Menampilkan 5 wilayah kabupaten/kota DIY.${fallbackSuffix}`;
    }

    renderKikMarkers();
    renderKikListPreview(filteredKik);
  };

  const onCategoryChange = () => {
    updateFilterState();
  };

  const flyToRegionAndOpenPopup = (region: DiyRegion) => {
    if (disposed || !mapInstance) return;
    if (flyPopupTimer !== undefined) {
      window.clearTimeout(flyPopupTimer);
      flyPopupTimer = undefined;
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let popupOpened = false;
    const openOnce = () => {
      if (disposed || popupOpened) return;
      popupOpened = true;
      if (flyPopupTimer !== undefined) {
        window.clearTimeout(flyPopupTimer);
        flyPopupTimer = undefined;
      }
      showRegionPopup(region);
    };

    mapInstance.once('moveend', openOnce);
    mapInstance.flyTo({
      center: [region.lng, region.lat],
      zoom: region.zoom,
      duration: reducedMotion ? 0 : 900,
      curve: 1.35,
      essential: true,
    });
    flyPopupTimer = window.setTimeout(openOnce, reducedMotion ? 60 : 960);
  };

  const onRegionChange = () => {
    updateFilterState();
    if (disposed || !regionSelect) return;
    if (flyPopupTimer !== undefined) {
      window.clearTimeout(flyPopupTimer);
      flyPopupTimer = undefined;
    }
    const selected = DIY_REGIONS.find((r) => r.name === regionSelect.value) ?? null;
    if (!mapInstance) {
      pendingRegionSelection = selected;
      if (selected) initMap();
      return;
    }
    if (selected) {
      flyToRegionAndOpenPopup(selected);
    } else {
      const view = regionViews[regionSelect.value] ?? DIY_VIEW;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      mapInstance.flyTo({
        center: view.center,
        zoom: view.zoom,
        duration: reducedMotion ? 0 : 850,
        curve: 1.35,
        essential: true,
      });
      hideActivePopup(false);
    }
  };

  catSelect?.addEventListener('change', onCategoryChange);
  regionSelect?.addEventListener('change', onRegionChange);
  cleanupListeners.push(() => {
    catSelect?.removeEventListener('change', onCategoryChange);
    regionSelect?.removeEventListener('change', onRegionChange);
  });

  // Load local MapLibre bundle (CSS + JS) and public KIK data in parallel
  const kikDataPromise = fetchPublicKikEntries()
    .then((entries) => {
      if (disposed) return;
      if (Array.isArray(entries) && entries.length > 0) {
        kikEntries = entries;
        kikApiStatus = 'loaded';
      } else {
        kikEntries = [];
        kikApiStatus = 'empty';
      }
      updateFilterState();
    })
    .catch(() => {
      if (disposed) return;
      kikEntries = [];
      kikApiStatus = 'fallback';
      updateFilterState();
    });

  void kikDataPromise;

  const initMap = () => {
    if (disposed || mapInitStarted) return;
    mapInitStarted = true;
    if (mapObserver) {
      mapObserver.disconnect();
      mapObserver = null;
    }

    Promise.all([import('maplibre-gl'), import('maplibre-gl/dist/maplibre-gl.css')])
      .then(([maplibregl]) => {
        if (disposed || !document.body.contains(kikMapEl)) return;
        maplibreModule = maplibregl;
        maplibregl.setWorkerUrl('/legacy/vendor/maplibre/maplibre-gl-worker.mjs');

        const map = new maplibregl.Map({
          container: kikMapEl,
          style: DEFAULT_MAP_STYLE,
          center: DIY_VIEW.center,
          zoom: DIY_VIEW.zoom,
          minZoom: 8.3,
          maxZoom: 18,
          maxBounds: [
            [109.65, -8.35],
            [111.25, -7.3],
          ],
          renderWorldCopies: false,
          attributionControl: {},
        });
        mapInstance = map;

        let isSatelliteMode = false;
        let usedDefaultFallback = false;

        styleButtons.forEach((button) => {
          const onStyleClick = () => {
            const satellite = button.dataset.mapStyle === 'satellite';
            isSatelliteMode = satellite;
            styleButtons.forEach((other) =>
              other.setAttribute('aria-pressed', String(other === button)),
            );
            map.setStyle(
              satellite
                ? SATELLITE_MAP_STYLE
                : usedDefaultFallback
                  ? ESRI_STREET_FALLBACK_STYLE
                  : DEFAULT_MAP_STYLE,
            );
          };
          button.addEventListener('click', onStyleClick);
          cleanupListeners.push(() => button.removeEventListener('click', onStyleClick));
        });

        map.addControl(
          new maplibregl.NavigationControl({ showCompass: true, showZoom: true }),
          'top-right',
        );
        map.addControl(new maplibregl.FullscreenControl(), 'top-right');
        map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }));
        if (
          typeof navigator !== 'undefined' &&
          'geolocation' in navigator &&
          window.isSecureContext
        ) {
          map.addControl(
            new maplibregl.GeolocateControl({
              positionOptions: { enableHighAccuracy: true },
              trackUserLocation: true,
            }),
            'top-right',
          );
        }

        map.on('error', (event) => {
          if (!isSatelliteMode && !usedDefaultFallback && event?.error) {
            usedDefaultFallback = true;
            map.setStyle(ESRI_STREET_FALLBACK_STYLE);
            return;
          }
          if (event?.error && kikMapEl.dataset.mapError !== 'shown') {
            kikMapEl.dataset.mapError = 'shown';
            console.warn('Map tiles unavailable', event.error);
          }
        });

        DIY_REGIONS.forEach((region) => {
          const markerEl = document.createElement('button');
          markerEl.type = 'button';
          markerEl.className = 'diy-map-marker';
          markerEl.setAttribute(
            'aria-label',
            `${region.name}: HKI ${region.hki}, Co-Branding ${region.cobranding}`,
          );
          markerEl.innerHTML = REGION_PIN_SVG;
          markerEl.addEventListener('mouseenter', () => {
            if (!isTouchViewport()) showRegionPopup(region);
          });
          markerEl.addEventListener('mouseleave', () => {
            if (!isTouchViewport()) scheduleHide();
          });
          markerEl.addEventListener('focus', () => showRegionPopup(region));
          markerEl.addEventListener('click', (event) => {
            event.stopPropagation();
            showRegionPopup(region);
          });
          new maplibregl.Marker({ element: markerEl, anchor: 'bottom' })
            .setLngLat([region.lng, region.lat])
            .addTo(map);
        });

        map.on('click', () => hideActivePopup(false));

        const onResize = () => {
          if (!disposed && mapInstance) mapInstance.resize();
        };
        window.addEventListener('resize', onResize);
        cleanupListeners.push(() => window.removeEventListener('resize', onResize));

        // Render any KIK markers that already arrived from the API before map finished loading
        if (kikApiStatus === 'loaded') {
          renderKikMarkers();
        }
        if (pendingRegionSelection) {
          const regionToFocus = pendingRegionSelection;
          pendingRegionSelection = null;
          flyToRegionAndOpenPopup(regionToFocus);
        }
      })
      .catch((error) => {
        if (disposed) return;
        console.error('Map failed to load', error);
        kikMapEl.innerHTML =
          '<div class="map-fallback"><strong>Peta tidak dapat dimuat.</strong><span>Periksa koneksi internet, atau buka wilayah DIY di Google Maps.</span><a href="https://www.google.com/maps/search/?api=1&query=Daerah+Istimewa+Yogyakarta" target="_blank" rel="noopener">Buka Google Maps</a></div>';
      });
  };

  if ('IntersectionObserver' in window) {
    mapObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          initMap();
        }
      },
      { rootMargin: '200px' },
    );
    mapObserver.observe(kikMapEl);
  } else {
    initMap();
  }

  return () => {
    disposed = true;
    if (mapObserver) {
      mapObserver.disconnect();
      mapObserver = null;
    }
    cancelHide();
    if (flyPopupTimer !== undefined) {
      window.clearTimeout(flyPopupTimer);
      flyPopupTimer = undefined;
    }
    cleanupListeners.forEach((fn) => fn());
    cleanupListeners.length = 0;
    kikMarkers.forEach((marker) => marker.remove());
    kikMarkers = [];
    if (activePopup) {
      activePopup.remove();
      activePopup = null;
    }
    if (mapInstance) {
      try {
        mapInstance.remove();
      } catch {
        // Ignore cleanup errors on already-removed map
      }
      mapInstance = null;
    }
  };
}
