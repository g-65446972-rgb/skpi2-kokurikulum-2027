// Senarai Unit Rasmi & Kuota Tahun 4 (SK Pulau Indah 2 2027)
const UNITS = {
  beruniform: [
    'Tunas Kadet Remaja Sekolah (TKRS)',
    'Persekutuan Pengakap Malaysia',
    'Bulan Sabit Merah Malaysia (BSMM)',
    'Pandu Puteri Tunas'
  ],
  kelab: [
    'Persatuan Bahasa Melayu',
    'Persatuan Bahasa Inggeris',
    'Kelab STEM',
    'Kelab Doktor Muda',
    'Kelab Kebudayaan dan Kesenian',
    'Kelab Kemahiran Al-Quran',
    'Kelab Pencegahan Jenayah',
    'Kelab Kerjaya dan Kaunseling'
  ],
  sukan: [
    'Bola Sepak',
    'Bola Jaring',
    'Bola Tampar',
    'Catur',
    'Bola Baling'
  ],
  rumahSukan: ['Merah', 'Biru', 'Hijau', 'Kuning']
};

const UNIT_QUOTAS = {
  beruniform: {
    'Tunas Kadet Remaja Sekolah (TKRS)': 38,
    'Persekutuan Pengakap Malaysia': 38,
    'Bulan Sabit Merah Malaysia (BSMM)': 38,
    'Pandu Puteri Tunas': 39
  },
  kelab: {
    'Persatuan Bahasa Melayu': 19,
    'Persatuan Bahasa Inggeris': 19,
    'Kelab STEM': 19,
    'Kelab Doktor Muda': 19,
    'Kelab Kebudayaan dan Kesenian': 19,
    'Kelab Kemahiran Al-Quran': 19,
    'Kelab Pencegahan Jenayah': 19,
    'Kelab Kerjaya dan Kaunseling': 20
  },
  sukan: {
    'Bola Sepak': 30,
    'Bola Jaring': 31,
    'Bola Tampar': 30,
    'Catur': 30,
    'Bola Baling': 30
  }
};

// Padanan alias nama lama (jika ada data lama dalam Google Sheets)
const UNIT_ALIASES = {
  beruniform: {
    'TKRS': 'Tunas Kadet Remaja Sekolah (TKRS)',
    'TUNAS KADET REMAJA SEKOLAH  (TKRS)': 'Tunas Kadet Remaja Sekolah (TKRS)',
    'Pengakap': 'Persekutuan Pengakap Malaysia',
    'PBSM': 'Bulan Sabit Merah Malaysia (BSMM)',
    'BSMM': 'Bulan Sabit Merah Malaysia (BSMM)'
  },
  kelab: {
    'Bahasa Melayu': 'Persatuan Bahasa Melayu',
    'Bahasa Inggeris': 'Persatuan Bahasa Inggeris',
    'STEM': 'Kelab STEM',
    'Kesenian & Kebudayaan': 'Kelab Kebudayaan dan Kesenian',
    'KELAB KEMAHIRAN AL - QURAN': 'Kelab Kemahiran Al-Quran'
  },
  sukan: {}
};

const CATEGORY_LABELS = {
  beruniform: 'Unit Beruniform',
  kelab: 'Kelab & Persatuan',
  sukan: 'Sukan & Permainan',
  rumahSukan: 'Rumah Sukan'
};

// Data Contoh Realistik (Mock Data)
const DEFAULT_STUDENTS = [
  { id: 1, nama: 'Muhammad Danish bin Azman', mykid: '170214-10-0111', kelas: '4 Bestari', tahun: '4', jantina: 'Lelaki', beruniform: 'Persekutuan Pengakap Malaysia', kelab: 'Kelab STEM', sukan: 'Bola Sepak', rumahSukan: 'Merah' },
  { id: 2, nama: 'Nurul Aisyah binti Razak', mykid: '170422-10-0222', kelas: '4 Bestari', tahun: '4', jantina: 'Perempuan', beruniform: 'Pandu Puteri Tunas', kelab: 'Persatuan Bahasa Melayu', sukan: 'Bola Jaring', rumahSukan: 'Biru' },
  { id: 3, nama: 'Ahmad Firdaus bin Karim', mykid: '170618-10-0333', kelas: '4 Cemerlang', tahun: '4', jantina: 'Lelaki', beruniform: 'Tunas Kadet Remaja Sekolah (TKRS)', kelab: 'Kelab Kemahiran Al-Quran', sukan: 'Bola Tampar', rumahSukan: 'Hijau' },
  { id: 4, nama: 'Siti Nurhaliza binti Yusuf', mykid: '170809-10-0444', kelas: '4 Dedikasi', tahun: '4', jantina: 'Perempuan', beruniform: 'Pandu Puteri Tunas', kelab: 'Kelab Kebudayaan dan Kesenian', sukan: 'Catur', rumahSukan: 'Kuning' },
  { id: 5, nama: 'Amirul Haziq bin Roslan', mykid: '171005-10-0555', kelas: '4 Efisien', tahun: '4', jantina: 'Lelaki', beruniform: 'Bulan Sabit Merah Malaysia (BSMM)', kelab: 'Persatuan Bahasa Inggeris', sukan: 'Bola Baling', rumahSukan: 'Merah' },
  { id: 6, nama: 'Nurul Izzah binti Kamal', mykid: '160312-10-0666', kelas: '5 Bestari', tahun: '5', jantina: 'Perempuan', beruniform: 'Bulan Sabit Merah Malaysia (BSMM)', kelab: 'Kelab Doktor Muda', sukan: 'Bola Jaring', rumahSukan: 'Hijau' },
  { id: 7, nama: 'Muhammad Akmal bin Sulaiman', mykid: '160521-10-0777', kelas: '5 Bestari', tahun: '5', jantina: 'Lelaki', beruniform: 'Persekutuan Pengakap Malaysia', kelab: 'Persatuan Bahasa Inggeris', sukan: 'Bola Sepak', rumahSukan: 'Biru' },
  { id: 8, nama: 'Aina Sofea binti Mahadi', mykid: '160730-10-0888', kelas: '5 Cemerlang', tahun: '5', jantina: 'Perempuan', beruniform: 'Pandu Puteri Tunas', kelab: 'Kelab Kemahiran Al-Quran', sukan: 'Catur', rumahSukan: 'Kuning' },
  { id: 9, nama: 'Hafizuddin bin Mansor', mykid: '160911-10-0999', kelas: '5 Dedikasi', tahun: '5', jantina: 'Lelaki', beruniform: 'Tunas Kadet Remaja Sekolah (TKRS)', kelab: 'Kelab Pencegahan Jenayah', sukan: 'Bola Tampar', rumahSukan: 'Merah' },
  { id: 10, nama: 'Damia Batrisya binti Zainal', mykid: '161104-10-1010', kelas: '5 Efisien', tahun: '5', jantina: 'Perempuan', beruniform: 'Pandu Puteri Tunas', kelab: 'Kelab Kebudayaan dan Kesenian', sukan: 'Bola Jaring', rumahSukan: 'Biru' },
  { id: 11, nama: 'Adam Haris bin Abdullah', mykid: '150119-10-1111', kelas: '6 Bestari', tahun: '6', jantina: 'Lelaki', beruniform: 'Persekutuan Pengakap Malaysia', kelab: 'Kelab STEM', sukan: 'Bola Baling', rumahSukan: 'Kuning' },
  { id: 12, nama: 'Puteri Balqis binti Hassan', mykid: '150328-10-1212', kelas: '6 Bestari', tahun: '6', jantina: 'Perempuan', beruniform: 'Bulan Sabit Merah Malaysia (BSMM)', kelab: 'Kelab Kerjaya dan Kaunseling', sukan: 'Catur', rumahSukan: 'Hijau' },
  { id: 13, nama: 'Zulhilmi bin Nordin', mykid: '150514-10-1313', kelas: '6 Cemerlang', tahun: '6', jantina: 'Lelaki', beruniform: 'Tunas Kadet Remaja Sekolah (TKRS)', kelab: 'Kelab Pencegahan Jenayah', sukan: 'Bola Sepak', rumahSukan: 'Merah' },
  { id: 14, nama: 'Qistina Iman binti Latif', mykid: '150702-10-1414', kelas: '6 Dedikasi', tahun: '6', jantina: 'Perempuan', beruniform: 'Pandu Puteri Tunas', kelab: 'Persatuan Bahasa Melayu', sukan: 'Bola Tampar', rumahSukan: 'Biru' },
  { id: 15, nama: 'Irfan Mikael bin Shahril', mykid: '150927-10-1515', kelas: '6 Efisien', tahun: '6', jantina: 'Lelaki', beruniform: 'Persekutuan Pengakap Malaysia', kelab: 'Kelab Kebudayaan dan Kesenian', sukan: 'Bola Baling', rumahSukan: 'Hijau' },
  { id: 16, nama: 'Aleesya Qaira binti Hamdan', mykid: '160215-10-1616', kelas: '5 Cemerlang', tahun: '5', jantina: 'Perempuan', beruniform: 'Pandu Puteri Tunas', kelab: 'Kelab Doktor Muda', sukan: 'Bola Tampar', rumahSukan: 'Kuning' },
  { id: 17, nama: 'Muhammad Aqil bin Zulkifli', mykid: '170311-10-1717', kelas: '4 Cemerlang', tahun: '4', jantina: 'Lelaki', beruniform: 'Persekutuan Pengakap Malaysia', kelab: 'Persatuan Bahasa Melayu', sukan: 'Bola Sepak', rumahSukan: 'Biru' },
  { id: 18, nama: 'Nur Hidayah binti Bakri', mykid: '151208-10-1818', kelas: '6 Cemerlang', tahun: '6', jantina: 'Perempuan', beruniform: 'Bulan Sabit Merah Malaysia (BSMM)', kelab: 'Kelab Kerjaya dan Kaunseling', sukan: 'Bola Jaring', rumahSukan: 'Merah' }
];

const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbxVeGhHe-gYZVo0XISoKbCFntQmzCXZjEmYCreuUutiBFevpokZLA6Fc4q0fWwytVKD/exec';
const STORAGE_KEY = 'skpi2_kokurikulum_2027_data';
const TAHUN4_STORAGE_KEY = 'skpi2_pendaftaran_t4_2027';
let students = [];
let tahun4Registrations = [];
let tahun4SheetReady = false;
let isSyncingTahun4 = false;
let currentTab = 'beruniform';
let yearPieChartInstance = null;
let unitBarChartInstance = null;
let isSyncing = false;
let isSheetConnected = false;
let hasLoadedFromSheet = false;

// Elak XSS apabila memaparkan teks input pengguna
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

// Muatkan data cache daripada localStorage (untuk paparan pantas sebelum sync)
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      students = Array.isArray(parsed) ? parsed : [];
    } else {
      students = [];
    }
  } catch (e) {
    students = [];
  }
}

// Kemas kini lencana status sambungan Google Sheets
function setSyncStatus(state, label) {
  const badge = document.getElementById('syncStatusBadge');
  if (!badge) return;

  const styles = {
    connecting: {
      box: 'bg-amber-50 text-amber-800 border-amber-200',
      dot: 'bg-amber-500 animate-pulse'
    },
    connected: {
      box: 'bg-green-50 text-brandGreen border-green-200',
      dot: 'bg-brandGreen'
    },
    offline: {
      box: 'bg-red-50 text-red-700 border-red-200',
      dot: 'bg-red-500'
    }
  };
  const st = styles[state] || styles.connecting;
  badge.className = `inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${st.box}`;
  badge.innerHTML = `<span class="w-2 h-2 rounded-full ${st.dot}"></span><span>${escapeHtml(label)}</span>`;
}

// Kawal animasi putar pada butang Segerak
function setSyncButtonLoading(loading) {
  const btn = document.getElementById('syncBtn');
  const icon = document.getElementById('syncBtnIcon');
  if (btn) btn.disabled = loading;
  if (icon) icon.classList.toggle('animate-spin', loading);
}

// Hantar permintaan POST ke Google Apps Script (text/plain elak CORS preflight)
async function postToGoogleSheet(payload) {
  const res = await fetch(GOOGLE_SHEET_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'Ralat tidak diketahui daripada Google Sheets.');
  return data;
}

// Muat turun & segerakkan data dari Google Sheets
async function syncFromGoogleSheet(showFeedback = false) {
  if (isSyncing) return;
  isSyncing = true;
  setSyncButtonLoading(true);
  setSyncStatus('connecting', 'Menyegerak Google Sheets...');

  try {
    const res = await fetch(`${GOOGLE_SHEET_URL}?action=list&_t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    if (!payload.ok || !Array.isArray(payload.data)) {
      throw new Error(payload.error || 'Format data Google Sheets tidak sah.');
    }

    students = payload.data.map(item => ({
      id: String(item.id ?? ''),
      nama: String(item.nama ?? ''),
      mykid: String(item.mykid ?? ''),
      kelas: String(item.kelas ?? ''),
      tahun: String(item.tahun ?? ''),
      jantina: String(item.jantina ?? ''),
      beruniform: String(item.beruniform ?? ''),
      kelab: String(item.kelab ?? ''),
      sukan: String(item.sukan ?? ''),
      rumahSukan: String(item.rumahSukan ?? ''),
      tarikhDaftar: String(item.tarikhDaftar ?? '')
    }));

    isSheetConnected = true;
    hasLoadedFromSheet = true;
    saveData();
    updateKPIs();
    renderTable();
    renderCharts();
    refreshQuotaUI();
    setSyncStatus('connected', `Google Sheets • ${students.length} rekod`);

    if (showFeedback) {
      showToast(`Berjaya disegerak dengan Google Sheets (${students.length} rekod).`, 'success');
    }
  } catch (err) {
    console.warn('Gagal menyegerak Google Sheets:', err);
    isSheetConnected = false;
    if (!hasLoadedFromSheet && students.length === 0) {
      students = [...DEFAULT_STUDENTS];
      updateKPIs();
      renderTable();
      renderCharts();
    }
    setSyncStatus('offline', 'Mod Luar Talian (Cache)');
    if (showFeedback) {
      showToast(`Gagal sambung Google Sheets: ${err.message}`, 'error');
    }
  } finally {
    isSyncing = false;
    setSyncButtonLoading(false);
  }
}

// Muat naik 18 data contoh ke Google Sheet yang masih kosong
async function seedSampleToSheet() {
  if (isSyncing) return;
  isSyncing = true;
  setSyncButtonLoading(true);
  setSyncStatus('connecting', 'Memuat naik 18 rekod contoh...');

  try {
    await postToGoogleSheet({
      action: 'bulkAdd',
      students: DEFAULT_STUDENTS
    });
    showToast('18 rekod contoh berjaya dimasukkan ke Google Sheets.', 'success');
    isSyncing = false;
    await syncFromGoogleSheet(false);
  } catch (err) {
    isSyncing = false;
    setSyncButtonLoading(false);
    setSyncStatus('offline', 'Gagal muat naik');
    showToast(`Gagal muat naik data contoh: ${err.message}`, 'error');
  }
}

// Simpan data ke localStorage
function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (e) {
    console.warn('Tidak dapat menyimpan ke localStorage:', e);
  }
}

// Agihan automatik Rumah Sukan yang paling seimbang
function getAutoRumahSukan() {
  const counts = { Merah: 0, Biru: 0, Hijau: 0, Kuning: 0 };
  students.forEach(s => {
    if (Object.prototype.hasOwnProperty.call(counts, s.rumahSukan)) {
      counts[s.rumahSukan]++;
    }
  });
  return Object.entries(counts).sort((a, b) => a[1] - b[1])[0][0];
}

// Lencana warna Rumah Sukan / Unit
function getBadgeHtml(category, unitName) {
  const safeName = escapeHtml(unitName);
  if (category === 'rumahSukan') {
    const styles = {
      Merah: 'bg-red-100 text-red-700 border border-red-200',
      Biru: 'bg-blue-100 text-blue-700 border border-blue-200',
      Hijau: 'bg-green-100 text-green-800 border border-green-200',
      Kuning: 'bg-yellow-100 text-yellow-800 border border-yellow-300'
    };
    return `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${styles[unitName] || 'bg-gray-100 text-gray-700'}">${safeName}</span>`;
  }
  return `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 text-brandOrangeDark border border-orange-200/70">${safeName}</span>`;
}

// Kemas kini KPI
function updateKPIs() {
  document.getElementById('kpiTotal').textContent = students.length;
  document.getElementById('kpiBeruniform').textContent = `${UNITS.beruniform.length} Unit`;
  document.getElementById('kpiKelabSukan').textContent = `${UNITS.kelab.length + UNITS.sukan.length} Unit`;
  document.getElementById('kpiTahun4').textContent = tahun4Registrations.length;
}

// ==================== DATA PENDAFTARAN BAHARU TAHUN 4 (BERASINGAN) ====================
function loadTahun4Local() {
  try {
    const saved = localStorage.getItem(TAHUN4_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      tahun4Registrations = Array.isArray(parsed) ? parsed : [];
    } else {
      tahun4Registrations = [];
    }
  } catch (e) {
    tahun4Registrations = [];
  }
}

function saveTahun4Local() {
  try {
    localStorage.setItem(TAHUN4_STORAGE_KEY, JSON.stringify(tahun4Registrations));
  } catch (e) {
    console.warn('Tidak dapat menyimpan pendaftaran Tahun 4 ke localStorage:', e);
  }
}

function setTahun4SyncBadge(state, label) {
  const badge = document.getElementById('t4SyncBadge');
  if (!badge) return;

  const styles = {
    connecting: {
      box: 'bg-amber-50 text-amber-800 border-amber-200',
      dot: 'bg-amber-500 animate-pulse'
    },
    connected: {
      box: 'bg-green-50 text-brandGreen border-green-200',
      dot: 'bg-brandGreen'
    },
    local: {
      box: 'bg-orange-50 text-brandOrangeDark border-orange-200',
      dot: 'bg-brandOrange'
    }
  };
  const st = styles[state] || styles.connecting;
  badge.className = `inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${st.box}`;
  badge.innerHTML = `<span class="w-2 h-2 rounded-full ${st.dot}"></span><span>${escapeHtml(label)}</span>`;
}

async function syncTahun4FromSheet(showFeedback = false) {
  if (isSyncingTahun4) return;
  isSyncingTahun4 = true;
  setTahun4SyncBadge('connecting', 'Menyegerak pendaftaran...');

  try {
    const res = await fetch(`${GOOGLE_SHEET_URL}?action=listTahun4&_t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();

    if (!payload.ok || payload.type !== 'tahun4' || !Array.isArray(payload.data)) {
      tahun4SheetReady = false;
      setTahun4SyncBadge('local', 'Mod Tempatan • Kemas kini Code.gs');
      if (showFeedback) {
        showToast('Sila kemas kini & deploy semula Code.gs (New version) untuk segerak tab PendaftaranTahun4.', 'error');
      }
      return;
    }

    tahun4SheetReady = true;
    tahun4Registrations = payload.data.map(item => ({
      id: String(item.id ?? ''),
      nama: String(item.nama ?? ''),
      mykid: String(item.mykid ?? ''),
      kelas: String(item.kelas ?? ''),
      tahun: '4',
      jantina: String(item.jantina ?? ''),
      beruniform: String(item.beruniform ?? ''),
      kelab: String(item.kelab ?? ''),
      sukan: String(item.sukan ?? ''),
      tarikhDaftar: String(item.tarikhDaftar ?? '')
    }));

    saveTahun4Local();
    updateKPIs();
    refreshQuotaUI();
    renderTahun4Table();
    setTahun4SyncBadge('connected', `Google Sheets • ${tahun4Registrations.length} pendaftaran`);

    if (showFeedback) {
      showToast(`Pendaftaran Tahun 4 berjaya disegerak (${tahun4Registrations.length} rekod).`, 'success');
    }
  } catch (err) {
    tahun4SheetReady = false;
    setTahun4SyncBadge('local', 'Mod Tempatan (Cache)');
    if (showFeedback) {
      showToast(`Gagal segerak pendaftaran Tahun 4: ${err.message}`, 'error');
    }
  } finally {
    isSyncingTahun4 = false;
  }
}

function getFilteredTahun4() {
  const q = (document.getElementById('t4SearchInput')?.value || '').trim().toLowerCase();
  if (!q) return tahun4Registrations;
  return tahun4Registrations.filter(s =>
    `${s.nama} ${s.kelas} ${s.beruniform} ${s.kelab} ${s.sukan}`.toLowerCase().includes(q)
  );
}

function renderTahun4Table() {
  const tbody = document.getElementById('t4TableBody');
  const countEl = document.getElementById('t4CountInfo');
  if (!tbody || !countEl) return;

  const filtered = getFilteredTahun4();
  countEl.textContent = `Memaparkan ${filtered.length} daripada ${tahun4Registrations.length} pendaftaran baharu`;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="py-10 text-center text-gray-500">
          ${tahun4Registrations.length === 0
            ? 'Belum ada pendaftaran baharu Tahun 4 direkodkan.'
            : 'Tiada rekod sepadan dengan carian anda.'}
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map((s, idx) => {
    const safeId = escapeHtml(String(s.id));
    return `
      <tr class="hover:bg-orange-50/30 transition">
        <td class="py-3 px-4 font-semibold text-gray-500">${idx + 1}</td>
        <td class="py-3 px-4 font-semibold text-[#111827]">${escapeHtml(s.nama)}</td>
        <td class="py-3 px-4 text-gray-600 whitespace-nowrap">${escapeHtml(s.kelas)}</td>
        <td class="py-3 px-4 text-gray-700">${escapeHtml(s.beruniform)}</td>
        <td class="py-3 px-4 text-gray-700">${escapeHtml(s.kelab)}</td>
        <td class="py-3 px-4 text-gray-700">${escapeHtml(s.sukan)}</td>
        <td class="py-3 px-4 text-center">
          <button type="button" data-delete-t4="${safeId}" onclick="deleteTahun4Registration(this.dataset.deleteT4)" class="inline-flex items-center justify-center p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition" title="Padam pendaftaran" aria-label="Padam ${escapeHtml(s.nama)}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3m-7 0h10"/>
            </svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

async function deleteTahun4Registration(id) {
  const targetId = String(id);
  const target = tahun4Registrations.find(s => String(s.id) === targetId);
  if (!target) return;

  if (tahun4SheetReady) {
    try {
      await postToGoogleSheet({ action: 'deleteTahun4', id: targetId });
    } catch (err) {
      showToast(`Gagal memadam pendaftaran di Google Sheets: ${err.message}`, 'error');
      return;
    }
  }

  tahun4Registrations = tahun4Registrations.filter(s => String(s.id) !== targetId);
  saveTahun4Local();
  updateKPIs();
  refreshQuotaUI();
  renderTahun4Table();
  if (tahun4SheetReady) {
    setTahun4SyncBadge('connected', `Google Sheets • ${tahun4Registrations.length} pendaftaran`);
  }
  showToast(`Pendaftaran ${target.nama} telah dipadam.`, 'error');
}

function exportTahun4Csv() {
  const rows = getFilteredTahun4();
  if (rows.length === 0) {
    showToast('Tiada pendaftaran Tahun 4 untuk dieksport.', 'error');
    return;
  }

  const csvCell = val => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const headers = ['Bil', 'Nama Murid', 'No. MyKid / ID Delima', 'Kelas', 'Tahun', 'Jantina', 'Unit Beruniform', 'Kelab & Persatuan', 'Sukan & Permainan', 'Tarikh Daftar'];
  const lines = [headers.map(csvCell).join(',')];

  rows.forEach((s, idx) => {
    lines.push([
      idx + 1,
      s.nama,
      s.mykid,
      s.kelas,
      'Tahun 4',
      s.jantina,
      s.beruniform,
      s.kelab,
      s.sukan,
      s.tarikhDaftar
    ].map(csvCell).join(','));
  });

  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pendaftaran-baharu-tahun4-skpi2-2027.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast(`Fail CSV (${rows.length} pendaftaran) berjaya dimuat turun.`, 'success');
}

// ==================== PENGURUSAN KUOTA PENDAFTARAN BAHARU TAHUN 4 ====================
function normalizeUnitName(cat, rawName) {
  const val = String(rawName || '').trim();
  const aliases = UNIT_ALIASES[cat] || {};
  if (aliases[val]) return aliases[val];
  const lower = val.toLowerCase();
  const match = (UNITS[cat] || []).find(u => u.toLowerCase() === lower);
  return match || val;
}

// Kuota DIKIRA HANYA daripada Pendaftaran Baharu Tahun 4 (bukan senarai Keahlian sedia ada)
function getTahun4CountForUnit(cat, unit) {
  return tahun4Registrations.filter(s =>
    normalizeUnitName(cat, s[cat]) === unit
  ).length;
}

function getUnitQuotaInfo(cat, unit) {
  const max = (UNIT_QUOTAS[cat] && UNIT_QUOTAS[cat][unit]) || 0;
  const used = getTahun4CountForUnit(cat, unit);
  const remaining = Math.max(0, max - used);
  return { max, used, remaining, isFull: max > 0 && used >= max };
}

function populateRegistrationSelect(formPrefix, cat) {
  const select = document.getElementById(`${formPrefix}-${cat}`);
  if (!select) return;

  const prevValue = select.value;
  select.innerHTML = '';

  let firstAvailable = '';
  UNITS[cat].forEach(unit => {
    const { max, used, remaining, isFull } = getUnitQuotaInfo(cat, unit);
    const opt = document.createElement('option');
    opt.value = unit;
    opt.disabled = isFull;
    opt.textContent = isFull
      ? `${unit} (PENUH — ${used}/${max})`
      : `${unit} (Baki: ${remaining}/${max})`;
    if (!isFull && !firstAvailable) firstAvailable = unit;
    select.appendChild(opt);
  });

  if (!firstAvailable) {
    const closedOpt = document.createElement('option');
    closedOpt.value = '';
    closedOpt.textContent = '— Semua kuota unit penuh —';
    closedOpt.selected = true;
    closedOpt.disabled = true;
    select.insertBefore(closedOpt, select.firstChild);
    select.value = '';
    select.disabled = true;
    select.classList.add('bg-gray-100', 'opacity-60', 'cursor-not-allowed');
  } else {
    select.disabled = false;
    select.classList.remove('bg-gray-100', 'opacity-60', 'cursor-not-allowed');
    if (prevValue && UNITS[cat].includes(prevValue) && !getUnitQuotaInfo(cat, prevValue).isFull) {
      select.value = prevValue;
    } else {
      select.value = firstAvailable;
    }
  }

  updateQuotaHint(formPrefix, cat);
}

function getFullCategories() {
  return ['beruniform', 'kelab', 'sukan'].filter(cat =>
    UNITS[cat].every(unit => getUnitQuotaInfo(cat, unit).isFull)
  );
}

function syncRegistrationLockState(formPrefix) {
  const formId = formPrefix === 'modal' ? 'modalRegisterForm' : 'inlineRegisterForm';
  const form = document.getElementById(formId);
  if (!form) return;

  const fullCats = getFullCategories();
  const isClosed = fullCats.length > 0;

  const banner = document.getElementById(`${formPrefix}-closed-banner`);
  const reason = document.getElementById(`${formPrefix}-closed-reason`);
  if (banner) banner.classList.toggle('hidden', !isClosed);
  if (reason && isClosed) {
    const names = fullCats.map(c => CATEGORY_LABELS[c]).join(', ');
    reason.textContent = `Kuota bagi semua unit dalam ${names} telah penuh. Borang dikunci supaya murid tidak lagi boleh mengisi.`;
  }

  // Kunci atau buka semua medan input/dropdown/butang borang
  const controls = form.querySelectorAll('input, select, textarea, button[type="submit"], button[type="reset"]');
  controls.forEach(el => {
    if (el.tagName === 'SELECT' && ['beruniform', 'kelab', 'sukan'].includes(el.name)) {
      if (isClosed) {
        el.disabled = true;
        el.classList.add('bg-gray-100', 'opacity-60', 'cursor-not-allowed');
      }
      return;
    }
    el.disabled = isClosed;
    el.classList.toggle('opacity-60', isClosed);
    el.classList.toggle('cursor-not-allowed', isClosed);
    if (el.tagName === 'INPUT' || el.tagName === 'SELECT') {
      el.classList.toggle('bg-gray-100', isClosed);
    }
  });

  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) {
    const defaultLabel = formPrefix === 'modal' ? 'Daftar Sekarang' : 'Simpan & Daftar Keahlian';
    submitBtn.textContent = isClosed ? 'Pendaftaran Ditutup (Kuota Penuh)' : defaultLabel;
    submitBtn.classList.toggle('bg-gray-400', isClosed);
    submitBtn.classList.toggle('hover:bg-gray-400', isClosed);
    submitBtn.classList.toggle('bg-brandOrange', !isClosed);
    submitBtn.classList.toggle('hover:bg-brandOrangeDark', !isClosed);
  }
}

function updateQuotaHint(formPrefix, cat) {
  const select = document.getElementById(`${formPrefix}-${cat}`);
  const hint = document.getElementById(`${formPrefix}-quota-${cat}`);
  if (!select || !hint) return;

  const unit = select.value;
  if (!unit) {
    hint.textContent = 'Semua unit dalam kategori ini telah penuh.';
    hint.className = 'text-[11px] font-semibold mt-1 text-red-600';
    return;
  }

  const { max, used, remaining, isFull } = getUnitQuotaInfo(cat, unit);
  if (isFull) {
    hint.textContent = `Kuota PENUH (${used}/${max} murid Tahun 4). Sila pilih unit lain.`;
    hint.className = 'text-[11px] font-semibold mt-1 text-red-600';
  } else if (remaining <= 5) {
    hint.textContent = `Hampir penuh: baki ${remaining} tempat daripada ${max} (${used} berdaftar).`;
    hint.className = 'text-[11px] font-semibold mt-1 text-amber-700';
  } else {
    hint.textContent = `Kuota tersedia: baki ${remaining} tempat daripada ${max} (${used} berdaftar).`;
    hint.className = 'text-[11px] font-semibold mt-1 text-brandGreen';
  }
}

function renderQuotaOverview() {
  const container = document.getElementById('quotaOverviewContainer');
  if (!container) return;

  const cats = ['beruniform', 'kelab', 'sukan'];
  container.innerHTML = cats.map(cat => {
    const items = UNITS[cat];
    const totalUsed = items.reduce((s, u) => s + getUnitQuotaInfo(cat, u).used, 0);
    const totalMax = items.reduce((s, u) => s + getUnitQuotaInfo(cat, u).max, 0);

    return `
      <div class="rounded-2xl border border-gray-200 bg-brandBg/60 p-4 flex flex-col">
        <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-200">
          <h4 class="font-display font-bold text-sm text-[#111827]">${escapeHtml(CATEGORY_LABELS[cat])}</h4>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-brandGreen border border-green-200">${totalUsed}/${totalMax}</span>
        </div>
        <div class="space-y-3">
          ${items.map(unit => {
            const { max, used, remaining, isFull } = getUnitQuotaInfo(cat, unit);
            const pct = max > 0 ? Math.min(100, Math.round((used / max) * 100)) : 0;
            const barColor = isFull ? 'bg-red-500' : remaining <= 5 ? 'bg-amber-500' : 'bg-brandGreen';
            const badgeStyle = isFull
              ? 'bg-red-100 text-red-700'
              : remaining <= 5
                ? 'bg-amber-100 text-amber-800'
                : 'bg-green-100 text-brandGreen';

            return `
              <div>
                <div class="flex items-start justify-between gap-2 text-xs mb-1">
                  <span class="font-semibold text-gray-800 leading-snug">${escapeHtml(unit)}</span>
                  <span class="shrink-0 font-bold px-1.5 py-0.5 rounded-md text-[10px] ${badgeStyle}">${isFull ? 'PENUH' : `${used}/${max}`}</span>
                </div>
                <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div class="h-full ${barColor} rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                </div>
                <div class="text-[10px] text-gray-500 mt-0.5">${isFull ? 'Tiada kekosongan' : `Baki ${remaining} tempat`}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function refreshQuotaUI() {
  ['beruniform', 'kelab', 'sukan'].forEach(cat => {
    populateRegistrationSelect('inline', cat);
    populateRegistrationSelect('modal', cat);
  });
  syncRegistrationLockState('inline');
  syncRegistrationLockState('modal');
  renderQuotaOverview();
}

// Tukar Tab Direktori
function switchTab(tabKey) {
  if (!UNITS[tabKey]) return;
  currentTab = tabKey;

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.className = 'tab-btn px-4 py-2.5 rounded-xl text-sm font-bold transition bg-gray-100 text-gray-700 hover:bg-gray-200';
    btn.setAttribute('aria-selected', 'false');
  });

  const activeBtn = document.getElementById(`tab-${tabKey}`);
  if (activeBtn) {
    activeBtn.className = 'tab-btn px-4 py-2.5 rounded-xl text-sm font-bold transition bg-brandGreen text-white shadow-sm';
    activeBtn.setAttribute('aria-selected', 'true');
  }

  document.getElementById('activeCategoryLabel').textContent = `Kategori: ${CATEGORY_LABELS[tabKey]}`;

  // Kemas kini pilihan dropdown unit
  const filterUnit = document.getElementById('filterUnit');
  filterUnit.innerHTML = `<option value="Semua">Semua ${CATEGORY_LABELS[tabKey]}</option>`;
  UNITS[tabKey].forEach(u => {
    const opt = document.createElement('option');
    opt.value = u;
    opt.textContent = u;
    filterUnit.appendChild(opt);
  });

  renderTable();
}

// Dapatkan senarai murid ditapis mengikut carian/tahun/unit semasa
function getFilteredTableStudents() {
  const search = document.getElementById('searchInput').value.trim().toLowerCase();
  const tahun = document.getElementById('filterTahun').value;
  const unit = document.getElementById('filterUnit').value;

  return students.filter(s => {
    const matchSearch =
      s.nama.toLowerCase().includes(search) ||
      s.kelas.toLowerCase().includes(search);
    const matchTahun = tahun === 'Semua' || String(s.tahun) === tahun;
    const matchUnit = unit === 'Semua' || s[currentTab] === unit;
    return matchSearch && matchTahun && matchUnit;
  });
}

// Papar Jadual Keahlian
function renderTable() {
  const filtered = getFilteredTableStudents();
  const tbody = document.getElementById('memberTableBody');
  document.getElementById('tableCountInfo').textContent = `Memaparkan ${filtered.length} daripada ${students.length} ahli`;

  if (filtered.length === 0) {
    if (students.length === 0 && isSheetConnected) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="py-10 px-4 text-center text-gray-500 space-y-3">
            <p class="font-medium text-gray-700">Google Sheets berjaya disambung, tetapi helaian <strong>Keahlian</strong> masih kosong.</p>
            <p class="text-xs text-gray-500">Daftar murid baharu melalui borang atau masukkan 18 rekod contoh untuk bermula.</p>
            <button type="button" onclick="seedSampleToSheet()" class="inline-flex items-center gap-2 bg-brandGreen hover:bg-brandGreenDark text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition">
              <span>Masukkan 18 Rekod Contoh ke Google Sheets</span>
            </button>
          </td>
        </tr>
      `;
    } else if (students.length === 0 && isSyncing) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="py-10 text-center text-gray-500">
            Sedang memuatkan data daripada Google Sheets...
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="py-10 text-center text-gray-500">
            Tiada rekod keahlian ditemui bagi carian/penapis ini.
          </td>
        </tr>
      `;
    }
    return;
  }

  tbody.innerHTML = filtered.map((s, idx) => {
    const tahunBadge =
      String(s.tahun) === '4'
        ? 'bg-orange-100 text-brandOrange'
        : String(s.tahun) === '5'
          ? 'bg-green-100 text-brandGreen'
          : 'bg-slate-200 text-brandSlate';
    const safeId = escapeHtml(String(s.id));

    return `
      <tr class="hover:bg-orange-50/30 transition">
        <td class="py-3.5 px-4 font-semibold text-gray-500">${idx + 1}</td>
        <td class="py-3.5 px-4 font-semibold text-[#111827]">${escapeHtml(s.nama)}</td>
        <td class="py-3.5 px-4 text-gray-600">${escapeHtml(s.kelas)}</td>
        <td class="py-3.5 px-4">
          <span class="inline-flex px-2.5 py-0.5 rounded-lg text-xs font-bold ${tahunBadge}">
            Tahun ${escapeHtml(s.tahun)}
          </span>
        </td>
        <td class="py-3.5 px-4 text-gray-600">${escapeHtml(s.jantina)}</td>
        <td class="py-3.5 px-4">${getBadgeHtml(currentTab, s[currentTab])}</td>
        <td class="py-3.5 px-4 text-center">
          <button type="button" data-delete-id="${safeId}" onclick="deleteStudent(this.dataset.deleteId)" class="inline-flex items-center justify-center p-2 rounded-lg text-red-600 hover:bg-red-50 transition" title="Padam ahli" aria-label="Padam ${escapeHtml(s.nama)}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3m-7 0h10"/>
            </svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// Eksport senarai semasa ke CSV
function exportCsv() {
  const rows = getFilteredTableStudents();
  if (rows.length === 0) {
    showToast('Tiada rekod untuk dieksport.', 'error');
    return;
  }

  const csvCell = val => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const headers = ['Bil', 'Nama Murid', 'No. MyKid / ID Delima', 'Kelas', 'Tahun', 'Jantina', 'Unit Beruniform', 'Kelab & Persatuan', 'Sukan & Permainan', 'Rumah Sukan'];
  const lines = [headers.map(csvCell).join(',')];

  rows.forEach((s, idx) => {
    lines.push([
      idx + 1,
      s.nama,
      s.mykid,
      s.kelas,
      `Tahun ${s.tahun}`,
      s.jantina,
      s.beruniform,
      s.kelab,
      s.sukan,
      s.rumahSukan
    ].map(csvCell).join(','));
  });

  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `kokurikulum-skpi2-${currentTab}-2027.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast(`Fail CSV (${rows.length} rekod) berjaya dimuat turun.`, 'success');
}

// Padam Murid (segerak terus dengan Google Sheets)
async function deleteStudent(id) {
  const targetId = String(id);
  const target = students.find(s => String(s.id) === targetId);
  if (!target) return;

  const btn = document.querySelector(`button[data-delete-id="${CSS.escape(targetId)}"]`);
  if (btn) {
    btn.disabled = true;
    btn.classList.add('opacity-40');
  }

  try {
    await postToGoogleSheet({ action: 'delete', id: targetId });
    students = students.filter(s => String(s.id) !== targetId);
    saveData();
    updateKPIs();
    renderTable();
    renderCharts();
    refreshQuotaUI();
    setSyncStatus('connected', `Google Sheets • ${students.length} rekod`);
    showToast(`Rekod ${target.nama} telah dipadam dari Google Sheets.`, 'error');
  } catch (err) {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('opacity-40');
    }
    showToast(`Gagal memadam di Google Sheets: ${err.message}`, 'error');
  }
}

// Kendali Borang Pendaftaran (Inline & Modal)
async function handleFormSubmit(event, source) {
  event.preventDefault();
  const fullCats = getFullCategories();
  if (fullCats.length > 0) {
    refreshQuotaUI();
    showToast('Pendaftaran Tahun 4 telah ditutup kerana semua kuota unit sudah penuh.', 'error');
    return;
  }

  const form = event.target;
  const fd = new FormData(form);
  const nama = String(fd.get('nama') || '').trim();
  if (!nama) return;

  const selectedBeruniform = String(fd.get('beruniform') || '');
  const selectedKelab = String(fd.get('kelab') || '');
  const selectedSukan = String(fd.get('sukan') || '');

  // Semak kuota Tahun 4 sebelum menghantar
  const quotaChecks = [
    { cat: 'beruniform', unit: selectedBeruniform },
    { cat: 'kelab', unit: selectedKelab },
    { cat: 'sukan', unit: selectedSukan }
  ];
  for (const q of quotaChecks) {
    if (!q.unit) {
      showToast(`Sila pilih ${CATEGORY_LABELS[q.cat]} yang masih ada kekosongan.`, 'error');
      return;
    }
    const info = getUnitQuotaInfo(q.cat, q.unit);
    if (info.isFull) {
      showToast(`Kuota Tahun 4 bagi ${q.unit} telah PENUH (${info.used}/${info.max}). Sila pilih unit lain.`, 'error');
      refreshQuotaUI();
      return;
    }
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  const originalLabel = submitBtn ? submitBtn.textContent : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Menyimpan...';
    submitBtn.classList.add('opacity-70', 'cursor-wait');
  }

  const draftStudent = {
    id: `t4-${Date.now()}`,
    nama,
    mykid: String(fd.get('mykid') || '').trim(),
    kelas: String(fd.get('kelas') || ''),
    tahun: '4',
    jantina: String(fd.get('jantina') || ''),
    beruniform: selectedBeruniform,
    kelab: selectedKelab,
    sukan: selectedSukan,
    tarikhDaftar: new Date().toLocaleString('ms-MY')
  };

  let savedToCloud = false;
  try {
    const res = await postToGoogleSheet({
      action: 'addTahun4',
      student: draftStudent
    });
    const savedStudent = res.record || draftStudent;
    tahun4Registrations.unshift(savedStudent);
    tahun4SheetReady = true;
    savedToCloud = true;
    setTahun4SyncBadge('connected', `Google Sheets • ${tahun4Registrations.length} pendaftaran`);
  } catch (err) {
    const msg = String(err.message || '');
    // Jika kuota penuh di pelayan, segerak semula & jangan simpan tempatan
    if (msg.toUpperCase().includes('PENUH')) {
      showToast(msg, 'error');
      await syncTahun4FromSheet(false);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-70', 'cursor-wait');
      }
      syncRegistrationLockState(source);
      return;
    }
    // Fallback simpanan tempatan jika Code.gs belum dikemas kini atau luar talian
    tahun4Registrations.unshift(draftStudent);
    setTahun4SyncBadge('local', 'Mod Tempatan • Kemas kini Code.gs');
  } finally {
    saveTahun4Local();
    updateKPIs();
    refreshQuotaUI();
    renderTahun4Table();

    if (savedToCloud || getFullCategories().length === 0) {
      form.reset();
    }
    refreshQuotaUI();

    if (submitBtn) {
      submitBtn.classList.remove('opacity-70', 'cursor-wait');
    }
    syncRegistrationLockState(source);

    if (source === 'modal' && getFullCategories().length === 0) closeModal();
    if (savedToCloud) {
      showToast(`Pendaftaran Tahun 4 berjaya disimpan ke Google Sheets: ${draftStudent.nama}.`, 'success');
    } else {
      showToast(`Pendaftaran ${draftStudent.nama} disimpan secara tempatan (kemas kini Code.gs untuk simpan ke Google Sheets).`, 'success');
    }
  }
}

// Kemas kini Dropdown Unit Statistik
function updateStatUnitOptions() {
  const cat = document.getElementById('statCategoryFilter').value;
  const unitSelect = document.getElementById('statUnitFilter');
  unitSelect.innerHTML = '<option value="Semua">Semua Unit</option>';

  if (cat !== 'semua' && UNITS[cat]) {
    unitSelect.disabled = false;
    UNITS[cat].forEach(u => {
      const opt = document.createElement('option');
      opt.value = u;
      opt.textContent = u;
      unitSelect.appendChild(opt);
    });
  } else {
    unitSelect.disabled = true;
  }
}

// Lukis Carta Pie & Bar menggunakan Chart.js
function renderCharts() {
  if (typeof Chart === 'undefined') return;

  const cat = document.getElementById('statCategoryFilter').value;
  const unit = document.getElementById('statUnitFilter').value;

  const filtered = students.filter(s => {
    if (cat === 'semua') return true;
    if (unit === 'Semua') return true;
    return s[cat] === unit;
  });

  const t4 = filtered.filter(s => String(s.tahun) === '4').length;
  const t5 = filtered.filter(s => String(s.tahun) === '5').length;
  const t6 = filtered.filter(s => String(s.tahun) === '6').length;
  const total = t4 + t5 + t6;

  const pct = val => (total === 0 ? 0 : Math.round((val / total) * 100));
  document.getElementById('statT4').textContent = `${t4} (${pct(t4)}%)`;
  document.getElementById('statT5').textContent = `${t5} (${pct(t5)}%)`;
  document.getElementById('statT6').textContent = `${t6} (${pct(t6)}%)`;

  document.getElementById('pieSubtitle').textContent =
    cat === 'semua'
      ? `Keseluruhan (${total} murid)`
      : unit === 'Semua'
        ? `${CATEGORY_LABELS[cat]} (${total} murid)`
        : `${CATEGORY_LABELS[cat]}: ${unit} (${total} murid)`;

  // Pie Chart
  const pieCanvas = document.getElementById('yearPieChart');
  const pieEmpty = document.getElementById('pieEmptyState');
  if (yearPieChartInstance) yearPieChartInstance.destroy();

  if (total === 0) {
    pieCanvas.classList.add('opacity-0');
    pieEmpty.classList.remove('hidden');
  } else {
    pieCanvas.classList.remove('opacity-0');
    pieEmpty.classList.add('hidden');
    const pieCtx = pieCanvas.getContext('2d');

    yearPieChartInstance = new Chart(pieCtx, {
      type: 'doughnut',
      data: {
        labels: ['Tahun 4', 'Tahun 5', 'Tahun 6'],
        datasets: [{
          data: [t4, t5, t6],
          backgroundColor: ['#F37021', '#0B6E34', '#1E293B'],
          borderWidth: 3,
          borderColor: '#FFFFFF',
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '55%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              padding: 16,
              font: { family: 'Inter', weight: '600', size: 12 }
            }
          },
          tooltip: {
            callbacks: {
              label: ctx => {
                const val = ctx.raw || 0;
                const p = total === 0 ? 0 : ((val / total) * 100).toFixed(1);
                return ` ${ctx.label}: ${val} murid (${p}%)`;
              }
            }
          }
        }
      }
    });
  }

  // Bar Chart (Taburan Mengikut Unit)
  const barCat = cat === 'semua' ? 'rumahSukan' : cat;
  const barLabels = UNITS[barCat];
  const barData = barLabels.map(u => students.filter(s => s[barCat] === u).length);
  const barColors = barCat === 'rumahSukan'
    ? ['#DC2626', '#2563EB', '#0B6E34', '#EAB308']
    : barLabels.map((_, i) => (i % 2 === 0 ? '#0B6E34' : '#F37021'));

  document.getElementById('barSubtitle').textContent = `Taburan ahli bagi setiap unit dalam ${CATEGORY_LABELS[barCat]}`;

  const barCtx = document.getElementById('unitBarChart').getContext('2d');
  if (unitBarChartInstance) unitBarChartInstance.destroy();

  unitBarChartInstance = new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: barLabels,
      datasets: [{
        label: 'Bilangan Ahli',
        data: barData,
        backgroundColor: barColors,
        borderRadius: 10,
        maxBarThickness: 54
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.raw} murid berdaftar`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1, precision: 0, font: { family: 'Inter', size: 11 } },
          grid: { color: 'rgba(15, 23, 42, 0.06)' }
        },
        x: {
          ticks: { font: { family: 'Inter', weight: '600', size: 11 } },
          grid: { display: false }
        }
      }
    }
  });
}

// Kawalan Modal & Menu Mobile
function openModal() {
  refreshQuotaUI();
  const modal = document.getElementById('registerModal');
  modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
  const firstInput = modal.querySelector('input[name="nama"]');
  if (firstInput && !firstInput.disabled) setTimeout(() => firstInput.focus(), 50);
}

function closeModal() {
  const modal = document.getElementById('registerModal');
  modal.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}

function handleModalBackdropClick(event) {
  if (event.target.id === 'registerModal') {
    closeModal();
  }
}

function toggleMobileMenu(forceState) {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('mobileMenuBtn');
  const willOpen = typeof forceState === 'boolean' ? forceState : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !willOpen);
  if (btn) btn.setAttribute('aria-expanded', String(willOpen));
}

// Toast Notification
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  const bg = type === 'success' ? 'bg-brandGreen text-white' : 'bg-red-600 text-white';
  toast.className = `toast-enter pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold ${bg}`;
  toast.innerHTML = `
    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
      ${type === 'success'
        ? '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>'
        : '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>'}
    </svg>
    <span>${escapeHtml(message)}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3500);
}

// Tutup modal dengan kekunci Escape
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const modal = document.getElementById('registerModal');
    if (modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
    const reportModal = document.getElementById('reportViewModal');
    if (reportModal && !reportModal.classList.contains('hidden')) {
      closeReportModal();
    }
  }
});

// ==================== MODUL LAPORAN PERJUMPAAN MINGGUAN ====================
const REPORTS_STORAGE_KEY = 'skpi2_laporan_mingguan_2027';
let reports = [];
let reportsSheetReady = false;
let isSyncingReports = false;
let currentUnitMembers = [];
let reportAttendanceCheckedIds = new Set();

function getUnitMembers(cat, unit) {
  if (!cat || !unit) return [];
  return students
    .filter(s => s[cat] === unit)
    .sort((a, b) => {
      const ta = Number(a.tahun) || 0;
      const tb = Number(b.tahun) || 0;
      if (ta !== tb) return ta - tb;
      const ka = String(a.kelas || '').localeCompare(String(b.kelas || ''));
      if (ka !== 0) return ka;
      return String(a.nama || '').localeCompare(String(b.nama || ''));
    });
}

function autoFillReportTotalMembers() {
  const cat = document.getElementById('rep-kategori')?.value;
  const unit = document.getElementById('rep-unit')?.value;
  if (!cat || !unit) return;

  currentUnitMembers = getUnitMembers(cat, unit);
  reportAttendanceCheckedIds = new Set();

  const unitBadge = document.getElementById('attendanceChecklistUnitBadge');
  if (unitBadge) unitBadge.textContent = unit;

  const searchInput = document.getElementById('attendanceSearch');
  if (searchInput) searchInput.value = '';

  const totalInput = document.getElementById('rep-jumlahAhli');
  const hadirInput = document.getElementById('rep-hadir');
  if (totalInput) totalInput.value = currentUnitMembers.length;
  if (hadirInput) hadirInput.value = 0;

  renderAttendanceChecklist();
  updateReportAttendanceSummary();
  updateReportAttendancePreview();
}

function toggleMemberAttendance(id, checked) {
  const key = String(id);
  if (checked) {
    reportAttendanceCheckedIds.add(key);
  } else {
    reportAttendanceCheckedIds.delete(key);
  }

  const hadirInput = document.getElementById('rep-hadir');
  const totalInput = document.getElementById('rep-jumlahAhli');
  if (hadirInput) hadirInput.value = reportAttendanceCheckedIds.size;
  if (totalInput && currentUnitMembers.length > 0) {
    totalInput.value = currentUnitMembers.length;
  }

  // Kemas kini label status pada baris yang diklik tanpa hilang fokus carian
  const pill = document.querySelector(`[data-att-pill="${CSS.escape(key)}"]`);
  if (pill) {
    pill.textContent = checked ? 'Hadir' : 'Tidak Hadir';
    pill.className = checked
      ? 'shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-100 text-brandGreen'
      : 'shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gray-100 text-gray-500';
  }

  const row = document.querySelector(`[data-att-row="${CSS.escape(key)}"]`);
  if (row) {
    row.classList.toggle('bg-green-50/70', checked);
  }

  updateReportAttendanceSummary();
  updateReportAttendancePreview();
}

function markAllAttendance(present) {
  if (currentUnitMembers.length === 0) return;
  if (present) {
    reportAttendanceCheckedIds = new Set(currentUnitMembers.map(m => String(m.id)));
  } else {
    reportAttendanceCheckedIds = new Set();
  }

  const hadirInput = document.getElementById('rep-hadir');
  const totalInput = document.getElementById('rep-jumlahAhli');
  if (hadirInput) hadirInput.value = reportAttendanceCheckedIds.size;
  if (totalInput) totalInput.value = currentUnitMembers.length;

  renderAttendanceChecklist();
  updateReportAttendanceSummary();
  updateReportAttendancePreview();
}

function updateReportAttendanceSummary() {
  const badge = document.getElementById('attendanceChecklistSummary');
  if (!badge) return;
  badge.textContent = `${reportAttendanceCheckedIds.size} / ${currentUnitMembers.length} Hadir`;
}

function renderAttendanceChecklist() {
  const container = document.getElementById('attendanceChecklistBody');
  if (!container) return;

  if (currentUnitMembers.length === 0) {
    container.innerHTML = `
      <div class="py-7 px-4 text-center text-xs sm:text-sm text-gray-500">
        Tiada ahli berdaftar dalam unit ini lagi. Anda masih boleh mengisi bilangan <strong>Hadir</strong> dan <strong>Jml. Ahli</strong> secara manual, atau daftar ahli dahulu di bahagian <strong>Direktori Keahlian</strong>.
      </div>
    `;
    return;
  }

  const search = (document.getElementById('attendanceSearch')?.value || '').trim().toLowerCase();
  const visible = currentUnitMembers.filter(m =>
    !search ||
    String(m.nama || '').toLowerCase().includes(search) ||
    String(m.kelas || '').toLowerCase().includes(search)
  );

  if (visible.length === 0) {
    container.innerHTML = `
      <div class="py-6 px-4 text-center text-xs sm:text-sm text-gray-500">
        Tiada ahli sepadan dengan carian "${escapeHtml(search)}".
      </div>
    `;
    return;
  }

  container.innerHTML = visible.map((m, idx) => {
    const idStr = String(m.id);
    const safeId = escapeHtml(idStr);
    const isChecked = reportAttendanceCheckedIds.has(idStr);
    const tahunBadge =
      String(m.tahun) === '4'
        ? 'bg-orange-100 text-brandOrange'
        : String(m.tahun) === '5'
          ? 'bg-green-100 text-brandGreen'
          : 'bg-slate-200 text-brandSlate';

    return `
      <label data-att-row="${safeId}" class="flex items-center justify-between gap-3 px-3.5 py-2.5 cursor-pointer hover:bg-green-50/50 transition ${isChecked ? 'bg-green-50/70' : ''}">
        <div class="flex items-center gap-3 min-w-0">
          <input
            type="checkbox"
            class="w-4 h-4 rounded accent-brandGreen cursor-pointer shrink-0"
            data-att-id="${safeId}"
            ${isChecked ? 'checked' : ''}
            onchange="toggleMemberAttendance(this.dataset.attId, this.checked)"
          />
          <span class="text-xs font-semibold text-gray-400 w-6 shrink-0">${idx + 1}.</span>
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-semibold text-[#111827] truncate">${escapeHtml(m.nama)}</div>
            <div class="flex flex-wrap items-center gap-1.5 mt-0.5">
              <span class="text-[11px] text-gray-500">${escapeHtml(m.kelas)}</span>
              <span class="inline-flex px-1.5 py-0 rounded text-[10px] font-bold ${tahunBadge}">T${escapeHtml(m.tahun)}</span>
            </div>
          </div>
        </div>
        <span data-att-pill="${safeId}" class="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${isChecked ? 'bg-green-100 text-brandGreen' : 'bg-gray-100 text-gray-500'}">
          ${isChecked ? 'Hadir' : 'Tidak Hadir'}
        </span>
      </label>
    `;
  }).join('');
}

function parseKehadiranField(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string' && val.trim().startsWith('[')) {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }
  return [];
}

function loadReportsLocal() {
  try {
    const saved = localStorage.getItem(REPORTS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      reports = Array.isArray(parsed) ? parsed : [];
    } else {
      reports = [];
    }
  } catch (e) {
    reports = [];
  }
}

function saveReportsLocal() {
  try {
    localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
  } catch (e) {
    console.warn('Tidak dapat menyimpan laporan ke localStorage:', e);
  }
}

function setReportSyncBadge(state, label) {
  const badge = document.getElementById('reportSyncBadge');
  if (!badge) return;

  const styles = {
    connecting: {
      box: 'bg-amber-50 text-amber-800 border-amber-200',
      dot: 'bg-amber-500 animate-pulse'
    },
    connected: {
      box: 'bg-green-50 text-brandGreen border-green-200',
      dot: 'bg-brandGreen'
    },
    local: {
      box: 'bg-orange-50 text-brandOrangeDark border-orange-200',
      dot: 'bg-brandOrange'
    }
  };
  const st = styles[state] || styles.connecting;
  badge.className = `inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${st.box}`;
  badge.innerHTML = `<span class="w-2 h-2 rounded-full ${st.dot}"></span><span>${escapeHtml(label)}</span>`;
}

function setDefaultReportDate() {
  const dateInput = document.getElementById('rep-tarikh');
  if (dateInput && !dateInput.value) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }
}

function formatDisplayDate(isoDate) {
  if (!isoDate) return '-';
  const parts = String(isoDate).split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function calcAttendancePct(hadir, jumlah) {
  const h = Number(hadir) || 0;
  const j = Number(jumlah) || 0;
  if (j <= 0) return 0;
  return Math.min(100, Math.round((h / j) * 1000) / 10);
}

function updateReportUnitOptions() {
  const cat = document.getElementById('rep-kategori').value;
  const unitSelect = document.getElementById('rep-unit');
  if (!unitSelect) return;

  unitSelect.innerHTML = '';
  (UNITS[cat] || []).forEach(u => {
    const opt = document.createElement('option');
    opt.value = u;
    opt.textContent = u;
    unitSelect.appendChild(opt);
  });
  autoFillReportTotalMembers();
}

function updateReportFilterUnits() {
  const cat = document.getElementById('reportFilterKategori').value;
  const unitSelect = document.getElementById('reportFilterUnit');
  if (!unitSelect) return;

  unitSelect.innerHTML = '<option value="Semua">Semua Unit</option>';
  if (cat !== 'Semua' && UNITS[cat]) {
    UNITS[cat].forEach(u => {
      const opt = document.createElement('option');
      opt.value = u;
      opt.textContent = u;
      unitSelect.appendChild(opt);
    });
  }
}

function updateReportAttendancePreview() {
  const hadir = Number(document.getElementById('rep-hadir')?.value) || 0;
  const jumlah = Number(document.getElementById('rep-jumlahAhli')?.value) || 0;
  const badge = document.getElementById('reportPctPreview');
  if (!badge) return;

  const pct = calcAttendancePct(hadir, jumlah);
  badge.textContent = `Kehadiran: ${pct}%`;

  if (jumlah === 0) {
    badge.className = 'shrink-0 inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gray-100 text-gray-600 border border-gray-200';
  } else if (pct >= 80) {
    badge.className = 'shrink-0 inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-extrabold bg-green-50 text-brandGreen border border-green-200';
  } else if (pct >= 60) {
    badge.className = 'shrink-0 inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-extrabold bg-amber-50 text-amber-800 border border-amber-200';
  } else {
    badge.className = 'shrink-0 inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-extrabold bg-red-50 text-red-700 border border-red-200';
  }
}

function updateReportKPIs() {
  document.getElementById('reportKpiTotal').textContent = reports.length;

  if (reports.length === 0) {
    document.getElementById('reportKpiAttendance').textContent = '0%';
    document.getElementById('reportKpiLatest').textContent = 'Belum ada';
    return;
  }

  const totalPct = reports.reduce((sum, r) => sum + calcAttendancePct(r.hadir, r.jumlahAhli), 0);
  const avgPct = Math.round((totalPct / reports.length) * 10) / 10;
  document.getElementById('reportKpiAttendance').textContent = `${avgPct}%`;
  document.getElementById('reportKpiLatest').textContent = `${reports[0].unit} (${reports[0].minggu})`;
}

function getFilteredReports() {
  const search = (document.getElementById('reportSearch')?.value || '').trim().toLowerCase();
  const cat = document.getElementById('reportFilterKategori')?.value || 'Semua';
  const unit = document.getElementById('reportFilterUnit')?.value || 'Semua';

  return reports.filter(r => {
    const matchCat = cat === 'Semua' || r.kategori === cat;
    const matchUnit = unit === 'Semua' || r.unit === unit;
    const haystack = `${r.unit} ${r.minggu} ${r.aktiviti} ${r.guru} ${r.pelapor} ${r.tempat}`.toLowerCase();
    const matchSearch = !search || haystack.includes(search);
    return matchCat && matchUnit && matchSearch;
  });
}

function renderReportsTable() {
  const filtered = getFilteredReports();
  const tbody = document.getElementById('reportsTableBody');
  const countEl = document.getElementById('reportCountInfo');
  if (!tbody || !countEl) return;

  countEl.textContent = `Memaparkan ${filtered.length} daripada ${reports.length} laporan`;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="py-10 text-center text-gray-500">
          ${reports.length === 0
            ? 'Belum ada laporan perjumpaan mingguan direkodkan. Lengkapkan borang di atas untuk bermula.'
            : 'Tiada laporan ditemui bagi carian/penapis ini.'}
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(r => {
    const pct = calcAttendancePct(r.hadir, r.jumlahAhli);
    const pctClass = pct >= 80
      ? 'bg-green-100 text-brandGreen'
      : pct >= 60
        ? 'bg-amber-100 text-amber-800'
        : 'bg-red-100 text-red-700';
    const safeId = escapeHtml(String(r.id));

    return `
      <tr class="hover:bg-orange-50/30 transition align-top">
        <td class="py-3.5 px-4 whitespace-nowrap">
          <div class="font-bold text-[#111827]">${escapeHtml(r.minggu)}</div>
          <div class="text-xs text-gray-500 mt-0.5">${escapeHtml(formatDisplayDate(r.tarikh))}</div>
        </td>
        <td class="py-3.5 px-4">
          <span class="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-50 text-brandOrangeDark border border-orange-200/70">
            ${escapeHtml(r.unit)}
          </span>
          <div class="text-[11px] text-gray-500 mt-1">${escapeHtml(CATEGORY_LABELS[r.kategori] || r.kategori)}</div>
        </td>
        <td class="py-3.5 px-4 max-w-xs">
          <p class="text-xs sm:text-sm text-gray-800 line-clamp-2">${escapeHtml(r.aktiviti)}</p>
          <p class="text-[11px] text-gray-500 mt-1">Tempat: ${escapeHtml(r.tempat)}</p>
        </td>
        <td class="py-3.5 px-4 whitespace-nowrap">
          <div class="font-bold text-[#111827] text-xs sm:text-sm">${escapeHtml(r.hadir)} / ${escapeHtml(r.jumlahAhli)}</div>
          <span class="inline-flex mt-1 px-2 py-0.5 rounded-md text-[11px] font-bold ${pctClass}">${pct}%</span>
        </td>
        <td class="py-3.5 px-4">
          <div class="text-xs sm:text-sm font-medium text-gray-800">${escapeHtml(r.pelapor)}</div>
          <div class="text-[11px] text-gray-500 mt-0.5">${escapeHtml(r.masa)}</div>
        </td>
        <td class="py-3.5 px-4 text-center whitespace-nowrap">
          <div class="inline-flex items-center gap-1">
            <button type="button" data-view-report="${safeId}" onclick="openReportModal(this.dataset.viewReport)" class="inline-flex items-center justify-center p-2 rounded-lg text-brandGreen hover:bg-green-50 transition" title="Lihat & Cetak" aria-label="Lihat laporan ${escapeHtml(r.unit)} ${escapeHtml(r.minggu)}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </button>
            <button type="button" data-delete-report="${safeId}" onclick="deleteReport(this.dataset.deleteReport)" class="inline-flex items-center justify-center p-2 rounded-lg text-red-600 hover:bg-red-50 transition" title="Padam laporan" aria-label="Padam laporan ${escapeHtml(r.unit)} ${escapeHtml(r.minggu)}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3m-7 0h10"/>
              </svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

async function syncReportsFromSheet(showFeedback = false) {
  if (isSyncingReports) return;
  isSyncingReports = true;
  setReportSyncBadge('connecting', 'Menyegerak laporan...');

  try {
    const res = await fetch(`${GOOGLE_SHEET_URL}?action=listReports&_t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();

    // Semak jika versi Code.gs sudah menyokong tab LaporanMingguan
    if (!payload.ok || payload.type !== 'reports' || !Array.isArray(payload.data)) {
      reportsSheetReady = false;
      setReportSyncBadge('local', 'Mod Tempatan • Kemas kini Code.gs');
      if (showFeedback) {
        showToast('Sila kemas kini & deploy semula Code.gs (New version) untuk segerak laporan ke Google Sheets.', 'error');
      }
      return;
    }

    reportsSheetReady = true;
    reports = payload.data.map(r => ({
      id: String(r.id ?? ''),
      kategori: String(r.kategori ?? ''),
      unit: String(r.unit ?? ''),
      minggu: String(r.minggu ?? ''),
      tarikh: String(r.tarikh ?? ''),
      masa: String(r.masa ?? ''),
      tempat: String(r.tempat ?? ''),
      hadir: String(r.hadir ?? '0'),
      jumlahAhli: String(r.jumlahAhli ?? '0'),
      guru: String(r.guru ?? ''),
      aktiviti: String(r.aktiviti ?? ''),
      refleksi: String(r.refleksi ?? ''),
      pelapor: String(r.pelapor ?? ''),
      tarikhHantar: String(r.tarikhHantar ?? ''),
      kehadiran: parseKehadiranField(r.kehadiran)
    }));

    saveReportsLocal();
    updateReportKPIs();
    renderReportsTable();
    setReportSyncBadge('connected', `Google Sheets • ${reports.length} laporan`);

    if (showFeedback) {
      showToast(`Laporan berjaya disegerak (${reports.length} rekod).`, 'success');
    }
  } catch (err) {
    reportsSheetReady = false;
    setReportSyncBadge('local', 'Mod Tempatan (Cache)');
    if (showFeedback) {
      showToast(`Gagal segerak laporan: ${err.message}`, 'error');
    }
  } finally {
    isSyncingReports = false;
  }
}

async function handleReportSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const fd = new FormData(form);

  const submitBtn = form.querySelector('button[type="submit"]');
  const origText = submitBtn ? submitBtn.textContent : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Menyimpan...';
    submitBtn.classList.add('opacity-70', 'cursor-wait');
  }

  const kehadiranSnapshot = currentUnitMembers.map(m => ({
    id: String(m.id),
    nama: String(m.nama || ''),
    kelas: String(m.kelas || ''),
    tahun: String(m.tahun || ''),
    hadir: reportAttendanceCheckedIds.has(String(m.id))
  }));

  const draftReport = {
    id: `rep-${Date.now()}`,
    kategori: String(fd.get('kategori') || ''),
    unit: String(fd.get('unit') || ''),
    minggu: String(fd.get('minggu') || ''),
    tarikh: String(fd.get('tarikh') || ''),
    masa: String(fd.get('masa') || '').trim(),
    tempat: String(fd.get('tempat') || '').trim(),
    hadir: String(fd.get('hadir') || '0'),
    jumlahAhli: String(fd.get('jumlahAhli') || '0'),
    guru: String(fd.get('guru') || '').trim(),
    aktiviti: String(fd.get('aktiviti') || '').trim(),
    refleksi: String(fd.get('refleksi') || '').trim(),
    pelapor: String(fd.get('pelapor') || '').trim(),
    tarikhHantar: new Date().toLocaleString('ms-MY'),
    kehadiran: kehadiranSnapshot
  };

  let savedToCloud = false;
  try {
    const res = await postToGoogleSheet({
      action: 'addReport',
      report: draftReport
    });
    const record = res.record || draftReport;
    reports.unshift(record);
    reportsSheetReady = true;
    savedToCloud = true;
    setReportSyncBadge('connected', `Google Sheets • ${reports.length} laporan`);
  } catch (err) {
    // Fallback simpanan tempatan jika Code.gs belum dikemas kini atau luar talian
    reports.unshift(draftReport);
    setReportSyncBadge('local', 'Mod Tempatan • Kemas kini Code.gs');
  } finally {
    saveReportsLocal();
    updateReportKPIs();
    renderReportsTable();

    form.reset();
    setDefaultReportDate();
    updateReportUnitOptions();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
      submitBtn.classList.remove('opacity-70', 'cursor-wait');
    }

    if (savedToCloud) {
      showToast(`Laporan ${draftReport.unit} (${draftReport.minggu}) disimpan ke Google Sheets.`, 'success');
    } else {
      showToast(`Laporan ${draftReport.unit} disimpan secara tempatan (kemas kini Code.gs untuk simpan ke Google Sheets).`, 'success');
    }
  }
}

async function deleteReport(id) {
  const targetId = String(id);
  const target = reports.find(r => String(r.id) === targetId);
  if (!target) return;

  if (reportsSheetReady) {
    try {
      await postToGoogleSheet({ action: 'deleteReport', id: targetId });
    } catch (err) {
      showToast(`Gagal memadam laporan di Google Sheets: ${err.message}`, 'error');
      return;
    }
  }

  reports = reports.filter(r => String(r.id) !== targetId);
  saveReportsLocal();
  updateReportKPIs();
  renderReportsTable();
  if (reportsSheetReady) {
    setReportSyncBadge('connected', `Google Sheets • ${reports.length} laporan`);
  }
  showToast(`Laporan ${target.unit} (${target.minggu}) telah dipadam.`, 'error');
}

function openReportModal(id) {
  const report = reports.find(r => String(r.id) === String(id));
  if (!report) return;

  const pct = calcAttendancePct(report.hadir, report.jumlahAhli);
  const content = document.getElementById('reportPrintableContent');
  content.innerHTML = `
    <div class="flex items-center gap-4 pb-5 mb-5 border-b-2 border-brandGreen">
      <img src="assets/logo-skpi2.png" alt="Logo SK Pulau Indah 2" class="w-16 h-16 object-contain shrink-0" />
      <div>
        <p class="text-xs font-bold uppercase tracking-wider text-brandGreen">Sekolah Kebangsaan Pulau Indah 2</p>
        <h4 class="font-display font-extrabold text-xl text-[#111827]">LAPORAN PERJUMPAAN MINGGUAN KOKURIKULUM</h4>
        <p class="text-xs text-gray-500">Sesi Persekolahan 2027 • 42920 Pelabuhan Klang, Selangor Darul Ehsan</p>
      </div>
    </div>

    <table class="w-full text-sm border border-gray-300 border-collapse mb-5">
      <tbody>
        <tr>
          <td class="bg-gray-50 font-bold p-2.5 border border-gray-300 w-1/3">Kategori</td>
          <td class="p-2.5 border border-gray-300">${escapeHtml(CATEGORY_LABELS[report.kategori] || report.kategori)}</td>
        </tr>
        <tr>
          <td class="bg-gray-50 font-bold p-2.5 border border-gray-300">Unit / Persatuan</td>
          <td class="p-2.5 border border-gray-300 font-semibold">${escapeHtml(report.unit)}</td>
        </tr>
        <tr>
          <td class="bg-gray-50 font-bold p-2.5 border border-gray-300">Bilangan Perjumpaan</td>
          <td class="p-2.5 border border-gray-300">${escapeHtml(report.minggu)}</td>
        </tr>
        <tr>
          <td class="bg-gray-50 font-bold p-2.5 border border-gray-300">Tarikh &amp; Masa</td>
          <td class="p-2.5 border border-gray-300">${escapeHtml(formatDisplayDate(report.tarikh))} • ${escapeHtml(report.masa)}</td>
        </tr>
        <tr>
          <td class="bg-gray-50 font-bold p-2.5 border border-gray-300">Tempat</td>
          <td class="p-2.5 border border-gray-300">${escapeHtml(report.tempat)}</td>
        </tr>
        <tr>
          <td class="bg-gray-50 font-bold p-2.5 border border-gray-300">Kehadiran Murid</td>
          <td class="p-2.5 border border-gray-300 font-bold">${escapeHtml(report.hadir)} / ${escapeHtml(report.jumlahAhli)} orang (${pct}%)</td>
        </tr>
        <tr>
          <td class="bg-gray-50 font-bold p-2.5 border border-gray-300">Guru Penasihat Hadir</td>
          <td class="p-2.5 border border-gray-300">${escapeHtml(report.guru)}</td>
        </tr>
      </tbody>
    </table>

    <div class="space-y-4 mb-6">
      <div>
        <h5 class="text-xs font-bold uppercase tracking-wider text-brandGreen mb-1.5">Tajuk &amp; Ringkasan Aktiviti Dijalankan</h5>
        <div class="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-sm whitespace-pre-line leading-relaxed">${escapeHtml(report.aktiviti)}</div>
      </div>
      <div>
        <h5 class="text-xs font-bold uppercase tracking-wider text-brandGreen mb-1.5">Refleksi / Catatan / Cadangan</h5>
        <div class="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-sm whitespace-pre-line leading-relaxed">${report.refleksi ? escapeHtml(report.refleksi) : '<span class="text-gray-400 italic">Tiada catatan tambahan.</span>'}</div>
      </div>
    </div>

    ${(() => {
      const list = parseKehadiranField(report.kehadiran);
      if (list.length === 0) return '';
      const hadirList = list.filter(item => item.hadir);
      const tidakHadirList = list.filter(item => !item.hadir);
      return `
        <div class="mb-6">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h5 class="text-xs font-bold uppercase tracking-wider text-brandGreen">Senarai Kehadiran Ahli</h5>
            <span class="text-[11px] font-bold text-gray-600">Hadir: ${hadirList.length} • Tidak Hadir: ${tidakHadirList.length}</span>
          </div>
          <table class="w-full text-xs border border-gray-300 border-collapse">
            <thead>
              <tr class="bg-gray-100">
                <th class="p-2 border border-gray-300 w-10 text-center">Bil</th>
                <th class="p-2 border border-gray-300 text-left">Nama Murid</th>
                <th class="p-2 border border-gray-300 text-left w-28">Kelas</th>
                <th class="p-2 border border-gray-300 text-center w-24">Status</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((item, idx) => `
                <tr>
                  <td class="p-1.5 border border-gray-300 text-center">${idx + 1}</td>
                  <td class="p-1.5 border border-gray-300 font-medium">${escapeHtml(item.nama)}</td>
                  <td class="p-1.5 border border-gray-300">${escapeHtml(item.kelas)}</td>
                  <td class="p-1.5 border border-gray-300 text-center font-bold ${item.hadir ? 'text-brandGreen' : 'text-red-600'}">${item.hadir ? 'Hadir' : 'Tidak Hadir'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    })()}

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-gray-200 text-xs">
      <div>
        <p class="font-semibold text-gray-500">Disediakan oleh,</p>
        <div class="h-12 border-b border-gray-400 mt-2"></div>
        <p class="font-bold text-gray-800 mt-2">${escapeHtml(report.pelapor)}</p>
        <p class="text-gray-500">Setiausaha / Pelapor Unit</p>
      </div>
      <div>
        <p class="font-semibold text-gray-500">Disahkan oleh,</p>
        <div class="h-12 border-b border-gray-400 mt-2"></div>
        <p class="font-bold text-gray-800 mt-2">Encik Azamzaki bin Abdul Malik</p>
        <p class="text-gray-500">PK Kokurikulum, SK Pulau Indah 2</p>
      </div>
    </div>
  `;

  document.getElementById('reportViewModal').classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeReportModal() {
  document.getElementById('reportViewModal').classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}

function handleReportModalBackdropClick(event) {
  if (event.target.id === 'reportViewModal') {
    closeReportModal();
  }
}

function exportReportsCsv() {
  const rows = getFilteredReports();
  if (rows.length === 0) {
    showToast('Tiada laporan untuk dieksport.', 'error');
    return;
  }

  const csvCell = val => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const headers = ['ID', 'Minggu', 'Tarikh', 'Masa', 'Kategori', 'Unit', 'Tempat', 'Hadir', 'Jumlah Ahli', 'Peratus (%)', 'Guru Penasihat', 'Aktiviti', 'Refleksi', 'Pelapor', 'Tarikh Hantar', 'Ahli Hadir', 'Ahli Tidak Hadir'];
  const lines = [headers.map(csvCell).join(',')];

  rows.forEach(r => {
    const list = parseKehadiranField(r.kehadiran);
    const hadirNames = list.filter(i => i.hadir).map(i => `${i.nama} (${i.kelas})`).join('; ');
    const absentNames = list.filter(i => !i.hadir).map(i => `${i.nama} (${i.kelas})`).join('; ');
    lines.push([
      r.id,
      r.minggu,
      formatDisplayDate(r.tarikh),
      r.masa,
      CATEGORY_LABELS[r.kategori] || r.kategori,
      r.unit,
      r.tempat,
      r.hadir,
      r.jumlahAhli,
      calcAttendancePct(r.hadir, r.jumlahAhli),
      r.guru,
      r.aktiviti,
      r.refleksi,
      r.pelapor,
      r.tarikhHantar,
      hadirNames,
      absentNames
    ].map(csvCell).join(','));
  });

  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'laporan-mingguan-skpi2-2027.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast(`Fail CSV (${rows.length} laporan) berjaya dimuat turun.`, 'success');
}

// ==================== ROUTING TAB / HALAMAN BERASINGAN ====================
let activePage = 'utama';

function resolveRoute(rawHash) {
  const clean = String(rawHash || '').replace(/^#/, '').trim().toLowerCase();
  const valid = ['utama', 'keahlian', 'direktori', 'rumah-sukan', 'statistik', 'laporan', 'pendaftaran'];
  if (!valid.includes(clean)) return 'utama';
  if (clean === 'direktori') return 'keahlian';
  return clean;
}

function updateActiveNavStyles(route) {
  document.querySelectorAll('.nav-link').forEach(link => {
    const isActive = link.dataset.nav === route;
    link.className = isActive
      ? 'nav-link px-3 py-2 rounded-lg text-sm font-bold text-white bg-brandOrange shadow-sm transition'
      : 'nav-link px-3 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:text-brandOrange hover:bg-orange-50 transition';
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  document.querySelectorAll('.nav-link-mobile').forEach(link => {
    const isActive = link.dataset.navMobile === route;
    link.className = isActive
      ? 'nav-link-mobile block px-3 py-2 rounded-lg text-sm font-bold text-white bg-brandOrange transition'
      : 'nav-link-mobile block px-3 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-brandOrange transition';
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function showPage(route, updateHash = true) {
  const resolved = resolveRoute(route);
  activePage = resolved;

  const targetPage =
    resolved === 'keahlian' || resolved === 'rumah-sukan'
      ? 'direktori'
      : resolved;

  document.querySelectorAll('[data-page]').forEach(el => {
    const isTarget = el.dataset.page === targetPage;
    el.classList.toggle('hidden', !isTarget);
  });

  if (resolved === 'keahlian') {
    if (currentTab === 'rumahSukan') switchTab('beruniform');
  } else if (resolved === 'rumah-sukan') {
    switchTab('rumahSukan');
  }

  updateActiveNavStyles(resolved);

  if (updateHash && window.location.hash !== `#${resolved}`) {
    history.pushState(null, '', `#${resolved}`);
  }

  // Pastikan carta Chart.js dilukis dengan saiz tepat apabila tab Statistik dibuka
  if (targetPage === 'statistik') {
    requestAnimationFrame(() => renderCharts());
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
}

function navigateTo(route) {
  showPage(route, true);
  return false;
}

function copyStudentPortalLink() {
  const url = new URL('daftar.html', window.location.href).href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      showToast('Pautan Portal Murid (daftar.html) berjaya disalin!', 'success');
    }).catch(() => {
      prompt('Salin pautan Portal Murid ini:', url);
    });
  } else {
    prompt('Salin pautan Portal Murid ini:', url);
  }
}

window.addEventListener('hashchange', () => {
  showPage(window.location.hash, false);
});

// Mulakan Aplikasi
window.addEventListener('DOMContentLoaded', () => {
  loadData();
  loadTahun4Local();
  loadReportsLocal();
  updateKPIs();
  switchTab('beruniform');
  updateStatUnitOptions();
  renderCharts();
  refreshQuotaUI();
  renderTahun4Table();

  setDefaultReportDate();
  updateReportUnitOptions();
  updateReportFilterUnits();
  updateReportKPIs();
  renderReportsTable();

  // Papar halaman mengikut hash URL (default: Utama)
  showPage(window.location.hash || 'utama', false);

  syncFromGoogleSheet(false).then(() => {
    autoFillReportTotalMembers();
  });
  syncTahun4FromSheet(false);
  syncReportsFromSheet(false);
});
