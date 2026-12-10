(() => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const nav = $('#navlinks'),
    menu = $('#menu');
  if (nav && menu)
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', open);
      menu.textContent = open ? '×' : '☰';
    });
  if (nav)
    $$('a', nav).forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        if (menu) {
          menu.setAttribute('aria-expanded', 'false');
          menu.textContent = '☰';
        }
      }),
    );
  const toast = $('#toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4200);
  }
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
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.modal-backdrop.open').forEach((m) => closeModal(m.id));
  });
  const storeKey = 'jogjaIpApplications';
  function getApplications() {
    try {
      return JSON.parse(localStorage.getItem(storeKey) || '[]');
    } catch {
      return [];
    }
  }
  function saveApplications(rows) {
    localStorage.setItem(storeKey, JSON.stringify(rows));
  }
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
        (!type || item.type === type) &&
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
      box.innerHTML = `<div class="flow-state">${getApplications().length ? 'Tidak ada pengajuan yang cocok dengan filter.' : 'Belum ada pengajuan tersimpan pada browser ini.'}</div>`;
      return;
    }
    box.innerHTML = `<p class="admin-results-count">${rows.length} pengajuan ditampilkan</p><div class="admin-list">${rows
      .map((item, index) => {
        const ref = escapeHtml(item.reference || `legacy-${index}`),
          detailId = `application-detail-${index}`,
          fields = Object.entries(item)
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
                ].includes(key) &&
                typeof value !== 'object' &&
                value,
            )
            .map(
              ([key, value]) =>
                `<div><dt>${escapeHtml(key.replace(/([A-Z])/g, ' $1'))}</dt><dd>${escapeHtml(value)}</dd></div>`,
            )
            .join(''),
          docs =
            Array.isArray(item.documents) && item.documents.length
              ? item.documents
                  .map(
                    (doc) =>
                      `<li>${escapeHtml(doc)} <span class="admin-muted">(nama berkas saja; lampiran tidak tersimpan)</span></li>`,
                  )
                  .join('')
              : '<li>Tidak ada nama lampiran.</li>',
          history = (
            item.history || [
              {
                status: item.status || 'Diterima',
                note: item.note || 'Riwayat lama belum tersedia.',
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
        return `<article class="admin-row"><div class="admin-row-main"><div><span class="flow-index">${escapeHtml(item.type || 'LAYANAN')} · ${escapeHtml(item.status || 'Diterima')}</span><strong>${escapeHtml(item.title || 'Pengajuan tanpa judul')}</strong><small>${ref} · ${escapeHtml(item.applicant || 'Pemohon tidak tercatat')} · Masuk ${formatDate(item.createdAt || item.updatedAt)}</small></div><details class="admin-detail"><summary>Lihat detail &amp; riwayat</summary><dl>${fields || '<div><dt>Detail</dt><dd>Informasi detail tidak tersedia.</dd></div>'}</dl><h4>Dokumen</h4><ul>${docs}</ul><h4>Riwayat status</h4><ol>${history}</ol></details></div><div class="admin-row-controls"><label class="field"><span>Perbarui status</span><select data-status-ref="${ref}">${statuses.map((st) => `<option ${st === (item.status || 'Diterima') ? 'selected' : ''}>${st}</option>`).join('')}</select></label><label class="field"><span>Catatan verifikasi / alasan revisi atau penolakan</span><textarea data-note-ref="${ref}" rows="2" placeholder="Wajib diisi untuk revisi atau penolakan">${escapeHtml(item.note || '')}</textarea></label><button type="button" class="btn btn-gold admin-save" data-save-ref="${ref}">Simpan pembaruan</button></div></article>`;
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
  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (loginUser.value.trim() === 'admin' && loginPassword.value === 'admin') {
      sessionStorage.setItem('jogjaIpAdminDemo', 'true');
      closeModal('loginModal');
      renderAdmin();
      adminDashboard.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else showToast('Username atau kata sandi admin salah.');
  });
  refreshStats();
  renderPublicData();
  const cat = $('#kikCategory'),
    region = $('#kikRegion'),
    state = $('#kikState');
  function updateKikFilter() {
    if (state)
      state.textContent = `Filter dipilih: ${cat.options[cat.selectedIndex].text} · ${region.options[region.selectedIndex].text}. Data peta menampilkan titik setelah dataset resmi tersedia.`;
  }
  cat?.addEventListener('change', updateKikFilter);
  region?.addEventListener('change', updateKikFilter);
  const kikMapEl = $('#kikMap');
  if (kikMapEl) {
    const diyView = { center: [110.37, -7.7956], zoom: 9.1 };
    const regionViews = {
      'Semua wilayah DIY': diyView,
      'Kota Yogyakarta': { center: [110.3695, -7.7956], zoom: 12 },
      'Kabupaten Sleman': { center: [110.3555, -7.7167], zoom: 10 },
      'Kabupaten Bantul': { center: [110.3285, -7.8878], zoom: 10 },
      'Kabupaten Kulon Progo': { center: [110.1635, -7.8268], zoom: 10 },
      'Kabupaten Gunungkidul': { center: [110.6123, -8.0305], zoom: 10 },
    };
    import('https://unpkg.com/maplibre-gl@6.21.0/dist/maplibre-gl.mjs')
      .then((maplibregl) => {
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
        const regionSelect = $('#kikRegion');
        regionSelect?.addEventListener('change', () => {
          const view = regionViews[regionSelect.value] || diyView;
          map.flyTo({ center: view.center, zoom: view.zoom, duration: 900 });
        });
        window.addEventListener('resize', () => map.resize());
      })
      .catch((error) => {
        console.error('Map failed to load', error);
        kikMapEl.innerHTML =
          '<div class="map-fallback"><strong>Peta tidak dapat dimuat.</strong><span>Periksa koneksi internet, atau buka wilayah DIY di Google Maps.</span><a href="https://www.google.com/maps/search/?api=1&query=Daerah+Istimewa+Yogyakarta" target="_blank" rel="noopener">Buka Google Maps</a></div>';
      });
  }
  const intro = $('#introScreen'),
    introVideo = $('#introVideo');
  if (intro) {
    const navigationType = performance.getEntriesByType('navigation')[0]?.type || 'navigate';
    let introSeen = false;
    try {
      introSeen = sessionStorage.getItem('jogjaIpIntroPlayed') === 'true';
      sessionStorage.setItem('jogjaIpIntroPlayed', 'true');
    } catch {}
    if (introSeen && navigationType !== 'reload') {
      intro.remove();
    } else {
      let introFinished = false;
      const finishIntro = () => {
        if (introFinished) return;
        introFinished = true;
        intro.classList.add('intro-hidden');
        setTimeout(() => intro.remove(), 550);
      };
      $('#introSkip')?.addEventListener('click', finishIntro);
      introVideo?.addEventListener('ended', finishIntro, { once: true });
      introVideo?.addEventListener('error', finishIntro, { once: true });
      if (introVideo) {
        introVideo.currentTime = 0;
        introVideo.play().catch(() => {
          intro.classList.add('intro-needs-play');
          intro.addEventListener(
            'click',
            () => {
              introVideo
                .play()
                .then(() => intro.classList.remove('intro-needs-play'))
                .catch(() => finishIntro());
            },
            { once: true },
          );
        });
      } else setTimeout(finishIntro, 1200);
    }
  }
})();
// Toggle the short explanation attached to each Jogja Co-Branding logo.
document.querySelectorAll('.cobrand-logo-button').forEach((button) =>
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const opening = button.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.cobrand-logo-button').forEach((other) => {
      other.setAttribute('aria-expanded', 'false');
      const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
      if (otherPanel) otherPanel.hidden = true;
    });
    button.setAttribute('aria-expanded', String(opening));
    if (panel) panel.hidden = !opening;
  }),
);
