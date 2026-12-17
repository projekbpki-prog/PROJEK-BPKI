(() => {
  if (window.jogjaIpCleanupApp) window.jogjaIpCleanupApp();
  const cleanupCallbacks = [];
  window.jogjaIpCleanupApp = () => {
    while (cleanupCallbacks.length) {
      const fn = cleanupCallbacks.pop();
      try {
        fn();
      } catch {}
    }
  };
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const nav = $('#navlinks'),
    menu = $('#menu'),
    drawerClose = $('#drawerClose');
  let navBackdrop = $('.nav-backdrop');
  if (nav && !navBackdrop) {
    navBackdrop = document.createElement('div');
    navBackdrop.className = 'nav-backdrop';
    navBackdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(navBackdrop);
  }
  const setDrawerOpen = (open, { restoreFocus = false } = {}) => {
    if (!nav) return;
    nav.classList.toggle('open', open);
    navBackdrop?.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('nav-drawer-open', open);
    document.body.classList.toggle('nav-drawer-open', open);
    if (menu) {
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      menu.textContent = open ? '×' : '☰';
    }
    if (open) {
      drawerClose?.focus();
    } else if (restoreFocus) {
      menu?.focus();
    }
  };
  if (nav && menu) {
    const onMenuClick = (e) => {
      e.stopPropagation();
      setDrawerOpen(!nav.classList.contains('open'));
    };
    menu.addEventListener('click', onMenuClick);
    cleanupCallbacks.push(() => menu.removeEventListener('click', onMenuClick));
  }
  if (nav && drawerClose) {
    const onDrawerCloseClick = (e) => {
      e.stopPropagation();
      setDrawerOpen(false, { restoreFocus: true });
    };
    drawerClose.addEventListener('click', onDrawerCloseClick);
    cleanupCallbacks.push(() => drawerClose.removeEventListener('click', onDrawerCloseClick));
  }
  const loginTriggers = $$('.nav .login');
  loginTriggers.forEach((btn) => {
    const onLoginTriggerClick = () => {
      if (nav?.classList.contains('open')) setDrawerOpen(false);
    };
    btn.addEventListener('click', onLoginTriggerClick);
    cleanupCallbacks.push(() => btn.removeEventListener('click', onLoginTriggerClick));
  });
  if (navBackdrop) {
    const onBackdropClick = () => setDrawerOpen(false, { restoreFocus: true });
    navBackdrop.addEventListener('click', onBackdropClick);
    cleanupCallbacks.push(() => {
      navBackdrop?.removeEventListener('click', onBackdropClick);
      document.documentElement.classList.remove('nav-drawer-open');
      document.body.classList.remove('nav-drawer-open');
      navBackdrop?.classList.remove('is-open');
    });
  }
  if (nav)
    $$('a', nav).forEach((a) =>
      a.addEventListener('click', () => {
        setDrawerOpen(false);
        $$('details.nav-drop', nav).forEach((d) => {
          d.open = false;
        });
      }),
    );
  if (nav) {
    const drops = $$('details.nav-drop', nav);
    const closeTimers = new WeakMap();
    const dropAnimations = new WeakMap();
    const activeDropTimerIds = new Set();
    const isDesktop = () => window.matchMedia('(min-width: 1081px)').matches;
    const prefersReducedMotion = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resetDropStyles = (drop) => {
      const menuEl = $('.drop-menu', drop);
      if (menuEl) {
        menuEl.style.height = '';
        menuEl.style.opacity = '';
        menuEl.style.overflow = '';
      }
      delete drop.dataset.closing;
      delete drop.dataset.opening;
    };

    const cancelDropAnimation = (drop) => {
      const anim = dropAnimations.get(drop);
      if (anim) {
        anim.cancel();
        dropAnimations.delete(drop);
      }
      resetDropStyles(drop);
    };

    const animateDropClose = (drop) => {
      if (!drop.open) return;
      const menuEl = $('.drop-menu', drop);
      if (isDesktop() || prefersReducedMotion() || !menuEl || typeof menuEl.animate !== 'function') {
        cancelDropAnimation(drop);
        drop.open = false;
        return;
      }
      cancelDropAnimation(drop);
      const startHeight = menuEl.offsetHeight;
      drop.dataset.closing = 'true';
      menuEl.style.overflow = 'hidden';
      const anim = menuEl.animate(
        [
          { height: `${startHeight}px`, opacity: 1 },
          { height: '0px', opacity: 0 },
        ],
        { duration: 220, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
      );
      dropAnimations.set(drop, anim);
      anim.onfinish = () => {
        if (dropAnimations.get(drop) !== anim) return;
        dropAnimations.delete(drop);
        drop.open = false;
        resetDropStyles(drop);
      };
      anim.oncancel = () => {
        if (dropAnimations.get(drop) === anim) dropAnimations.delete(drop);
      };
    };

    const animateDropOpen = (drop) => {
      const menuEl = $('.drop-menu', drop);
      if (isDesktop() || prefersReducedMotion() || !menuEl || typeof menuEl.animate !== 'function') {
        cancelDropAnimation(drop);
        drop.open = true;
        return;
      }
      cancelDropAnimation(drop);
      drop.open = true;
      drop.dataset.opening = 'true';
      const targetHeight = menuEl.scrollHeight;
      menuEl.style.overflow = 'hidden';
      const anim = menuEl.animate(
        [
          { height: '0px', opacity: 0 },
          { height: `${targetHeight}px`, opacity: 1 },
        ],
        { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
      dropAnimations.set(drop, anim);
      $$('a', menuEl).forEach((link, idx) => {
        link.animate(
          [
            { opacity: 0, transform: 'translateY(-4px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 210,
            delay: Math.min(idx, 5) * 18,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'backwards',
          },
        );
      });
      anim.onfinish = () => {
        if (dropAnimations.get(drop) !== anim) return;
        dropAnimations.delete(drop);
        resetDropStyles(drop);
      };
      anim.oncancel = () => {
        if (dropAnimations.get(drop) === anim) dropAnimations.delete(drop);
      };
    };

    const closeAllDrops = (except = null, { immediate = false } = {}) => {
      drops.forEach((d) => {
        if (d === except) return;
        if (immediate || isDesktop()) {
          cancelDropAnimation(d);
          d.open = false;
        } else {
          animateDropClose(d);
        }
      });
    };

    const onResize = () => {
      if (isDesktop() && nav.classList.contains('open')) {
        closeAllDrops(null, { immediate: true });
        setDrawerOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    drops.forEach((drop) => {
      const summary = $('summary', drop);
      drop.addEventListener('mouseenter', () => {
        if (!isDesktop()) return;
        const t = closeTimers.get(drop);
        if (t) {
          clearTimeout(t);
          activeDropTimerIds.delete(t);
          closeTimers.delete(drop);
        }
        closeAllDrops(drop, { immediate: true });
        drop.open = true;
      });
      drop.addEventListener('mouseleave', () => {
        if (!isDesktop()) return;
        const t = setTimeout(() => {
          drop.open = false;
          activeDropTimerIds.delete(t);
          closeTimers.delete(drop);
        }, 140);
        activeDropTimerIds.add(t);
        closeTimers.set(drop, t);
      });
      summary?.addEventListener('click', (e) => {
        e.preventDefault();
        if (isDesktop()) {
          const next = !drop.open;
          closeAllDrops(drop, { immediate: true });
          drop.open = next;
        } else {
          const isClosing = drop.dataset.closing === 'true';
          if (drop.open && !isClosing) {
            animateDropClose(drop);
          } else {
            closeAllDrops(drop);
            animateDropOpen(drop);
          }
        }
      });
    });
    const onDocClick = (e) => {
      if (!nav.contains(e.target) && e.target !== menu) closeAllDrops(null, { immediate: true });
    };
    const onDocKeydown = (e) => {
      if (e.key === 'Escape') {
        closeAllDrops(null, { immediate: true });
        if (nav.classList.contains('open')) {
          setDrawerOpen(false, { restoreFocus: true });
        }
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onDocKeydown);
    cleanupCallbacks.push(() => {
      drops.forEach((d) => cancelDropAnimation(d));
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onDocKeydown);
      activeDropTimerIds.forEach((id) => clearTimeout(id));
      activeDropTimerIds.clear();
    });
  }
  // Interactive zoom controls for Organization Chart on mobile & desktop
  $$('.org-chart-card').forEach((card) => {
    const stage = $('.org-chart-stage', card);
    const label = $('[data-org-zoom-label]', card);
    if (!stage) return;
    let zoom = 100;
    const applyZoom = (next) => {
      zoom = Math.max(100, Math.min(200, next));
      stage.style.width = `${zoom}%`;
      if (label) label.textContent = `${zoom}%`;
    };
    $$('[data-org-zoom]', card).forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.orgZoom;
        if (action === 'in') applyZoom(zoom + 25);
        else if (action === 'out') applyZoom(zoom - 25);
        else applyZoom(100);
      });
    });
  });
  const toast = $('#toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    if (toastTimer) clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      toastTimer = null;
    }, 4200);
  }
  cleanupCallbacks.push(() => {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
  });
  const loginModal = $('#loginModal'),
    loginForm = $('#loginForm'),
    adminDashboard = $('#adminDashboard'),
    loginUser = $('#loginUser'),
    loginPassword = $('#loginPassword');
  function closeModal(id) {
    const m = $('#' + id);
    if (m) m.classList.remove('open');
    document.body.style.overflow = '';
  }
  $$('[data-admin-login]').forEach((b) =>
    b.addEventListener('click', () => {
      if (loginModal) {
        loginModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        loginUser?.focus();
      }
    }),
  );
  $('#closeModal')?.addEventListener('click', () => closeModal('loginModal'));
  $('#closeAdmin')?.addEventListener('click', () => closeModal('adminDashboard'));
  $('#adminLogout')?.addEventListener('click', () => {
    sessionStorage.removeItem('jogjaIpAdminDemo');
    closeModal('adminDashboard');
    showToast('Anda telah keluar dari dashboard admin.');
  });
  $$('[data-close]').forEach((b) => b.addEventListener('click', () => closeModal(b.dataset.close)));
  $$('.modal-backdrop').forEach((m) =>
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m.id);
    }),
  );
  const onEscapeModal = (e) => {
    if (e.key === 'Escape') $$('.modal-backdrop.open').forEach((m) => closeModal(m.id));
  };
  document.addEventListener('keydown', onEscapeModal);
  cleanupCallbacks.push(() => document.removeEventListener('keydown', onEscapeModal));
  const storeKey = 'jogjaIpApplications';
  let backendApplications = null,
    backendQuestions = null;
  function getApplications() {
    if (backendApplications !== null) return backendApplications;
    try {
      return JSON.parse(localStorage.getItem(storeKey) || '[]');
    } catch {
      return [];
    }
  }
  function saveApplications(rows) {
    if (backendApplications !== null) {
      backendApplications = rows;
      return;
    }
    localStorage.setItem(storeKey, JSON.stringify(rows));
  }
  function setBackendData(applications, questions) {
    backendApplications = applications;
    backendQuestions = questions;
  }
  window.jogjaIpSetBackendData = setBackendData;
  window.jogjaIpGetBackendData = () => ({
    applications: backendApplications || [],
    questions: backendQuestions || [],
  });
  function escapeHtml(v) {
    return String(v ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  }
  function refreshStats() {
    const rows = getApplications();
    if ($('#statHki')) $('#statHki').textContent = rows.filter((a) => a.type === 'HKI').length;
    if ($('#statCobrand'))
      $('#statCobrand').textContent = rows.filter((a) => a.type === 'Co-Branding').length;
    if ($('#statTakon')) {
      try {
        $('#statTakon').textContent = JSON.parse(
          localStorage.getItem('jogjaIpQuestions') || '[]',
        ).length;
      } catch {}
    }
  }
  function makeRef(prefix) {
    let code = '';
    do {
      let part = '';
      if (window.crypto?.getRandomValues) {
        const b = new Uint8Array(8);
        crypto.getRandomValues(b);
        part = [...b]
          .map((n) => n.toString(16).padStart(2, '0'))
          .join('')
          .toUpperCase();
      } else part = Math.random().toString(36).slice(2, 10).toUpperCase();
      code = `${prefix}-${new Date().getFullYear()}-${part}`;
    } while (getApplications().some((a) => a.reference === code));
    return code;
  }
  function renderPublicData() {
    const approved = getApplications().filter((a) => ['Disetujui', 'Selesai'].includes(a.status)),
      hkiBox = $('#hkiResults'),
      cbBox = $('#cbResults');
    if (hkiBox) {
      const q = ($('#hkiSearch')?.value || '').trim().toLowerCase(),
        kind = $('#hkiType')?.value || 'Semua jenis',
        area = $('#hkiRegion')?.value || 'Semua wilayah DIY',
        rows = approved.filter(
          (a) =>
            a.type === 'HKI' &&
            (!q || `${a.title} ${a.applicant}`.toLowerCase().includes(q)) &&
            (kind === 'Semua jenis' || a.kind === kind) &&
            (area === 'Semua wilayah DIY' || a.region === area),
        );
      hkiBox.innerHTML = rows.length
        ? rows
            .map(
              (a) =>
                `<article class="flow-card"><span class="flow-index">${escapeHtml(a.kind || 'HKI')}</span><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.region || 'DIY')}</p></article>`,
            )
            .join('')
        : '<div class="flow-state">Belum ada data HKI yang disetujui untuk publikasi. Data pengajuan yang belum disetujui tetap privat.</div>';
    }
    if (cbBox) {
      const q = ($('#cbSearch')?.value || '').trim().toLowerCase(),
        program = $('#cbProgram')?.value || 'Semua program',
        rows = approved.filter(
          (a) =>
            a.type === 'Co-Branding' &&
            (!q || `${a.title} ${a.organization}`.toLowerCase().includes(q)) &&
            (program === 'Semua program' || a.program === program),
        );
      cbBox.innerHTML = rows.length
        ? rows
            .map(
              (a) =>
                `<article class="flow-card"><span class="flow-index">${escapeHtml(a.program || 'CO-BRANDING')}</span><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.category || '')} · ${escapeHtml(a.region || 'DIY')}</p></article>`,
            )
            .join('')
        : '<div class="flow-state">Belum ada data Co-Branding yang disetujui untuk publikasi.</div>';
    }
  }
  ['hkiSearch', 'hkiType', 'hkiRegion', 'cbSearch', 'cbProgram'].forEach((id) => {
    const el = $('#' + id);
    el?.addEventListener('input', renderPublicData);
    el?.addEventListener('change', renderPublicData);
  });
  function showConfirmation(app) {
    const m = $('#confirmModal');
    if (!m) {
      showToast(`Pengajuan diterima. Kode referensi: ${app.reference}`);
      return;
    }
    $('#confirmText').textContent =
      `Pengajuan ${app.type === 'HKI' ? 'HKI' : 'Co-Branding'} atas nama ${app.title} telah tercatat di pratinjau ini.`;
    $('#referenceCode').textContent = app.reference;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function validateDocuments(form) {
    const input = $('input[type=file]', form);
    if (!input) return true;
    const allowed = new Set(['pdf', 'jpg', 'jpeg', 'png']);
    for (const file of input.files) {
      const ext = file.name.split('.').pop().toLowerCase();
      if (!allowed.has(ext)) {
        showToast('Format dokumen harus PDF, JPG, JPEG, atau PNG.');
        input.focus();
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast('Ukuran setiap dokumen maksimal 5 MB.');
        input.focus();
        return false;
      }
    }
    return true;
  }
  function submitApplication(form, type) {
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateDocuments(form)) return;
      const data = {};
      for (const [k, v] of new FormData(form).entries()) {
        if (v instanceof File) {
          if (v.name) (data.documents ||= []).push(v.name);
        } else if (k !== 'consent') data[k] = String(v).trim();
      }
      const submittedAt = new Date().toISOString();
      const app = {
        ...data,
        type,
        reference: makeRef(type === 'HKI' ? 'JIP-HKI' : 'JIP-CB'),
        status: 'Diterima',
        createdAt: submittedAt,
        updatedAt: submittedAt,
        note: 'Pengajuan diterima dan menunggu verifikasi petugas.',
        history: [
          { status: 'Diterima', note: 'Pengajuan diterima pada pratinjau lokal.', at: submittedAt },
        ],
      };
      const rows = getApplications();
      rows.unshift(app);
      try {
        saveApplications(rows);
      } catch {
        showToast('Penyimpanan lokal penuh. Coba kirim ulang tanpa lampiran besar.');
        return;
      }
      refreshStats();
      renderPublicData();
      form.reset();
      showConfirmation(app);
    });
  }
  submitApplication($('#formHki'), 'HKI');
  submitApplication($('#formCobrand'), 'Co-Branding');
  $('#confirmTrack')?.addEventListener('click', () => {
    sessionStorage.setItem('jogjaIpTrackQuery', $('#referenceCode').textContent);
  });
  const trackForm = $('#trackForm'),
    trackResults = $('#trackResults');
  if (trackForm) {
    const qInput = $('#trackQuery');
    if (qInput && sessionStorage.getItem('jogjaIpTrackQuery')) {
      qInput.value = sessionStorage.getItem('jogjaIpTrackQuery');
      sessionStorage.removeItem('jogjaIpTrackQuery');
    }
    trackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = $('#trackQuery').value.trim().toLowerCase(),
        found = getApplications().filter((a) =>
          [a.reference, a.title, a.organization].some((v) =>
            String(v || '')
              .toLowerCase()
              .includes(q),
          ),
        );
      trackResults.innerHTML = '';
      if (!found.length) {
        trackResults.innerHTML =
          '<div class="flow-state">Data tidak ditemukan. Periksa kembali kode referensi atau nama karya/produk.</div>';
        return;
      }
      for (const a of found) {
        const card = document.createElement('article');
        card.className = 'flow-card';
        card.innerHTML = `<span class="flow-index">${a.type === 'HKI' ? 'PENGAJUAN HKI' : 'CO-BRANDING'}</span><h3>${escapeHtml(a.title || 'Pengajuan')}</h3><p>Kode referensi: <strong>${escapeHtml(a.reference)}</strong></p><p>Wilayah: ${escapeHtml(a.region || '—')} · Status: <strong>${escapeHtml(a.status)}</strong></p><p>Pembaruan: ${new Date(a.updatedAt).toLocaleString('id-ID')}</p><div class="flow-state">${escapeHtml(a.note || '')}</div>`;
        trackResults.appendChild(card);
      }
    });
  }
  const takonForm = $('#takonForm');
  takonForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(takonForm).entries());
    try {
      const messages = JSON.parse(localStorage.getItem('jogjaIpQuestions') || '[]');
      messages.unshift({
        ...data,
        id: makeRef('JIP-TAKON'),
        state: 'Baru',
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('jogjaIpQuestions', JSON.stringify(messages));
      refreshStats();
      takonForm.reset();
      $('#takonNotice').textContent =
        'Pertanyaan tersimpan pada pratinjau ini. Untuk penerusan kepada petugas diperlukan backend layanan.';
      showToast('Pertanyaan berhasil dicatat di pratinjau.');
    } catch {
      showToast(
        'Pertanyaan tidak dapat disimpan di browser ini. Coba lagi atau hubungi kanal resmi.',
      );
    }
  });
  const statuses = [
    'Diterima',
    'Menunggu verifikasi',
    'Dalam proses',
    'Perlu perbaikan',
    'Disetujui',
    'Ditolak',
    'Selesai',
  ];
  function getQuestions() {
    if (backendQuestions !== null) return backendQuestions;
    try {
      const q = JSON.parse(localStorage.getItem('jogjaIpQuestions') || '[]');
      return Array.isArray(q) ? q : [];
    } catch {
      return [];
    }
  }
  function formatDate(value) {
    if (!value) return '—';
    const d = new Date(value);
    return Number.isNaN(d.valueOf())
      ? '—'
      : d.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
  }
  function renderQuestionInbox() {
    const box = $('#takonAdminRows');
    if (!box) return;
    const q = ($('#adminQuestionSearch')?.value || '').trim().toLowerCase(),
      questions = getQuestions().filter(
        (item) =>
          !q ||
          `${item.name || ''} ${item.email || ''} ${item.phone || ''} ${item.topic || ''} ${item.message || ''}`
            .toLowerCase()
            .includes(q),
      );
    if (!questions.length) {
      box.innerHTML =
        '<div class="flow-state">' +
        (getQuestions().length
          ? 'Tidak ada pesan yang cocok dengan pencarian.'
          : 'Belum ada pesan TAKON tersimpan di pratinjau ini.') +
        '</div>';
      return;
    }
    box.innerHTML = questions
      .map(
        (item, index) =>
          `<article class="admin-question ${item.state === 'Ditangani' ? 'is-done' : ''}"><div class="admin-question-top"><span class="flow-index">${escapeHtml(item.topic || 'PERTANYAAN')} · ${escapeHtml(item.state || 'Baru')}</span><small>${formatDate(item.createdAt)}</small></div><h4>${escapeHtml(item.name || 'Pengunjung')}</h4><p>${escapeHtml(item.message || '')}</p><div class="admin-question-contact"><a href="mailto:${encodeURIComponent(item.email || '')}">${escapeHtml(item.email || 'Email tidak tersedia')}</a><span>${escapeHtml(item.phone || 'Nomor tidak tersedia')}</span></div><label class="field"><span>Status tindak lanjut</span><select data-question-state="${escapeHtml(item.id || String(index))}"><option ${!item.state || item.state === 'Baru' ? 'selected' : ''}>Baru</option><option ${item.state === 'Ditangani' ? 'selected' : ''}>Ditangani</option></select></label></article>`,
      )
      .join('');
    box.querySelectorAll('[data-question-state]').forEach((select) =>
      select.addEventListener('change', () => {
        const all = getQuestions(),
          id = select.dataset.questionState,
          target = all.find((item, i) => (item.id || String(i)) === id);
        if (!target) return;
        target.state = select.value;
        try {
          localStorage.setItem('jogjaIpQuestions', JSON.stringify(all));
          renderAdminOverview();
          renderQuestionInbox();
          showToast('Status tindak lanjut pesan diperbarui di pratinjau.');
        } catch {
          showToast('Perubahan tidak dapat disimpan di browser ini.');
        }
      }),
    );
  }
  function selectedAdminApplications() {
    const q = ($('#adminSearch')?.value || '').trim().toLowerCase(),
      type = $('#adminTypeFilter')?.value || '',
      status = $('#adminStatusFilter')?.value || '',
      from = $('#adminDateFrom')?.value || '',
      to = $('#adminDateTo')?.value || '';
    return getApplications().filter((item) => {
      const date = (item.createdAt || item.updatedAt || '').slice(0, 10);
      return (
        (!q ||
          `${item.reference || ''} ${item.applicant || ''} ${item.organization || ''} ${item.title || ''}`
            .toLowerCase()
            .includes(q)) &&
        (!type ||
          (type === 'Fasilitasi KI'
            ? String(item.reference || '').startsWith('FKI-DIY-')
            : type === 'HKI'
              ? item.type === 'HKI' && !String(item.reference || '').startsWith('FKI-DIY-')
              : item.type === type)) &&
        (!status || item.status === status) &&
        (!from || date >= from) &&
        (!to || date <= to)
      );
    });
  }
  function renderApplications() {
    const box = $('#adminRows');
    if (!box) return;
    const rows = selectedAdminApplications();
    if (!rows.length) {
      box.innerHTML = `<div class="flow-state">${getApplications().length ? 'Tidak ada pengajuan yang cocok dengan filter.' : 'Belum ada pengajuan tersimpan pada server.'}</div>`;
      return;
    }
    box.innerHTML = `<p class="admin-results-count">${rows.length} pengajuan ditampilkan</p><div class="admin-list">${rows
      .map((item, index) => {
        const ref = escapeHtml(item.reference || `legacy-${index}`);
        const fields = Object.entries(item)
          .filter(
            ([key, value]) =>
              ![
                'history',
                'documents',
                'note',
                'status',
                'type',
                'reference',
                'updatedAt',
                'createdAt',
                'id',
              ].includes(key) &&
              typeof value !== 'object' &&
              value,
          )
          .map(
            ([key, value]) =>
              `<div><dt>${escapeHtml(key.replace(/([A-Z])/g, ' $1'))}</dt><dd>${escapeHtml(value)}</dd></div>`,
          )
          .join('');
        const docs =
          Array.isArray(item.documents) && item.documents.length
            ? item.documents
                .map((doc) =>
                  typeof doc === 'string'
                    ? `<li>${escapeHtml(doc)}</li>`
                    : `<li><a href="${escapeHtml(doc.downloadUrl)}" target="_blank" rel="noopener">${escapeHtml(doc.name)}</a></li>`,
                )
                .join('')
            : '<li>Tidak ada lampiran.</li>';
        const history = (
          item.history || [
            {
              status: item.status || 'Diterima',
              note: item.note || 'Riwayat belum tersedia.',
              at: item.updatedAt,
            },
          ]
        )
          .slice()
          .reverse()
          .map(
            (h) =>
              `<li><strong>${escapeHtml(h.status || 'Status')}</strong><span>${formatDate(h.at)} · ${escapeHtml(h.note || 'Tanpa catatan')}</span></li>`,
          )
          .join('');
        return `<article class="admin-row"><div class="admin-row-main"><div><span class="flow-index">${escapeHtml(item.type || 'LAYANAN')} · ${escapeHtml(item.status || 'Diterima')}</span><strong>${escapeHtml(item.title || 'Pengajuan tanpa judul')}</strong><small>${ref} · ${escapeHtml(item.applicant || 'Pemohon tidak tercatat')} · Masuk ${formatDate(item.createdAt || item.updatedAt)}</small></div><details class="admin-detail"><summary>Lihat detail &amp; riwayat</summary><dl>${fields || '<div><dt>Detail</dt><dd>Informasi detail tidak tersedia.</dd></div>'}</dl><h4>Dokumen</h4><ul>${docs}</ul><h4>Riwayat status</h4><ol>${history}</ol></details></div><div class="admin-row-controls"><label class="field"><span>Perbarui status</span><select data-status-ref="${ref}" data-submission-id="${escapeHtml(String(item.id || ''))}">${statuses.map((st) => `<option ${st === (item.status || 'Diterima') ? 'selected' : ''}>${st}</option>`).join('')}</select></label><label class="field"><span>Catatan verifikasi / alasan revisi atau penolakan</span><textarea data-note-ref="${ref}" rows="2" placeholder="Wajib diisi untuk revisi atau penolakan">${escapeHtml(item.note || '')}</textarea></label><button type="button" class="btn btn-gold admin-save" data-save-ref="${ref}">Simpan pembaruan</button></div></article>`;
      })
      .join('')}</div>`;
    box.querySelectorAll('[data-save-ref]').forEach((button) =>
      button.addEventListener('click', () => {
        const ref = button.dataset.saveRef,
          all = getApplications(),
          item = all.find((a) => a.reference === ref);
        if (!item) return;
        const status = box.querySelector(`[data-status-ref="${CSS.escape(ref)}"]`).value,
          note = box.querySelector(`[data-note-ref="${CSS.escape(ref)}"]`).value.trim();
        if (['Perlu perbaikan', 'Ditolak'].includes(status) && !note) {
          showToast('Isi catatan untuk menjelaskan revisi atau penolakan.');
          box.querySelector(`[data-note-ref="${CSS.escape(ref)}"]`).focus();
          return;
        }
        const now = new Date().toISOString();
        if (!item.createdAt) item.createdAt = item.updatedAt || now;
        if (!Array.isArray(item.history))
          item.history = [
            {
              status: item.status || 'Diterima',
              note: item.note || 'Riwayat sebelum pencatatan tersedia.',
              at: item.updatedAt || now,
            },
          ];
        if (status !== item.status || note !== item.note)
          item.history.push({ status, note: note || 'Status diperbarui oleh admin.', at: now });
        item.status = status;
        item.note = note || 'Status diperbarui oleh admin.';
        item.updatedAt = now;
        try {
          saveApplications(all);
          renderAdmin();
          renderPublicData();
          showToast('Pembaruan tersimpan pada pratinjau browser.');
        } catch {
          showToast('Perubahan tidak dapat disimpan di browser ini.');
        }
      }),
    );
  }
  function renderAdminCharts() {
    const trend = $('#adminTrendChart'),
      statusBox = $('#adminStatusChart');
    if (!trend || !statusBox) return;
    const rows = getApplications(),
      period = Math.max(1, Math.min(24, Number($('#adminChartPeriod')?.value) || 6)),
      today = new Date(),
      first = new Date(today.getFullYear(), today.getMonth() - period + 1, 1),
      months = Array.from(
        { length: period },
        (_, i) => new Date(first.getFullYear(), first.getMonth() + i, 1),
      ),
      counts = months.map((month) => ({ month, hki: 0, cobrand: 0 }));
    rows.forEach((item) => {
      const date = new Date(item.createdAt || item.updatedAt || '');
      if (Number.isNaN(date.valueOf()) || date < first || date > today) return;
      const point = counts.find(
        (entry) =>
          entry.month.getFullYear() === date.getFullYear() &&
          entry.month.getMonth() === date.getMonth(),
      );
      if (point) {
        if (item.type === 'HKI') point.hki++;
        else if (item.type === 'Co-Branding') point.cobrand++;
      }
    });
    if (!rows.length) {
      trend.innerHTML =
        '<div class="chart-empty">Grafik akan muncul setelah ada pengajuan tersimpan.</div>';
      statusBox.innerHTML =
        '<div class="chart-empty">Belum ada data status untuk ditampilkan.</div>';
      return;
    }
    const W = 720,
      H = 252,
      L = 42,
      R = 12,
      T = 16,
      B = 40,
      plotW = W - L - R,
      plotH = H - T - B,
      peak = Math.max(1, ...counts.map((x) => x.hki + x.cobrand)),
      step = Math.max(1, Math.ceil(peak / 4)),
      max = step * Math.ceil(peak / step),
      slot = plotW / period,
      bw = Math.min(17, slot * 0.28),
      grid = [];
    for (let i = 0; i <= 4; i++) {
      const value = max - (max * i) / 4,
        y = T + (plotH * i) / 4;
      grid.push(
        `<line x1="${L}" y1="${y}" x2="${W - R}" y2="${y}" class="chart-gridline"/><text x="${L - 10}" y="${y + 4}" text-anchor="end" class="chart-axis-label">${Math.round(value)}</text>`,
      );
    }
    const bars = counts
      .map((x, i) => {
        const center = L + slot * (i + 0.5),
          hkiH = (x.hki / max) * plotH,
          cbH = (x.cobrand / max) * plotH,
          label = x.month.toLocaleDateString('id-ID', { month: 'short' });
        return `<rect x="${center - bw - 2}" y="${T + plotH - hkiH}" width="${bw}" height="${Math.max(hkiH, 0.7)}" rx="4" fill="#294979"><title>${label}: HKI ${x.hki}</title></rect><rect x="${center + 2}" y="${T + plotH - cbH}" width="${bw}" height="${Math.max(cbH, 0.7)}" rx="4" fill="#c58a3b"><title>${label}: Co-Branding ${x.cobrand}</title></rect><text x="${center}" y="${H - 12}" text-anchor="middle" class="chart-axis-label">${label}</text>`;
      })
      .join('');
    trend.innerHTML = `<div class="chart-legend"><span><i class="legend-dot legend-hki"></i>HKI</span><span><i class="legend-dot legend-cobrand"></i>Co-Branding</span></div><svg class="admin-chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik jumlah pengajuan HKI dan Co-Branding per bulan selama ${period} bulan">${grid.join('')}${bars}</svg>`;
    const palette = ['#294979', '#c58a3b', '#5e806b', '#7795b7', '#b7794b', '#8b91a2', '#aab2bf'],
      statusCounts = statuses
        .map((name, i) => ({
          name,
          value: rows.filter((item) => (item.status || 'Diterima') === name).length,
          color: palette[i],
        }))
        .filter((item) => item.value > 0),
      total = rows.length,
      circ = 2 * Math.PI * 72;
    let offset = 0;
    const arcs = statusCounts
      .map((item) => {
        const length = (item.value / total) * circ,
          segment = `<circle cx="120" cy="120" r="72" fill="none" stroke="${item.color}" stroke-width="23" stroke-dasharray="${length} ${circ - length}" stroke-dashoffset="${-offset}"/>`;
        offset += length;
        return segment;
      })
      .join('');
    statusBox.innerHTML = `<div class="admin-donut-wrap"><svg class="admin-donut" viewBox="0 0 240 240" role="img" aria-label="Komposisi status dari ${total} pengajuan"><circle cx="120" cy="120" r="72" fill="none" stroke="#edf0f3" stroke-width="23"/>${arcs}<text x="120" y="113" text-anchor="middle" class="donut-total">${total}</text><text x="120" y="137" text-anchor="middle" class="donut-caption">pengajuan</text></svg><ul class="admin-donut-legend">${statusCounts.map((item) => `<li><span><i class="legend-dot" style="background:${item.color}"></i>${escapeHtml(item.name)}</span><strong>${item.value}</strong></li>`).join('')}</ul></div>`;
  }
  function renderAdminOverview() {
    const rows = getApplications(),
      questions = getQuestions(),
      count = (status) => rows.filter((a) => a.status === status).length;
    [
      ['adminTotal', rows.length],
      [
        'adminPending',
        rows.filter((a) =>
          ['Diterima', 'Menunggu verifikasi', 'Dalam proses', 'Perlu perbaikan'].includes(a.status),
        ).length,
      ],
      ['adminHki', rows.filter((a) => a.type === 'HKI').length],
      ['adminCobrand', rows.filter((a) => a.type === 'Co-Branding').length],
      ['adminNewQuestions', questions.filter((q) => !q.state || q.state === 'Baru').length],
    ].forEach(([id, value]) => {
      if ($('#' + id)) $('#' + id).textContent = value;
    });
    const summary = $('#adminStatusSummary');
    if (summary)
      summary.innerHTML = statuses
        .map(
          (status) =>
            `<div class="admin-status-line"><span>${escapeHtml(status)}</span><strong>${count(status)}</strong></div>`,
        )
        .join('');
    const recent = $('#adminRecent');
    if (recent) {
      const activity = rows
        .slice()
        .sort(
          (a, b) =>
            new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0),
        )
        .slice(0, 5);
      recent.innerHTML = activity.length
        ? activity
            .map(
              (item) =>
                `<div class="admin-recent-item"><strong>${escapeHtml(item.title || 'Pengajuan')}</strong><span>${escapeHtml(item.reference || '')} · ${escapeHtml(item.status || 'Diterima')}</span><small>${formatDate(item.updatedAt || item.createdAt)}</small></div>`,
            )
            .join('')
        : '<div class="flow-state">Belum ada aktivitas pengajuan.</div>';
    }
  }
  function renderAdmin() {
    const statusFilter = $('#adminStatusFilter');
    if (statusFilter && statusFilter.options.length <= 1)
      statuses.forEach((status) => statusFilter.add(new Option(status, status)));
    renderAdminOverview();
    renderAdminCharts();
    renderApplications();
    renderQuestionInbox();
  }
  const onRefreshAdmin = () => {
    renderAdmin();
    refreshStats();
    renderPublicData();
  };
  window.addEventListener('jogja-ip:refresh-admin', onRefreshAdmin);
  cleanupCallbacks.push(() => window.removeEventListener('jogja-ip:refresh-admin', onRefreshAdmin));
  $$('[data-admin-view]').forEach((button) =>
    button.addEventListener('click', () => {
      const view = button.dataset.adminView,
        kind = button.dataset.adminKind,
        focus = button.dataset.adminFocus;
      $$('[data-admin-view]').forEach((tab) => tab.removeAttribute('aria-current'));
      button.setAttribute('aria-current', 'page');
      if ($('#adminTitle'))
        $('#adminTitle').textContent = button.dataset.adminTitle || 'Dashboard Admin';
      $$('.admin-view').forEach((section) => {
        section.hidden = section.id !== `adminView-${view}`;
      });
      if (view === 'applications') {
        const filter = $('#adminTypeFilter');
        if (filter) {
          filter.value = kind || '';
          $('#adminApplicationsHeading').textContent = kind
            ? `Pengajuan ${kind}`
            : 'Pengajuan layanan';
        }
        renderApplications();
      }
      if (view === 'questions') renderQuestionInbox();
      if (view === 'publishing' && focus)
        setTimeout(
          () => $('#' + focus)?.scrollIntoView({ block: 'center', behavior: 'smooth' }),
          30,
        );
      $('#adminSidebar')?.classList.remove('is-open');
      if ($('#adminMenuToggle') && window.matchMedia('(max-width: 760px)').matches) {
        $('#adminMenuToggle').setAttribute('aria-expanded', 'false');
        $('#adminMenuToggle').setAttribute('aria-label', 'Buka navigasi admin');
      }
    }),
  );
  $('#adminMenuToggle')?.addEventListener('click', () => {
    const side = $('#adminSidebar'),
      workspace = $('#adminDashboard .admin-workspace'),
      button = $('#adminMenuToggle'),
      mobile = window.matchMedia('(max-width: 760px)').matches;
    if (mobile) {
      const open = side.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Tutup navigasi admin' : 'Buka navigasi admin');
    } else {
      const compact = workspace.classList.toggle('sidebar-collapsed');
      button.setAttribute('aria-expanded', String(!compact));
      button.setAttribute(
        'aria-label',
        compact ? 'Perluas navigasi admin' : 'Ciutkan navigasi admin',
      );
    }
  });
  ['adminSearch', 'adminTypeFilter', 'adminStatusFilter', 'adminDateFrom', 'adminDateTo'].forEach(
    (id) => {
      const el = $('#' + id);
      el?.addEventListener('input', renderApplications);
      el?.addEventListener('change', renderApplications);
    },
  );
  $('#adminQuestionSearch')?.addEventListener('input', renderQuestionInbox);
  $('#adminChartPeriod')?.addEventListener('change', renderAdminCharts);
  $('#adminDashboard')?.addEventListener('click', (event) => {
    const sidebar = $('#adminSidebar');
    if (
      sidebar?.classList.contains('is-open') &&
      !sidebar.contains(event.target) &&
      !$('#adminMenuToggle')?.contains(event.target)
    ) {
      sidebar.classList.remove('is-open');
      $('#adminMenuToggle')?.setAttribute('aria-expanded', 'false');
      $('#adminMenuToggle')?.setAttribute('aria-label', 'Buka navigasi admin');
    }
  });
  /* Demo login removed: authentication is handled exclusively by Laravel Sanctum API in LegacyPage.tsx */
  const diyRegions = [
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
  const hkiRegionSelect = $('#hkiRegion'),
    hkiRegionBanner = $('#hkiRegionBanner');
  if (hkiRegionSelect) {
    const kabCode = new URLSearchParams(window.location.search).get('kab');
    const matchedRegion = diyRegions.find((r) => r.code === kabCode);
    if (matchedRegion) {
      hkiRegionSelect.value = matchedRegion.name;
      if (hkiRegionBanner) {
        hkiRegionBanner.hidden = false;
        hkiRegionBanner.innerHTML = `<div><span class="flow-index" style="margin-bottom:4px">WILAYAH TERPILIH · KODE ${escapeHtml(matchedRegion.code)}</span><strong>${escapeHtml(matchedRegion.name)}</strong><p style="margin:4px 0 0;font-size:12px;color:#5d6679">Tercatat <strong>${escapeHtml(matchedRegion.hki)} HKI</strong> dan <strong>${escapeHtml(matchedRegion.cobranding)} Co-Branding</strong> di wilayah ini.</p></div><a class="flow-link" href="/data/hki">Tampilkan semua wilayah</a>`;
      }
    }
  }
  refreshStats();
  renderPublicData();
  const cat = $('#kikCategory'),
    region = $('#kikRegion'),
    state = $('#kikState');
  function updateKikFilter() {
    if (!state || !cat || !region) return;
    const selected = diyRegions.find((r) => r.name === region.value);
    state.textContent = selected
      ? `Wilayah dipilih: ${selected.name} (${cat.options[cat.selectedIndex].text}) · HKI: ${selected.hki} · Co-Branding: ${selected.cobranding}.`
      : `Filter dipilih: ${cat.options[cat.selectedIndex].text} · ${region.options[region.selectedIndex].text}. Menampilkan 5 wilayah kabupaten/kota DIY.`;
  }
  cat?.addEventListener('change', updateKikFilter);
  region?.addEventListener('change', updateKikFilter);
  if (window.jogjaIpDestroyMap) window.jogjaIpDestroyMap();
  const kikMapEl = $('#kikMap');
  if (kikMapEl) {
    const diyView = { center: [110.35, -7.83], zoom: 9.6 };
    const regionViews = { 'Semua wilayah DIY': diyView };
    diyRegions.forEach((r) => {
      regionViews[r.name] = { center: [r.lng, r.lat], zoom: r.zoom };
    });
    let mapInstance = null;
    let resizeHandler = null;
    let activeHideTimer = null;
    let flyPopupTimer = null;
    let mapDisposed = false;
    window.jogjaIpDestroyMap = () => {
      mapDisposed = true;
      if (activeHideTimer) {
        clearTimeout(activeHideTimer);
        activeHideTimer = null;
      }
      if (flyPopupTimer) {
        clearTimeout(flyPopupTimer);
        flyPopupTimer = null;
      }
      if (resizeHandler) {
        window.removeEventListener('resize', resizeHandler);
        resizeHandler = null;
      }
      if (mapInstance) {
        try {
          mapInstance.remove();
        } catch {}
        mapInstance = null;
      }
    };
    import('https://unpkg.com/maplibre-gl@6.21.0/dist/maplibre-gl.mjs')
      .then((maplibregl) => {
        if (mapDisposed || !document.body.contains(kikMapEl)) return;
        const defaultMapStyle = 'https://tiles.openfreemap.org/styles/liberty';
        const satelliteMapStyle = {
          version: 8,
          sources: {
            imagery: {
              type: 'raster',
              tiles: [
                'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
              ],
              tileSize: 256,
              attribution:
                'Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community',
            },
            labels: {
              type: 'raster',
              tiles: [
                'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
              ],
              tileSize: 256,
              attribution: 'Labels and boundaries © Esri',
            },
          },
          layers: [
            { id: 'world-imagery', type: 'raster', source: 'imagery' },
            { id: 'imagery-labels', type: 'raster', source: 'labels' },
          ],
        };
        const map = new maplibregl.Map({
          container: kikMapEl,
          style: defaultMapStyle,
          center: diyView.center,
          zoom: diyView.zoom,
          minZoom: 8.3,
          maxZoom: 18,
          maxBounds: [
            [109.65, -8.35],
            [111.25, -7.3],
          ],
          renderWorldCopies: false,
          attributionControl: true,
        });
        mapInstance = map;
        document.querySelectorAll('.map-style-button').forEach((button) =>
          button.addEventListener('click', () => {
            const satellite = button.dataset.mapStyle === 'satellite';
            document
              .querySelectorAll('.map-style-button')
              .forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
            map.setStyle(satellite ? satelliteMapStyle : defaultMapStyle);
          }),
        );
        map.addControl(
          new maplibregl.NavigationControl({ showCompass: true, showZoom: true }),
          'top-right',
        );
        map.addControl(new maplibregl.FullscreenControl(), 'top-right');
        map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }));
        map.addControl(
          new maplibregl.GeolocateControl({
            positionOptions: { enableHighAccuracy: true },
            trackUserLocation: true,
          }),
          'top-right',
        );
        map.on('error', (event) => {
          if (event?.error && kikMapEl.dataset.mapError !== 'shown') {
            kikMapEl.dataset.mapError = 'shown';
            console.warn('Map tiles unavailable', event.error);
          }
        });

        let activePopup = null;
        const cancelHide = () => {
          if (activeHideTimer) {
            clearTimeout(activeHideTimer);
            activeHideTimer = null;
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
          activeHideTimer = setTimeout(() => {
            popupToClose.remove();
            if (activePopup === popupToClose) activePopup = null;
            activeHideTimer = null;
          }, 220);
        };
        const scheduleHide = () => {
          cancelHide();
          activeHideTimer = setTimeout(() => hideActivePopup(false), 160);
        };
        const showRegionPopup = (r) => {
          if (mapDisposed || !mapInstance) return;
          cancelHide();
          if (activePopup) activePopup.remove();
          const point = map.project([r.lng, r.lat]);
          const rect = kikMapEl.getBoundingClientRect();
          const nearTop = point.y < 200;
          const nearLeft = point.x < 135;
          const nearRight = point.x > rect.width - 135;
          let anchor = nearTop ? 'top' : 'bottom';
          if (nearLeft) anchor += '-left';
          else if (nearRight) anchor += '-right';
          const offset = nearTop
            ? { top: [0, 8], 'top-left': [0, 8], 'top-right': [0, 8] }
            : { bottom: [0, -42], 'bottom-left': [0, -42], 'bottom-right': [0, -42] };
          const popupHtml = `<div class="diy-popup-card">
        <span class="diy-popup-kicker">DAERAH ISTIMEWA YOGYAKARTA</span>
        <h4>${escapeHtml(r.name)}</h4>
        <div class="diy-popup-stats">
          <div><span>Jumlah HKI</span><strong>${escapeHtml(r.hki)}</strong></div>
          <div><span>Co-Branding</span><strong>${escapeHtml(r.cobranding)}</strong></div>
        </div>
        <a class="diy-popup-detail" href="/data/hki?kab=${encodeURIComponent(r.code)}">Detail <svg class="flow-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/></svg></a>
      </div>`;
          const popup = new maplibregl.Popup({
            closeButton: false,
            closeOnClick: false,
            anchor,
            offset,
            className: 'diy-map-popup',
            maxWidth: '260px',
          })
            .setLngLat([r.lng, r.lat])
            .setHTML(popupHtml)
            .addTo(map);
          activePopup = popup;
          const popupEl = popup.getElement();
          if (popupEl) {
            popupEl.addEventListener('mouseenter', cancelHide);
            popupEl.addEventListener('mouseleave', scheduleHide);
            requestAnimationFrame(() => popupEl.classList.add('is-visible'));
          }
        };

        const pinSvg =
          '<svg class="diy-marker-pin" viewBox="0 0 32 40" width="32" height="40" fill="none" aria-hidden="true"><path d="M16 1.5C8.544 1.5 2.5 7.544 2.5 15c0 9.6 11.4 21.4 12.82 22.84a.96.96 0 0 0 1.36 0C18.1 36.4 29.5 24.6 29.5 15 29.5 7.544 23.456 1.5 16 1.5Z" fill="#10204a" stroke="#c58a3b" stroke-width="2.2"/><circle cx="16" cy="14.5" r="5" fill="#fdf8ef"/></svg>';

        diyRegions.forEach((r) => {
          const markerEl = document.createElement('button');
          markerEl.type = 'button';
          markerEl.className = 'diy-map-marker';
          markerEl.setAttribute(
            'aria-label',
            `${r.name}: HKI ${r.hki}, Co-Branding ${r.cobranding}`,
          );
          markerEl.innerHTML = pinSvg;
          markerEl.addEventListener('mouseenter', () => showRegionPopup(r));
          markerEl.addEventListener('mouseleave', scheduleHide);
          markerEl.addEventListener('focus', () => showRegionPopup(r));
          markerEl.addEventListener('click', (e) => {
            e.stopPropagation();
            showRegionPopup(r);
          });
          new maplibregl.Marker({ element: markerEl, anchor: 'bottom' })
            .setLngLat([r.lng, r.lat])
            .addTo(map);
        });

        map.on('click', () => hideActivePopup(false));

        const regionSelect = $('#kikRegion');
        regionSelect?.addEventListener('change', () => {
          if (mapDisposed || !mapInstance) return;
          if (flyPopupTimer) {
            clearTimeout(flyPopupTimer);
            flyPopupTimer = null;
          }
          const view = regionViews[regionSelect.value] || diyView;
          map.flyTo({ center: view.center, zoom: view.zoom, duration: 900, essential: true });
          const selected = diyRegions.find((r) => r.name === regionSelect.value);
          if (selected) {
            flyPopupTimer = setTimeout(() => {
              flyPopupTimer = null;
              showRegionPopup(selected);
            }, 450);
          } else {
            hideActivePopup(false);
          }
        });
        resizeHandler = () => {
          if (!mapDisposed && mapInstance) map.resize();
        };
        window.addEventListener('resize', resizeHandler);
      })
      .catch((error) => {
        if (mapDisposed) return;
        console.error('Map failed to load', error);
        kikMapEl.innerHTML =
          '<div class="map-fallback"><strong>Peta tidak dapat dimuat.</strong><span>Periksa koneksi internet, atau buka wilayah DIY di Google Maps.</span><a href="https://www.google.com/maps/search/?api=1&query=Daerah+Istimewa+Yogyakarta" target="_blank" rel="noopener">Buka Google Maps</a></div>';
      });
  }
  // Toggle the short explanation attached to each Jogja Co-Branding logo.
  const cobrandButtons = $$('.cobrand-logo-button');
  cobrandButtons.forEach((button) =>
    button.addEventListener('click', () => {
      const panelId = button.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const opening = button.getAttribute('aria-expanded') !== 'true';
      cobrandButtons.forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        const otherId = other.getAttribute('aria-controls');
        const otherPanel = otherId ? document.getElementById(otherId) : null;
        if (otherPanel) otherPanel.hidden = true;
      });
      button.setAttribute('aria-expanded', String(opening));
      if (panel) panel.hidden = !opening;
    }),
  );
})();
