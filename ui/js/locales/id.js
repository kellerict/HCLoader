/* HCLoader UI texts – Indonesian.
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "id", "name": "Bahasa Indonesia", "dir": "ltr", "intl": "id-ID"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "ARSIP MUSIK KERAS",
    "mock": "MODE UJI COBA"
  },
  "nav": {
    "discover": "Temukan",
    "inbox": "Kotak masuk",
    "watchlist": "Daftar pantau",
    "downloads": "Unduhan",
    "library": "Pustaka",
    "log": "Log",
    "settings": "Pengaturan",
    "stats": "Statistik"
  },
  "common": {
    "ok": "OK",
    "cancel": "Batal",
    "save": "Simpan",
    "delete": "Hapus",
    "edit": "Ubah",
    "remove": "Buang",
    "reset": "Setel ulang",
    "on": "aktif",
    "off": "nonaktif",
    "current": "saat ini",
    "loading": "memuat …",
    "add_chip": "+ tambah",
    "empty": "“kosong”",
    "empty_list": "“tidak ada”",
    "undo": "Urungkan"
  },
  "fmt": {
    "today": "hari ini",
    "yesterday": "kemarin",
    "never": "belum pernah",
    "no_date": "Tanggal tidak diketahui",
    "just_now": "baru saja",
    "today_at": "hari ini {t}",
    "tomorrow_at": "besok {t}",
    "yesterday_at": "kemarin {t}",
    "views": {
      "other": "{v} tayangan"
    }
  },
  "unit": {
    "s": "dtk",
    "h": "j",
    "minutes": "menit",
    "mbs": "MB/dtk",
    "bpm": "BPM",
    "chars": "karakter",
    "results": "hasil",
    "entries": "entri",
    "clock": "pukul",
    "req_h": "perm./jam",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ minimum",
    "ge_initial": "≥ nilai awal"
  },
  "status": {
    "new": "Baru",
    "inbox": "Di kotak masuk",
    "queued": "Antre",
    "downloading": "Mengunduh",
    "done": "Terunduh",
    "ignored": "Diabaikan",
    "failed": "Galat"
  },
  "period": {
    "all": "Semua",
    "7d": "7 hari terakhir",
    "30d": "30 hari terakhir",
    "1y": "12 bulan terakhir",
    "year": "Tahun tertentu",
    "custom": "Kustom"
  },
  "source_type": {
    "channel": "Kanal",
    "playlist": "Playlist",
    "search": "Pencarian"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Platform",
    "sc_off": "SoundCloud dinonaktifkan – aktifkan di Pengaturan › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} dinonaktifkan – aktifkan di Pengaturan › Sumber lain.",
    "all": "Semua",
    "local": "File lokal",
    "local_short": "Lokal"
  },
  "genre": {
    "change": "Ubah genre",
    "manual": "Genre diatur manual",
    "change_manual": "Ubah genre (diatur manual)"
  },
  "run_kind": {
    "watchlist": "Daftar pantau",
    "headless": "Penjadwal Tugas",
    "manual": "Manual"
  },
  "phase": {
    "waiting": "Menunggu",
    "sleep": "Jeda hingga unduhan berikutnya",
    "download": "Mengunduh",
    "convert": "Mengonversi",
    "tag": "Menandai",
    "failed": "Gagal"
  },
  "po_mode": {
    "off": "Nonaktif",
    "script": "Skrip",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "Nonaktif",
    "script": "Skrip (Deno)",
    "http": "Server HTTP (lokal)"
  },
  "statusbar": {
    "ok": "OK",
    "missing": "tidak ada",
    "po": "PO-Token",
    "po_active": "aktif ({mode})",
    "po_inactive": "nonaktif",
    "po_error": "Galat",
    "backoff": "Backoff",
    "backoff_none": "tidak ada",
    "backoff_until": "hingga {t} · sisa {rest}",
    "queue": "Antrean",
    "queue_empty": "kosong",
    "queue_active": "aktif",
    "queue_paused": "dijeda",
    "today": "Hari ini",
    "next": "Pemeriksaan berikutnya",
    "next_off": "nonaktif",
    "backoff_until_short": "hingga {t}",
    "sc_backoff": "Backoff hingga {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · terunduh hari ini {day}/{day_max} · {s}/{s_max} pencarian jam ini",
    "sc_tip": "SoundCloud · terunduh hari ini {day}/{day_max} · {s}/{s_max} pencarian jam ini",
    "backoff_tip": "{p}: backoff hingga {t} (sisa {rest})",
    "p_tip": "{p} · terunduh hari ini {day}/{day_max} · {s}/{s_max} pencarian jam ini",
    "system": "Sistem",
    "system_title": "Status sistem",
    "details_tip": "{n}/{max} pencarian detail jam ini"
  },
  "schedule": {
    "due": "jatuh tempo",
    "kind_app": "Aplikasi",
    "kind_task": "Tugas",
    "tip_app": "Pemeriksaan daftar pantau berikutnya di aplikasi: {t} (selama HCLoader berjalan).",
    "tip_task": "Pemeriksaan daftar pantau berikutnya lewat Penjadwal Tugas Windows: {t}.",
    "tip_any": "Pemeriksaan daftar pantau berikutnya: {t}.",
    "tip_off": "Tidak ada pemeriksaan otomatis – baik di aplikasi maupun lewat Penjadwal Tugas Windows.",
    "tip_backoff": "Tidak ada pemeriksaan selama backoff aktif."
  },
  "card": {
    "source": "Ditemukan lewat sumber daftar pantau “{name}”",
    "select": "Khusus pelanggan (Select)",
    "open": "Buka di {p}",
    "ignore": "Abaikan",
    "unignore": "Berhenti mengabaikan",
    "more": "Tindakan lainnya",
    "download": "Unduh",
    "watch": "Tambahkan kanal ke daftar pantau",
    "block": "Blokir kanal",
    "set_genre": "Atur genre",
    "date_approx": "Tanggal perkiraan – pencarian YouTube hanya memberi “X tahun lalu”",
    "date_unknown": "Tanggal unggah tidak tersedia",
    "duplicate": "Kemungkinan sudah diunduh ({p})",
    "duplicate_title": "Judul sangat mirip dan durasi sama dengan “{title}” dari {p} – sudah diunduh atau diantrekan di sana. Anda tetap bisa mengunduhnya.",
    "preview": "Hanya pratinjau (Go+) – tidak dapat diunduh",
    "preview_title": "SoundCloud hanya menyediakan pratinjau 30 detik (Go+) untuk trek ini. Trek ini tidak dapat diunduh.",
    "select_title": "Unggahan Mixcloud ini hanya tersedia bagi pelanggan pembuatnya (Mixcloud Select). Tidak bisa diunduh.",
    "duration_unknown": "Durasi tidak diketahui",
    "duration_unknown_title": "Pencarian tidak mengembalikan durasi video ini. Periksa sebelum mengunduh – daftar pantau tidak pernah mengunduh hasil seperti ini secara otomatis."
  },
  "discover": {
    "placeholder": "Cari mix, live set, DJ, acara …",
    "search": "Cari",
    "searching_btn": "Mencari …",
    "searching": "Mencari – kueri ringan, hemat beban YouTube …",
    "sort": "Urutkan",
    "sort_rel": "Relevansi",
    "sort_date": "Terbaru dulu",
    "sort_dur": "Terpanjang dulu",
    "sort_views": "Tayangan terbanyak",
    "quota": "Pencarian jam ini: {n} / {max}",
    "quota_sc": "Pencarian SoundCloud jam ini: {n} / {max}",
    "placeholder_sc": "Cari di SoundCloud: mix, set, DJ, podcast …",
    "platform_title": "Tempat mencari",
    "searching_sc": "Mencari – kueri ringan, hemat beban SoundCloud …",
    "ready_text_sc": "Masukkan kata kunci lalu tekan Enter untuk mencari di SoundCloud.",
    "previews": "{n} hanya pratinjau (Go+)",
    "previews_title": "Pratinjau Go+ tidak pernah bisa diunduh. Terlihat saat “Sembunyikan yang terunduh & diabaikan” nonaktif.",
    "filters": "Filter",
    "toggle_filters": "Tampilkan/sembunyikan panel filter",
    "f_duration": "Durasi (menit)",
    "f_min": "Minimum",
    "f_max": "Maksimum (kosong = tanpa batas)",
    "f_max_ph": "maks",
    "f_period": "Periode unggah",
    "f_year": "Tahun",
    "f_year_prev": "Mundur satu tahun",
    "f_year_next": "Maju satu tahun",
    "f_from": "Dari",
    "f_to": "Sampai",
    "f_hint_year": "Pencarian YouTube hanya memberi tanggal perkiraan (“13 tahun lalu”). Karena itu toleransi ±1 tahun berlaku – begitu juga setiap mix dengan “{year}” di judulnya.",
    "f_hint_custom": "Pencarian YouTube hanya memberi tanggal perkiraan. Untuk tanggal perkiraan, toleransi ±1 tahun berlaku di kedua ujung.",
    "chip_title": "Klik: tampilkan/sembunyikan genre · Klik dua kali: hanya genre ini (istilahnya ditambahkan ke pencarian)",
    "scope": "Pencarian diperluas dengan",
    "scope_title": "Pencarian berikutnya menambahkan istilah ini ke teks pencarian Anda.",
    "searched": "Dicari dengan",
    "stale": "Filter berubah sejak",
    "re_search": "Cari lagi",
    "re_search_title": "Hasil berasal dari pencarian terakhir. Cari lagi agar genre dan tahun ikut dalam kata kunci (dihitung sebagai satu pencarian).",
    "need_query": "Masukkan kata kunci terlebih dahulu.",
    "f_inc": "Kata kunci wajib",
    "f_exc": "Kata kunci pengecualian",
    "f_show": "Tampilan",
    "f_hide": "Sembunyikan yang terunduh & diabaikan",
    "f_blacklist": "Terapkan daftar hitam kanal",
    "selected": "{n} dipilih",
    "select_all": "Pilih semua",
    "download_sel": "Unduh pilihan",
    "ready_title": "Siap",
    "ready_text": "Masukkan kata kunci lalu tekan Enter.",
    "none_title": "Tidak ada hasil",
    "none_text": "Longgarkan filter atau coba kata kunci lain.",
    "none_year": "Tidak ada hasil dari {year}. Cari lagi agar tahun ikut dalam kata kunci – atau ubah tahunnya.",
    "quota_p": "Pencarian {p} jam ini: {n} / {max}",
    "placeholder_p": "Cari di {p}: mix, set, DJ, podcast …",
    "searching_p": "Mencari – kueri ringan, hemat beban {p} …",
    "ready_text_p": "Masukkan kata kunci lalu tekan Enter untuk mencari di {p}.",
    "previews_mc": "{n} khusus pelanggan (Select)",
    "previews_mc_title": "Unggahan Mixcloud Select hanya untuk pelanggan berbayar dan tidak pernah bisa diunduh. Terlihat saat “Sembunyikan yang diunduh & diabaikan” mati.",
    "placeholder_all": "Cari di semua platform: mix, live set, DJ, acara …",
    "searching_all": "Mencari di {p} ({i} dari {n}) – satu platform demi satu …",
    "ready_text_all": "Ketik kata pencarian lalu tekan Enter – semua platform yang aktif dicari satu per satu.",
    "quota_all": "Pencarian jam ini: {list}",
    "platform_current": "Platform: {p}",
    "platform_all_title": "Mencari di semua platform yang aktif, satu per satu. Tiap platform tetap memakai jeda dan batas “pencarian per jam” miliknya sendiri.",
    "platform_backoff": "{p}: backoff sampai {t} – dilewati oleh “Semua”",
    "platform_backoff_short": "backoff",
    "skipped": "Dilewati: {list}",
    "skipped_title": "Platform ini tidak dicari kali ini.",
    "skip_backoff": "backoff sampai {t}",
    "skip_error": "tidak ada jawaban",
    "all_none": "Tidak ada platform yang bisa dicari.",
    "kw_clear": "Hapus semua",
    "kw_cleared_inc": "Kata kunci wajib dihapus",
    "kw_cleared_exc": "Kata kunci pengecualian dihapus",
    "kw_sugg_title": "Tambahkan lagi (dari pengaturan tersimpan)",
    "kw_sugg_label": "Saran dari pengaturan tersimpan",
    "kw_session_hint": "Hanya berlaku untuk sesi ini – tidak ada yang disimpan di sini. Nilai awal: Pengaturan › Filter & kata kunci.",
    "kw_group": "Kata kunci",
    "kw_count": "{inc} wajib · {exc} pengecualian",
    "kw_sum_inc": "+ {list}",
    "kw_sum_exc": "− {list}",
    "kw_sum_more": "{list} …",
    "kw_sum_line": "{label}: {list}",
    "shown": {
      "other": "{n} hasil"
    },
    "filtered_out": {
      "other": "{n} tersaring"
    },
    "filtered_show": "Tampilkan hasil tersembunyi dan alasannya",
    "filtered_title": "Tersaring",
    "filtered_hint": "Disembunyikan oleh filter Anda. Longgarkan filter di kiri untuk mengembalikan hasil ke kisi. Tidak ada di daftar ini = pencarian tidak mengembalikannya.",
    "filtered_close": "Sembunyikan daftar",
    "pace_more": "Tempo: lebih",
    "pace_unlimited": "Tempo: tanpa pertimbangan",
    "pace_title": "Tempo YouTube bukan “Lembut” – klik untuk membuka Pengaturan › Pembatasan",
    "why": {
      "live": "Siaran langsung",
      "geo": "Tidak tersedia di wilayah Anda",
      "select_only": "Khusus pelanggan (Mixcloud Select)",
      "preview": "Hanya pratinjau (Go+)",
      "too_short": "Terlalu pendek (di bawah {min} mnt)",
      "too_long": "Terlalu panjang (di atas {max} mnt)",
      "date_unknown": "Tanggal unggah tidak diketahui",
      "outside_period": "Di luar periode unggah",
      "no_include": "Tidak ada kata kunci wajib",
      "exclude_keyword": "Kata kunci dikecualikan “{kw}”",
      "channel_blocked": "Kanal masuk daftar hitam",
      "downloaded": "Sudah diunduh",
      "ignored": "Diabaikan",
      "duplicate": "Duplikat dari platform lain ({p})",
      "genre": "Genre tidak dipilih ({genre})",
      "duration_unknown": "Durasi tidak diketahui"
    },
    "why_short": {
      "live": "Langsung",
      "geo": "Wilayah",
      "select_only": "Khusus pelanggan",
      "preview": "Pratinjau",
      "too_short": "Terlalu pendek",
      "too_long": "Terlalu panjang",
      "date_unknown": "Tanggal tidak diketahui",
      "outside_period": "Di luar periode",
      "no_include": "Tanpa kata kunci wajib",
      "exclude_keyword": "Kata kunci dikecualikan",
      "channel_blocked": "Daftar hitam kanal",
      "downloaded": "Sudah diunduh",
      "ignored": "Diabaikan",
      "duplicate": "Duplikat",
      "genre": "Genre tidak dipilih"
    },
    "details_loading": "Memuat detail … {i} dari {n}",
    "details_title": "Hasil tanpa durasi dilengkapi satu per satu di latar belakang – melalui pembatasan, dengan kuota per jam sendiri. Hasil lain mungkin muncul.",
    "details_stopped": "Pemuatan detail dihentikan: {why}. Tidak dimuat: {n} (durasi tidak diketahui).",
    "details_why": {
      "backoff": "backoff aktif",
      "limit": "batas pencarian per jam tercapai",
      "rate_limited": "YouTube memblokir (429 / pemeriksaan bot)",
      "busy": "pencarian lain atau pembaruan sedang berjalan",
      "error": "galat",
      "detail_limit": "batas per jam pencarian detail tercapai"
    },
    "details_dismiss": "Sembunyikan",
    "quota_details": "Detail jam ini: {n} / {max}",
    "quota_details_title": "Pencarian detail untuk hasil tanpa durasi memiliki kuota per jam sendiri (Pengaturan › Pembatasan); tidak dihitung sebagai pencarian."
  },
  "inbox": {
    "title": "Kotak masuk",
    "sub": "Temuan baru dari daftar pantau yang lolos semua filter",
    "sub_n": {
      "other": "{n} temuan baru dari daftar pantau yang lolos semua filter"
    },
    "ignore_all": "Abaikan semua",
    "download_all": "Unduh semua",
    "ignore_sel": "Abaikan pilihan",
    "download_sel": "Unduh pilihan",
    "select_all": "Pilih semua",
    "select_none": "Hapus pilihan",
    "src_all": "Semua sumber",
    "src_none": "Tanpa sumber",
    "src_title": "Hanya tampilkan temuan dari sumber ini",
    "count": {
      "other": "{n} temuan"
    },
    "count_of": "{n} dari {total} temuan",
    "selected": "{n} dipilih",
    "empty_title": "Kotak masuk kosong",
    "empty_text": "Daftar pantau belum menemukan mix baru.",
    "empty_nosrc": "Belum ada sumber di daftar pantau – tambahkan kanal, playlist, atau pencarian dan mix baru akan masuk ke sini.",
    "empty_next": "Pemeriksaan berikutnya: {t}.",
    "to_watchlist": "Ke daftar pantau"
  },
  "watchlist": {
    "title": "Daftar pantau",
    "sub_n": {
      "other": "{n} sumber · {active} aktif"
    },
    "sub_next": "pemeriksaan berikutnya {t}",
    "add": "Sumber",
    "check_all": "Periksa semua sekarang",
    "check": "Periksa",
    "checking": "memeriksa …",
    "queued": "menunggu …",
    "running": "Memeriksa …",
    "running_n": "Memeriksa {i} / {n} …",
    "col_active": "Aktif",
    "col_name": "Nama",
    "col_type": "Jenis",
    "col_genre": "Genre",
    "col_auto": "Temuan baru",
    "col_max": "Maks.",
    "col_last": "Terakhir diperiksa",
    "col_new": "Baru",
    "genre_auto": "otomatis",
    "genre_auto_long": "Otomatis (dari kata kunci)",
    "auto_on": "unduh",
    "auto_off": "kotak masuk",
    "auto_title_on": "Temuan baru diunduh otomatis",
    "auto_title_off": "Temuan baru hanya masuk ke kotak masuk",
    "new_title": "Tampilkan di kotak masuk",
    "check_title": "Periksa sumber ini sekarang",
    "why_off": "Sumber tidak aktif",
    "why_running": "Pemeriksaan sedang berjalan",
    "why_backoff": "Backoff aktif – pemeriksaan diblokir",
    "why_backoff_p": "Backoff ({p}) aktif – pemeriksaan diblokir",
    "why_sc_off": "SoundCloud dinonaktifkan",
    "error_title": "Pemeriksaan terakhir gagal",
    "backoff": "<b>Backoff aktif hingga {t}</b> (sisa {rest}). Daftar pantau tidak dapat diperiksa – pemeriksaan terjadwal juga dijeda.",
    "backoff_p": "<b>Backoff ({p}) aktif hingga {t}</b> (sisa {rest}). Sumber {p} dilewati hingga saat itu – {other} tetap berjalan.",
    "backoff_link_sc": "Buka SoundCloud",
    "backoff_link": "Buka Pembatasan",
    "none_active": "Tidak ada sumber aktif untuk diperiksa",
    "empty_title": "Tidak ada sumber",
    "empty_text": "Tambahkan kanal, playlist, atau pencarian tersimpan.",
    "add_title": "Tambah sumber",
    "edit_title": "Ubah sumber",
    "f_type": "Jenis",
    "f_name": "Nama",
    "f_url": "URL",
    "f_query": "Kata kunci",
    "f_genre": "Genre bawaan",
    "f_max": "Maks. entri",
    "f_newest_last": "Yang terbaru di bagian akhir (baca playlist dari belakang)",
    "hint_newest_last": "Pada banyak playlist, YouTube menambahkan video baru di bagian akhir. Membaca seluruh playlist (sekitar 1 permintaan per 100 video, maks. 2000 entri).",
    "rev_title": "Yang terbaru di bagian akhir – playlist dibaca dari belakang",
    "rev_short": "dari belakang",
    "f_enabled": "Aktif – ikutkan di “Periksa semua” dan di jadwal",
    "f_hits": "Temuan baru",
    "hits_inbox": "Ke kotak masuk",
    "hits_auto": "Unduh otomatis",
    "hint_inbox": "Temuan menunggu di kotak masuk hingga Anda mengunduh atau mengabaikannya.",
    "hint_auto": "Temuan yang lolos semua filter langsung masuk ke antrean.",
    "hint_channel": "Kanal YouTube (…/@nama atau …/channel/UC…, opsional /videos atau /streams), profil SoundCloud (soundcloud.com/nama), pengguna Mixcloud (mixcloud.com/nama) atau pengguna hearthis.at (hearthis.at/nama).",
    "hint_playlist": "Playlist YouTube dengan “list=…”, set SoundCloud (soundcloud.com/nama/sets/set), playlist Mixcloud (mixcloud.com/nama/playlists/daftar) atau set hearthis.at (hearthis.at/nama/set/set). Entri terbaru yang diperiksa.",
    "f_platform": "Cari di",
    "detected": "terdeteksi: {p} · {type}",
    "not_detected": "URL tidak dikenali",
    "suggested": "Saran",
    "suggested_title": "Disarankan dari URL. Jika dibiarkan, pemeriksaan pertama menggantinya dengan nama asli – atau timpa saja.",
    "hint_name_auto": "Disarankan dari URL – silakan ubah. Jika tidak diubah, pemeriksaan pertama menetapkan nama asli.",
    "hint_name_later": "Nama ditetapkan oleh pemeriksaan pertama – atau isi sendiri di sini.",
    "name_auto_title": "Nama sementara – pemeriksaan berikutnya menetapkan nama asli",
    "hint_search": "Pencarian tersimpan, seperti di “Temukan” – dihitung sebagai satu pencarian per pemeriksaan.",
    "hint_max": "per pemeriksaan",
    "max_default": "(bawaan)",
    "max_default_title": "Tanpa nilai sendiri: berlaku “Entri per sumber” dari Pengaturan › Jadwal",
    "max_title": "Kosong = bawaan dari Pengaturan › Jadwal. Paling banyak 200, 100 untuk sumber pencarian.",
    "ph_name": "mis. Gabber Vault",
    "ph_name_later": "ditetapkan oleh pemeriksaan pertama",
    "ph_channel": "https://www.youtube.com/@kanal  atau  https://soundcloud.com/nama",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  atau  https://soundcloud.com/nama/sets/…",
    "ph_search": "mis. frenchcore liveset",
    "form_error": "Sumber tidak dapat disimpan.",
    "backoff_link_p": "Buka {p}",
    "why_p_off": "{p} dinonaktifkan"
  },
  "downloads": {
    "title": "Unduhan",
    "sub": "Berurutan, satu unduhan pada satu waktu",
    "pause": "Jeda",
    "resume": "Lanjutkan",
    "cancel": "Batalkan",
    "retry": "Coba lagi",
    "remove": "Buang",
    "up": "Naikkan",
    "down": "Turunkan",
    "eta": "Perkiraan",
    "position": "Posisi {n}",
    "sleep_left": "lanjut dalam",
    "sleep_why": "Pembatasan: jeda acak {min}–{max} dtk antara dua unduhan",
    "next_up": "Berikutnya",
    "sleeping": "Jeda",
    "sleep_range": "dari {min}–{max} dtk",
    "blocked_wait": "Menunggu – {why}",
    "why_backoff": "Backoff",
    "why_day": "Batas harian",
    "why_run": "Batas sesi",
    "why_paused": "dijeda",
    "why_restart": "Perlu mulai ulang",
    "why_busy": "sesi lain sedang aktif",
    "why_pot": "Server PO-Token belum siap",
    "why_target": "Folder tujuan tidak terjangkau",
    "why_error": "Modul unduhan tidak ada",
    "summary": "Hari ini {day}/{day_max} · Sesi {run}/{run_max}",
    "summary_sc": "SoundCloud {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} tetap mengunduh.",
    "steps": "Unduh · Konversi · Tandai",
    "unlimited": "tanpa batas",
    "l_run": "Sesi ini",
    "l_day": "Hari ini",
    "l_rate": "Batas kecepatan",
    "l_sleep": "Jeda antar unduhan",
    "sec_queue": "Antrean",
    "sec_failed": "Gagal",
    "empty_title": "Antrean kosong",
    "empty_text": "Pilih mix di “Temukan” atau di “Kotak masuk”.",
    "paused": "<b>Antrean dijeda.</b> Unduhan saat ini dihentikan hingga Anda melanjutkan.",
    "backoff": "<b>Backoff aktif hingga {t}</b> (sisa {rest}). Unduhan, pencarian, dan daftar pantau diblokir.",
    "backoff_rest": {
      "other": "<b>Backoff aktif hingga {t}</b> (sisa {rest}). Unduhan, pencarian, dan daftar pantau diblokir – {n} tetap di antrean."
    },
    "limit_day": "<b>Batas harian tercapai ({n}/{max}).</b> Sisanya tetap di antrean dan berlanjut besok.",
    "limit_day_rest": {
      "other": "<b>Batas harian tercapai ({n}/{max}).</b> {rest} tetap di antrean dan berlanjut besok."
    },
    "limit_run": "<b>Batas tercapai – {max}/{max} dalam sesi ini.</b> Sisanya tetap di antrean dan berlanjut di sesi berikutnya.",
    "limit_run_rest": {
      "other": "<b>Batas tercapai – {max}/{max} dalam sesi ini.</b> {rest} tetap di antrean dan berlanjut di sesi berikutnya."
    },
    "limits_link": "Ubah batas",
    "new_run": "Mulai sesi baru",
    "need_restart": "<b>Perlu mulai ulang.</b> yt-dlp telah diperbarui – mulai ulang HCLoader. Antrean tetap tersimpan.",
    "busy": "Sesi unduhan lain sedang aktif (mis. pemeriksaan terjadwal). Antrean menunggu hingga selesai.",
    "local_pot": {
      "other": "<b>Server PO-Token belum siap.</b> {rest} tetap di antrean dan berlanjut begitu server berjalan."
    },
    "local_target": {
      "other": "<b>Folder tujuan tidak terjangkau atau tidak dapat ditulis.</b> {rest} tetap di antrean dan berlanjut begitu tersedia lagi."
    },
    "local_error": {
      "other": "<b>Modul unduhan (yt-dlp) tidak dapat dimuat.</b> {rest} tetap di antrean. Percobaan berikutnya setelah “Lanjutkan”, entri baru, atau menyimpan pengaturan."
    },
    "local_link_pot": "Pengaturan jaringan",
    "local_link_target": "Ubah lokasi penyimpanan",
    "local_link_error": "Pemeliharaan",
    "summary_p": "{p} {day}/{day_max}"
  },
  "library": {
    "title": "Pustaka",
    "sub": {
      "other": "{n} mix"
    },
    "sub_shown": "{n} dari {total} ditampilkan",
    "search": "Judul, kanal, atau jalur …",
    "all_genres": "Semua genre",
    "all_channels": "Semua kanal",
    "all_years": "Semua tahun",
    "f_genre": "Genre",
    "f_channel": "Kanal",
    "f_year": "Tahun",
    "f_sort": "Urutkan",
    "sort_newest": "Terbaru dulu",
    "sort_title": "Judul A–Z",
    "sort_channel": "Kanal A–Z",
    "sort_duration": "Terpanjang dulu",
    "view_list": "Daftar",
    "view_grid": "Kotak",
    "clear": "Setel ulang filter",
    "col_title": "Judul",
    "col_channel": "Kanal",
    "col_genre": "Genre",
    "col_year": "Tahun",
    "col_duration": "Durasi",
    "col_size": "Ukuran",
    "col_loaded": "Diunduh",
    "play": "Putar",
    "pause": "Jeda",
    "play_external": "Buka di pemutar bawaan",
    "play_internal": "Putar di pemutar aplikasi",
    "play_missing": "File tidak ada – tidak dapat diputar",
    "more": "Tampilkan {n} lagi",
    "now_playing": "Sedang diputar",
    "retag_short": "Tandai ulang",
    "genre_working": "Mengatur genre …",
    "open_folder": "Buka folder",
    "retag": "Tandai ulang (tag, sampul, dan lokasi sesuai pengaturan saat ini)",
    "delete": "Hapus file",
    "remove": "Buang entri",
    "retagging": "Menandai ulang …",
    "cue_title": "Daftar trek sebagai file .cue di samping MP3",
    "missing": "File tidak ada",
    "missing_title": "File tidak ditemukan di lokasi tersimpan (dipindah atau dihapus?)",
    "missing_chip": {
      "other": "{n} hilang"
    },
    "missing_chip_title": "Hanya tampilkan entri yang filenya hilang",
    "stat_count": "Mix",
    "stat_duration": "Total durasi",
    "stat_size": "Ukuran",
    "stat_genres": "Per genre",
    "unit_h": "j",
    "unit_min": "mnt",
    "unit_gb": "GB",
    "unit_mb": "MB",
    "unit_kb": "KB",
    "group_meta": {
      "other": "{n} mix · {dur}"
    },
    "empty_title": "Belum ada yang diunduh",
    "empty_text": "Setiap mix masuk ke sini begitu diunduh dan ditandai – lengkap dengan sampul, genre, dan lokasi.",
    "empty_discover": "Temukan mix",
    "empty_watchlist": "Atur daftar pantau",
    "target_down": "Folder tujuan tidak terjangkau: {path}",
    "target_down_hint": "Periksa drive atau folder jaringan. Selama tidak tersedia, kondisi file tidak diketahui: “Tandai ulang” dan “Buang entri” dinonaktifkan.",
    "unknown_title": "Folder tujuan tidak terjangkau – kondisi file tidak diketahui",
    "none_title": "Tidak ada hasil",
    "none_text": "Tidak ada entri yang cocok dengan pencarian dan filter.",
    "group_by": "Kelompokkan",
    "group_none": "Tidak",
    "group_genre": "Genre",
    "group_festival": "Festival",
    "group_artist": "Artis",
    "group_year": "Tahun",
    "group_unknown": "Tidak diketahui",
    "continue": "Lanjutkan mendengarkan",
    "continue_title": "Lanjutkan “{title}” di {t}",
    "continue_left": "sisa {t}",
    "continue_forget": "Hapus dari “Lanjutkan mendengarkan”",
    "export": "M3U",
    "export_title": "Ekspor yang ditampilkan sebagai playlist M3U8",
    "export_continue": "Ekspor “Lanjutkan mendengarkan” sebagai playlist",
    "sections": "Bagian pustaka",
    "bpm_none": "Belum dianalisis (BPM dan kunci diukur secara offline setelah unduhan)",
    "bpm_range": "{bpm} BPM (median, {min}–{max} sepanjang mix)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Kunci {key} ({camelot})",
    "bpm_unsure": "Pengukuran tidak pasti",
    "genre_hint_title": "{bpm} BPM mengarah ke {genre} – klik untuk menetapkan genre ini",
    "col_bpm": "BPM",
    "col_bpm_title": "Tempo (BPM median) dan kunci (Camelot)",
    "all_keys": "Semua kunci",
    "f_key": "Kunci",
    "f_bpm": "Rentang BPM",
    "f_bpm_title": "Hanya mix dengan tempo median dalam rentang ini",
    "bpm_from": "dari",
    "bpm_to": "sampai",
    "bpm_min": "BPM minimum",
    "bpm_max": "BPM maksimum",
    "sort_bpm": "BPM naik",
    "sort_bpm_desc": "BPM turun"
  },
  "player": {
    "label": "Pemutar mini",
    "play": "Putar (Spasi)",
    "pause": "Jeda (Spasi)",
    "back": "Mundur 30 detik",
    "fwd": "Maju 30 detik",
    "prev": "Trek sebelumnya",
    "next": "Trek berikutnya",
    "seek": "Posisi",
    "mute": "Bisukan",
    "unmute": "Bunyikan",
    "volume": "Volume",
    "close": "Tutup pemutar",
    "tracks": "Daftar trek",
    "tracks_n": {
      "other": "{n} trek"
    },
    "tracks_toggle": "Tampilkan/sembunyikan daftar trek",
    "no_tracks": "Tidak ada bab di file ini",
    "total": "Total durasi {t}",
    "keys": "Spasi: putar/jeda · ←/→: 10 dtk",
    "err_load": "Tidak dapat diputar",
    "err_src": "Tidak dapat diputar: alamat file tidak valid",
    "err_play": "File tidak dapat diputar: {title}",
    "external": "Membuka di pemutar bawaan …",
    "norm_title": "Kenyaringan disamakan: {lufs} LUFS → target {target} LUFS ({gain})",
    "norm_capped": "hanya diturunkan – menaikkan perlu mesin audio",
    "norm_fallback": "Normalisasi: mesin audio diam di sini – diputar tanpanya (hanya menurunkan, tanpa menaikkan)",
    "resume_q": "Lanjutkan dari terakhir kali?",
    "resume_at": "di {t}",
    "resume": "Lanjutkan",
    "restart": "Dari awal",
    "resumed_at": "Dilanjutkan di {t}",
    "sleep": "Timer tidur",
    "sleep_min": "{n} mnt",
    "sleep_end": "Akhir set ini",
    "sleep_end_short": "akhir",
    "sleep_off": "Matikan",
    "sleep_on": "Timer: berhenti dalam {t}",
    "sleep_end_on": "Timer: berhenti di akhir set ini",
    "sleep_done": "Timer: pemutaran dihentikan",
    "queue_pos": "{i}/{n}",
    "queue_title": "Putar semua · {label}: set {i} dari {n}"
  },
  "log": {
    "title": "Log",
    "sub": "Log langsung dan riwayat sesi",
    "live": "Log langsung",
    "history": "Riwayat sesi",
    "lvl_debug": "Debug",
    "lvl_info": "Info",
    "lvl_warn": "Peringatan",
    "lvl_error": "Galat",
    "lvl_title": "Tampilkan/sembunyikan level “{lvl}”",
    "search": "Cari di log …",
    "following": "Langsung",
    "paused": "Dijeda",
    "follow_title": "Gulir otomatis ke baris terbaru (berhenti saat menggulir ke atas)",
    "jump": "Ke akhir",
    "jump_new": {
      "other": "{n} baris baru"
    },
    "copy": "Salin",
    "copy_title": "Salin baris yang terlihat ke papan klip",
    "open_logs": "Folder log",
    "open_logs_title": "Buka folder berisi file log lengkap",
    "lines": {
      "other": "{n} baris"
    },
    "lines_of": "{n} dari {total} baris",
    "empty": "Tidak ada baris untuk level ini.",
    "empty_search": "Tidak ada baris yang memuat “{q}”.",
    "no_runs": "Belum ada sesi.",
    "no_runs_kind": "Tidak ada sesi jenis ini.",
    "found": "ditemukan",
    "downloaded": "terunduh",
    "errors": "galat",
    "running": "berjalan …",
    "kind_all": "Semua",
    "timeline": "Linimasa",
    "table": "Tabel",
    "view_title": "Tampilan riwayat sesi",
    "col_kind": "Jenis",
    "col_start": "Mulai",
    "col_duration": "Durasi",
    "col_found": "Ditemukan",
    "col_downloaded": "Terunduh",
    "col_errors": "Galat",
    "col_note": "Catatan",
    "backoff": "Backoff",
    "runs_sum": {
      "other": "{n} sesi · {dl} terunduh · {err} galat"
    },
    "today": "Hari ini",
    "yesterday": "Kemarin"
  },
  "settings": {
    "title": "Pengaturan",
    "sub": "Semua yang dilakukan aplikasi dapat diatur di sini"
  },
  "tabs": {
    "general": "Umum",
    "filters": "Filter & kata kunci",
    "genres": "Genre",
    "download": "Unduhan & kualitas",
    "storage": "Penyimpanan & tag",
    "throttle": "Pembatasan",
    "soundcloud": "SoundCloud",
    "network": "Jaringan & PO-Token",
    "schedule": "Jadwal",
    "appearance": "Tampilan",
    "maintenance": "Pemeliharaan",
    "festivals": "Festival & seri",
    "playback": "Pemutaran",
    "notifications": "Notifikasi",
    "mediaserver": "Server media",
    "sources": "Sumber lain",
    "reupload": "Unggahan ulang",
    "recognition": "Pengenalan lagu"
  },
  "tab_groups": {
    "app": "Aplikasi",
    "find": "Cari & urutkan",
    "download": "Unduhan",
    "sources": "Sumber & server",
    "system": "Sistem"
  },
  "tabs_hint": {
    "general": "Perilaku dasar aplikasi.",
    "filters": "Filter bawaan untuk pencarian dan daftar pantau. Dapat diganti sementara di panel filter pada “Temukan”.",
    "genres": "Urutan = prioritas. Genre pertama yang kata kuncinya muncul di judul menang. Genre yang diatur manual dan genre bawaan sumber didahulukan.",
    "download": "YouTube biasanya menyajikan Opus sekitar 130–160 kbps. MP3 adalah hasil konversi dan tidak terdengar lebih baik dari sumbernya – tetapi bisa diputar di mana saja.",
    "storage": "Ke mana file disimpan dan bagaimana penamaannya. Strukturnya dirancang untuk server media seperti Plex atau Jellyfin.",
    "throttle": "Membatasi beban pada YouTube. Nilai ini berlaku untuk pencarian, daftar pantau, dan unduhan sekaligus. SoundCloud punya nilai sendiri di tab “SoundCloud”. Mixcloud dan hearthis.at punya nilai sendiri di “Sumber lain”.",
    "soundcloud": "SoundCloud sebagai sumber kedua untuk pencarian, daftar pantau, dan unduhan – dengan batas, penghitung, dan backoff sendiri, terpisah dari YouTube.",
    "network": "PO-Token menandai permintaan sebagai browser sungguhan dan menurunkan risiko pemblokiran bot.",
    "schedule": "Kapan daftar pantau diperiksa otomatis – di aplikasi dan lewat Penjadwal Tugas Windows.",
    "appearance": "Tampilan & nuansa. Perubahan langsung dipratinjau dan baru permanen setelah disimpan.",
    "maintenance": "Versi, pembaruan, basis data.",
    "festivals": "Mengenali festival atau seri, tahun, panggung, dan jenis set dari judul yang tersimpan – luring, tanpa satu pun permintaan tambahan.",
    "playback": "Pemutar bawaan, penyamaan kenyaringan, posisi yang diingat, dan analisis offline file Anda.",
    "notifications": "Notifikasi Windows untuk set baru di kotak masuk serta unduhan yang selesai atau gagal – digabung menjadi satu pesan, tidak pernah membanjiri. Klik membuka aplikasi di tempat yang tepat.",
    "mediaserver": "Setelah unduhan, minta server Plex atau Jellyfin Anda memindai ulang perpustakaannya – digabung, hanya di jaringan lokal. Token disimpan di Windows Credential Manager, tidak pernah di config.yaml.",
    "sources": "Mixcloud dan hearthis.at sebagai sumber tambahan untuk pencarian, watchlist, dan unduhan – masing-masing dengan batas, penghitung, dan backoff sendiri, terpisah dari YouTube dan SoundCloud.",
    "reupload": "Mengenali mix yang sama yang diunggah lagi (kanal lain, platform lain, id baru) lewat sidik jari audio yang ringkas – dihitung offline dari file Anda, tanpa jaringan.",
    "recognition": "Menemukan lagu yang diputar di mix: offline terhadap lagu tunggal milikmu, opsional dengan layanan pengenalan untuk celah. Kamu memeriksa setiap usulan sebelum ada yang ditulis."
  },
  "set": {
    "default": "Bawaan",
    "range": "Rentang",
    "browse": "Telusuri",
    "not_set": "belum diatur",
    "saving": "Menyimpan …",
    "discard": "Buang",
    "tab_reset": "Setel ulang tab",
    "tab_reset_title": "Kembalikan semua kolom tab ini ke bawaan (berlaku setelah “Simpan”)",
    "state_clean": "Semua tersimpan",
    "state_dirty": {
      "other": "{n} perubahan belum disimpan"
    },
    "state_errors": {
      "other": "{n} galat – mohon perbaiki"
    },
    "h": {
      "collector": "Kolektor festival",
      "search": "Pencarian",
      "duration": "Durasi & periode",
      "keywords": "Kata kunci",
      "display": "Tampilan",
      "cover": "Sampul",
      "chapters": "Bab & daftar trek",
      "tags": "Tag",
      "soundcloud": "SoundCloud",
      "playback": "Pemutaran",
      "pauses": "Jeda & bandwidth",
      "limits": "Batas",
      "backoff": "Backoff saat diblokir",
      "po": "Penyedia PO-Token",
      "fallback": "Solusi sementara",
      "in_app": "Di aplikasi",
      "task": "Penjadwal Tugas Windows",
      "updates": "Pembaruan",
      "app_update": "Pembaruan aplikasi",
      "release_notes": "Catatan rilis",
      "database": "Basis data",
      "reset": "Setel ulang",
      "detection": "Deteksi",
      "series": "Seri",
      "backfill": "Baca semua (sekali)",
      "loudness": "Kenyaringan",
      "memory": "Memori & bentuk gelombang",
      "analysis": "Analisis (offline, ffmpeg)",
      "playlists": "Playlist (M3U8)",
      "notify_events": "Beri tahu saya tentang",
      "quiet": "Jam tenang",
      "ms_paths": "Jalur & waktu",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Sidik jari",
      "pace": "Tempo YouTube",
      "backup": "Cadangan & pemulihan",
      "care": "Impor & periksa",
      "diagnostics": "Diagnostik",
      "tempo": "BPM & kunci (offline)",
      "setup": "Asisten penyiapan",
      "dj_export": "Ekspor DJ",
      "recog_index": "Lagumu",
      "recog_scan": "Pemindaian",
      "recog_service": "Layanan pengenalan (opsional)"
    },
    "general": {
      "language": {
        "label": "Bahasa",
        "help": "Bahasa antarmuka dan pesan. “Otomatis” mengikuti bahasa tampilan Windows (jika tidak, Inggris). Tampilan dibangun ulang tepat setelah disimpan."
      },
      "start_view": {
        "label": "Tampilan awal",
        "help": "Tampilan yang dibuka setelah aplikasi dimulai."
      },
      "log_level": {
        "label": "Level log",
        "help": "Seberapa rinci file log dan log langsung. DEBUG hanya untuk pemecahan masalah."
      },
      "confirm_delete": {
        "label": "Konfirmasi penghapusan",
        "help": "Tanya dulu sebelum menghapus mix dari pustaka (entri + file)."
      }
    },
    "player": {
      "mode": {
        "label": "Putar dengan",
        "help": "Yang dipakai oleh ▶ di pustaka. Pemutar bawaan aplikasi menampilkan bab sebagai penanda lompat dan terus memutar saat Anda berpindah tampilan. Opsi lainnya tersedia per entri di menu."
      },
      "normalize": {
        "label": "Samakan kenyaringan",
        "help": "Memutar setiap set dengan kenyaringan yang terasa sama (ReplayGain dari analisis offline atau tag yang ada). Tidak pernah clipping: gain dibatasi oleh true peak yang diukur."
      },
      "target_lufs": {
        "label": "Target kenyaringan",
        "help": "−18 LUFS adalah referensi ReplayGain 2.0. Lebih tinggi (mis. −14) = lebih keras, tetapi lebih banyak set mencapai batas puncaknya."
      },
      "resume": {
        "label": "Ingat posisi",
        "help": "Per set, di luar 30 detik pertama dan terakhir. “Tanya” menawarkan untuk melanjutkan, “Otomatis” melanjutkan diam-diam. Pustaka menampilkan lima set terakhir yang belum selesai."
      },
      "waveform": {
        "label": "Bentuk gelombang sebagai bilah waktu",
        "help": "Menampilkan set sebagai bentuk gelombang dengan tanda tracklist. Dihitung sekali per file dengan ffmpeg (saat pertama diputar atau dalam analisis); jika tidak, bilah biasa."
      }
    },
    "search": {
      "results_count": {
        "label": "Hasil per pencarian",
        "help": "Jumlah hasil yang diambil satu pencarian (ringan). Lebih banyak hasil = lebih banyak beban pada YouTube."
      },
      "append_year": {
        "label": "Tambahkan tahun ke pencarian",
        "help": "Dengan periode unggah “Tahun tertentu”, tahun ditambahkan ke kata kunci (mis. “hardcore liveset 2013”). Dengan cara ini YouTube menemukan lebih banyak mix dari tahun itu."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Panjang minimum",
        "help": "Video yang lebih pendek tidak pernah dianggap sebagai mix."
      },
      "max_duration": {
        "label": "Panjang maksimum",
        "help": "0 = tanpa batas."
      },
      "upload_period": {
        "label": "Periode unggah",
        "help": "Unggahan mana yang ditampilkan secara bawaan. “Tahun tertentu” hanya menampilkan mix dari satu tahun, “Kustom” rentang dari/sampai."
      },
      "upload_year": {
        "label": "Tahun",
        "help": "Mix dihitung jika tahun unggah cocok atau tahun ada di judul. Pencarian YouTube hanya memberi tanggal perkiraan – di sana berlaku ±1 tahun."
      },
      "upload_from": {
        "label": "Dari",
        "help": "Tanggal unggah paling awal. Kosong = terbuka."
      },
      "upload_to": {
        "label": "Sampai",
        "help": "Tanggal unggah paling akhir. Kosong = terbuka. Untuk tanggal perkiraan, toleransi ±1 tahun berlaku di kedua ujung."
      },
      "include_keywords": {
        "label": "Kata kunci wajib",
        "help": "Minimal satu harus ada di judul. Kosong = izinkan semuanya. Enter atau koma untuk menambah."
      },
      "exclude_keywords": {
        "label": "Kata kunci pengecualian",
        "help": "Jika salah satunya muncul di judul, video dibuang."
      },
      "match_description": {
        "label": "Cari di deskripsi",
        "help": "Periksa juga kata kunci di deskripsi video. Kueri ringan sering tidak menyediakannya."
      },
      "hide_done_ignored": {
        "label": "Sembunyikan yang terunduh & diabaikan",
        "help": "Sembunyikan video yang sudah diunduh dan diabaikan dari hasil."
      },
      "apply_channel_blacklist": {
        "label": "Terapkan daftar hitam kanal",
        "help": "Jangan pernah tampilkan video dari kanal yang diblokir."
      },
      "hide_cross_platform_duplicates": {
        "label": "Sembunyikan duplikat antarplatform",
        "help": "Sembunyikan temuan yang kemungkinan sudah diunduh atau diantrekan dari platform lain (YouTube atau SoundCloud) – durasi sama (±5 dtk) dan judul sangat mirip. Nonaktif: ditampilkan dengan catatan “Kemungkinan sudah diunduh”."
      }
    },
    "blacklist": {
      "label": "Kanal yang diblokir",
      "help": "Anda memblokir kanal lewat menu kartu. Di sini Anda dapat membuka blokirnya lagi.",
      "none": "Tidak ada kanal yang diblokir",
      "unblock": "Buka blokir"
    },
    "genres": {
      "add": "Genre",
      "up": "Prioritas lebih tinggi",
      "down": "Prioritas lebih rendah",
      "delete": "Hapus genre",
      "color": "Pilih warna",
      "name_ph": "Nama",
      "kw_ph": "+ kata kunci",
      "fallback": "Cadangan – berlaku saat tidak ada kata kunci yang cocok. Selalu ada, selalu terakhir."
    },
    "download": {
      "audio_format": {
        "label": "Format keluaran",
        "help": "MP3, atau pertahankan aslinya dari YouTube tanpa konversi."
      },
      "mp3_quality": {
        "label": "Kualitas MP3",
        "help": "320 kbps CBR paling kompatibel, V0 VBR menghemat sedikit ruang."
      },
      "embed_cover": {
        "label": "Sematkan sampul",
        "help": "Tulis thumbnail, dipotong persegi, ke dalam file sebagai sampul."
      },
      "write_cover_jpg": {
        "label": "Simpan juga cover.jpg",
        "help": "Untuk server media yang membaca sampul folder."
      },
      "write_cue": {
        "label": "Tulis file .cue",
        "help": "Daftar trek dari bab atau stempel waktu di deskripsi, di samping file audio."
      },
      "write_id3_chapters": {
        "label": "Tulis bab ID3",
        "help": "Sematkan penanda bab (CHAP/CTOC) langsung di MP3."
      },
      "keep_original_soundcloud": {
        "label": "Pertahankan asli SoundCloud",
        "help": "Simpan audio SoundCloud tanpa perubahan (AAC 160 kbps sebagai .m4a, MP3 128 kbps sebagai .mp3) – tanpa konversi lossy kedua. Nonaktif: seperti “Format keluaran”."
      },
      "keep_original_mixcloud": {
        "label": "Simpan asli Mixcloud",
        "help": "Simpan audio Mixcloud tanpa diubah (AAC, biasanya 64–128 kbps, sebagai .m4a) – tanpa konversi lossy kedua. Mati: sesuai “Format keluaran”."
      },
      "keep_original_hearthis": {
        "label": "Simpan asli hearthis.at",
        "help": "Simpan stream hearthis.at tanpa diubah (MP3) – tanpa konversi lossy kedua. Mati: sesuai “Format keluaran”."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Folder tujuan",
        "help": "Akar penyimpanan musik. File sementara disimpan di “.tmp” di bawahnya. Pada versi portabel, jalur relatif seperti “.\\Music” diselesaikan relatif terhadap folder aplikasi (mis. di flashdisk)."
      },
      "path_template": {
        "label": "Pola jalur",
        "help": "Relatif terhadap folder tujuan, tanpa ekstensi file. “/” memisahkan folder. {id} wajib disertakan (untuk SoundCloud “sc-<id>”). {platform} menjadi “YouTube” atau “SoundCloud” – mis. sebagai folder teratas untuk memisahkan sumber."
      },
      "max_title_length": {
        "label": "Maks. panjang judul",
        "help": "Judul yang lebih panjang dipendekkan pada nama file."
      },
      "max_path_length": {
        "label": "Maks. panjang jalur",
        "help": "Jalur lengkap termasuk folder tujuan. Tanpa konfigurasi tambahan, Windows mengizinkan 259 karakter."
      },
      "artist_from_title": {
        "label": "Baca artis dari judul",
        "help": "Kenali pola “ARTIS @ ACARA” dan “ARTIS - JUDUL”, jika tidak gunakan nama kanal."
      },
      "title_cleanup_patterns": {
        "label": "Bersihkan judul",
        "help": "Ekspresi reguler yang kecocokannya dihapus dari judul. Enter untuk menambah.",
        "ph": "+ regex"
      },
      "album_from_edition": {
        "label": "Album = edisi",
        "help": "Menulis edisi (mis. “Defqon.1 2024”) sebagai tag album, sehingga Plex dan Jellyfin menampilkan semua set satu festival sebagai satu album. Mati: album = judul, seperti sebelumnya."
      }
    },
    "path_preview": {
      "label": "Pratinjau",
      "help": "Klik penampung untuk menyisipkannya ke pola jalur.",
      "fest": "{festival}, {event_year}, dan {stage} hanya terisi bila festival sudah ditetapkan. Jika tidak, semuanya hilang bersama pemisah yang tersisa dan folder kosong."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Jeda antar permintaan",
        "help": "Waktu tunggu antar kueri metadata (pencarian, daftar pantau)."
      },
      "sleep_interval": {
        "label": "Jeda unduhan – minimum",
        "help": "Setelah tiap unduhan, jeda acak antara minimum dan maksimum menyusul."
      },
      "max_sleep_interval": {
        "label": "Jeda unduhan – maksimum",
        "help": "Batas atas jeda acak."
      },
      "limit_rate_mb": {
        "label": "Kecepatan unduh",
        "help": "Bandwidth maksimum. 0 = tanpa batas (tidak disarankan)."
      },
      "max_downloads_per_run": {
        "label": "Maks. unduhan per sesi",
        "help": "Sisanya tetap di antrean."
      },
      "max_downloads_per_day": {
        "label": "Maks. unduhan per hari",
        "help": "Penghitung mencakup unduhan manual dan otomatis sekaligus."
      },
      "max_searches_per_hour": {
        "label": "Maks. pencarian per jam",
        "help": "Melindungi dari pencarian tanpa henti yang tidak disengaja."
      },
      "backoff_initial_hours": {
        "label": "Backoff – nilai awal",
        "help": "Lama blokir setelah HTTP 429 atau “konfirmasi bahwa Anda bukan bot”."
      },
      "backoff_max_hours": {
        "label": "Backoff – maksimum",
        "help": "Lama blokir berlipat ganda pada setiap blokir berikutnya hingga nilai ini."
      },
      "pace": {
        "label": "Tempo YouTube",
        "help": "Seberapa keras HCLoader boleh memakai YouTube. Hanya untuk YouTube; platform lain memakai nilainya sendiri. Permintaan selalu berjalan satu per satu, dan HTTP 429 / pemeriksaan bot selalu memulai backoff."
      },
      "resolve_missing_per_search": {
        "label": "Muat detail yang hilang per pencarian",
        "help": "Setelah pencarian, hasil YouTube tanpa durasi dimuat satu per satu di latar belakang (kuota per jam sendiri, lihat di bawah). Pada “Lembut” paling banyak sejumlah ini per pencarian; “Lebih banyak hasil & detail” dan “Tanpa pertimbangan” memuat semuanya. 0 = mati."
      },
      "max_details_per_hour": {
        "label": "Pencarian detail per jam",
        "help": "Kuota per jam sendiri untuk melengkapi hasil tanpa durasi; pencarian tetap memiliki batasnya sendiri. 0 = tanpa pencarian otomatis. “Lebih banyak hasil & detail” menaikkannya menjadi minimal 120, “Tanpa pertimbangan” menghapusnya."
      }
    },
    "backoff": {
      "none": "Tidak ada backoff aktif ({p})",
      "none_detail": "Pencarian, daftar pantau, dan unduhan dari {p} diizinkan.",
      "active": "Backoff aktif ({p})",
      "active_detail": "hingga {t} · sisa {rest} · level {level}",
      "blocked": "{p} memberi sinyal blokir. Pencarian, daftar pantau, dan unduhan dari {p} diblokir hingga waktunya habis.",
      "clear": "Cabut manual",
      "sc_off": "SoundCloud dinonaktifkan",
      "sc_off_detail": "Tidak ada pencarian SoundCloud, pemeriksaan daftar pantau, maupun unduhan dari SoundCloud.",
      "p_off": "{p} dinonaktifkan",
      "p_off_detail": "Tidak ada pencarian {p}, pemeriksaan daftar pantau, maupun unduhan dari {p}."
    },
    "soundcloud": {
      "enabled": {
        "label": "Gunakan SoundCloud",
        "help": "Nonaktif: tidak ada pencarian SoundCloud, tidak ada pemeriksaan sumber SoundCloud, dan tidak ada unduhan SoundCloud. Yang sudah diunduh tetap ada di pustaka."
      },
      "sleep_requests": {
        "label": "Jeda antar permintaan",
        "help": "Waktu tunggu antar kueri metadata ke SoundCloud (pencarian, daftar pantau)."
      },
      "sleep_interval": {
        "label": "Jeda unduhan – minimum",
        "help": "Setelah tiap unduhan SoundCloud, jeda acak antara minimum dan maksimum menyusul."
      },
      "max_sleep_interval": {
        "label": "Jeda unduhan – maksimum",
        "help": "Batas atas jeda acak."
      },
      "limit_rate_mb": {
        "label": "Kecepatan unduh",
        "help": "Bandwidth maksimum. 0 = tanpa batas (tidak disarankan)."
      },
      "max_downloads_per_run": {
        "label": "Maks. unduhan per sesi",
        "help": "Penghitung terpisah untuk SoundCloud. Sisanya tetap di antrean."
      },
      "max_downloads_per_day": {
        "label": "Maks. unduhan per hari",
        "help": "Penghitung terpisah untuk SoundCloud, unduhan manual dan otomatis sekaligus."
      },
      "max_searches_per_hour": {
        "label": "Maks. pencarian per jam",
        "help": "Penghitung terpisah untuk SoundCloud."
      },
      "backoff_initial_hours": {
        "label": "Backoff – nilai awal",
        "help": "Lama blokir setelah SoundCloud melaporkan terlalu banyak permintaan (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Backoff – maksimum",
        "help": "Lama blokir berlipat ganda pada setiap blokir berikutnya hingga nilai ini."
      }
    },
    "ladder": {
      "label": "Level",
      "help": "Bagaimana lama blokir bertambah dengan nilai saat ini.",
      "reset": "Setel ulang setelah sesi berhasil",
      "invalid": "Nilai tidak valid"
    },
    "network": {
      "po_token_mode": {
        "label": "Mode",
        "help": "Plugin bgutil untuk yt-dlp. Skrip menjalankan Deno saat diperlukan, HTTP menjaga server lokal tetap berjalan."
      },
      "po_token_port": {
        "label": "Port HTTP",
        "help": "Hanya mode HTTP. Server mendengarkan di 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Masa berlaku token",
        "help": "Setelah waktu ini token baru dibuat. Nilai dibulatkan ke jam penuh (minimal 1 j)."
      },
      "cookies_from_browser": {
        "label": "Cookie dari browser",
        "help": "Memasukkan yt-dlp dengan login browser Anda. Aktifkan hanya jika tidak lagi berfungsi tanpanya."
      },
      "proxy": {
        "label": "Proxy",
        "help": "Opsional, mis. socks5://127.0.0.1:1080. Kosong = koneksi langsung.",
        "ph": "tanpa proxy"
      }
    },
    "po": {
      "active": "PO-Token aktif",
      "inactive": "PO-Token nonaktif",
      "error": "Galat PO-Token",
      "mode": "Mode",
      "test": "Uji",
      "testing": "Menguji …",
      "test_ok": "Pengujian berhasil.",
      "test_fail": "Pengujian gagal.",
      "unsaved": "Pengujian memakai pengaturan yang tersimpan. Simpan perubahan Anda dulu."
    },
    "cookies": {
      "warn_off": "<b>Disarankan: nonaktif.</b> PO-Token dan cookie browser sekaligus dapat menimbulkan masalah.",
      "warn_on": "<b>Solusi sementara aktif.</b> PO-Token dan cookie browser sekaligus dapat menyebabkan galat atau pemblokiran, dan akun YouTube Anda dipakai untuk permintaan. Nonaktifkan lagi begitu berfungsi tanpanya. Cookie tidak pernah masuk ke log."
    },
    "schedule": {
      "in_app_check": {
        "label": "Periksa saat aplikasi berjalan",
        "help": "Daftar pantau diperiksa pada interval yang diatur selama jendela terbuka."
      },
      "watchlist_interval_hours": {
        "label": "Interval",
        "help": "Jarak waktu antara dua pemeriksaan di aplikasi."
      },
      "entries_per_source": {
        "label": "Entri per sumber",
        "help": "Berapa entri terbaru yang diambil (ringan) per pemeriksaan (bawaan untuk sumber baru)."
      },
      "task_scheduler_enabled": {
        "label": "Gunakan Penjadwal Tugas",
        "help": "Juga memeriksa daftar pantau saat aplikasi tertutup (headless). Diaktifkan oleh “Buat tugas”."
      },
      "task_time": {
        "label": "Waktu",
        "help": "Waktu mulai harian tugas terjadwal."
      }
    },
    "next": {
      "title": "Pemeriksaan berikutnya",
      "off": "Tidak ada pemeriksaan otomatis",
      "off_detail": "Baik pemeriksaan di aplikasi maupun tugas Windows tidak aktif. Daftar pantau hanya diperiksa secara manual.",
      "app_detail": "Di aplikasi, setiap {h} j – selama HCLoader berjalan.",
      "task_detail": "Lewat Penjadwal Tugas Windows, setiap hari pukul {time} – bahkan saat aplikasi tertutup.",
      "any_detail": "Yang lebih awal antara interval aplikasi dan tugas Windows.",
      "also_task": "Juga: tugas Windows setiap hari pukul {time}.",
      "also_app": "Juga di aplikasi setiap {h} j.",
      "pending": "Belum dijadwalkan",
      "pending_detail": "Aplikasi menetapkan tanggal berikutnya begitu pertama kali memeriksa daftar pantau.",
      "due": "Jatuh tempo – segera dimulai",
      "backoff": "<b>Backoff aktif.</b> Tidak ada pemeriksaan hingga {t}; jadwalnya dikejar atau dilewati setelahnya.",
      "unsaved": "Perubahan jadwal yang belum disimpan baru berlaku setelah disimpan."
    },
    "task": {
      "loading": "Menanyakan tugas …",
      "registered": "Tugas terdaftar",
      "registered_detail": "{name} · setiap hari {time} · jalan berikutnya {next}",
      "none": "Tidak ada tugas terdaftar",
      "none_detail": "Membuat tugas Windows harian pukul {time} (schtasks).",
      "create": "Buat tugas",
      "remove": "Hapus tugas",
      "moved": "Aplikasi dipindahkan – buat ulang tugas",
      "moved_detail": "Tugas terjadwal masih memulai {cmd}. Membuat ulang akan memakai folder aplikasi saat ini.",
      "recreate": "Buat ulang tugas",
      "unknown": "Status tugas tidak diketahui",
      "unknown_detail": "Penjadwal Tugas Windows tidak merespons. Pengaturan tetap tidak berubah.",
      "recheck": "Periksa lagi"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Kurangi efek",
        "help": "Menonaktifkan scanline, glitch, dan semua animasi."
      },
      "scanlines": {
        "label": "Scanline & noise",
        "help": "Lapisan halus di atas seluruh antarmuka."
      },
      "pulse_bpm": {
        "label": "Denyut kick",
        "help": "Ketukan tempat bilah kemajuan berdenyut."
      }
    },
    "pulse_preview": {
      "label": "Pratinjau",
      "help": "Begini unduhan yang sedang berjalan berdenyut.",
      "off": "Efek dikurangi"
    },
    "versions": {
      "plugin": "Plugin PO-Token",
      "was": "sebelumnya {v}"
    },
    "update": {
      "label": "yt-dlp & plugin",
      "help": "YouTube terus berubah. Jika terjadi galat, perbarui dulu (pip di venv).",
      "button": "Perbarui yt-dlp & plugin",
      "running": "Memperbarui …",
      "last_check": "Pemeriksaan terakhir",
      "restart": "<b>Perlu mulai ulang.</b> yt-dlp telah diperbarui. Pencarian dan unduhan diblokir hingga HCLoader dimulai ulang; antrean tetap tersimpan.",
      "restart_title": "Perlu mulai ulang",
      "restart_text": "yt-dlp telah diperbarui. Tutup dan mulai ulang HCLoader – hingga saat itu pencarian dan unduhan diblokir, antrean tetap tersimpan.",
      "out_live": "Keluaran · berjalan selama {t}",
      "out_done": "Keluaran · selesai setelah {t}",
      "out_failed": "Keluaran · gagal",
      "out_last": "Keluaran",
      "waiting": "Memulai pip …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Periksa pembaruan saat mulai",
        "help": "yt-dlp dan plugin PO-Token, paling banyak sekali sehari."
      },
      "check_app_updates_on_start": {
        "label": "Periksa pembaruan HCLoader saat mulai",
        "help": "Menanyakan GitHub sekali per awal untuk versi baru. Tidak ada yang diunduh sampai Anda mengklik."
      },
      "apply_update_on_exit": {
        "label": "Pasang pembaruan saat keluar",
        "help": "Pembaruan yang sudah diunduh dipasang saat HCLoader ditutup (“Nanti”). Nonaktif: ditawarkan lagi saat mulai berikutnya."
      },
      "update_repo": {
        "label": "Sumber pembaruan (GitHub)",
        "help": "Repo dalam format “pemilik/repo”. Ubah hanya untuk fork."
      },
      "import_fingerprint": {
        "label": "Impor: bandingkan lewat audio",
        "help": "File tanpa id dicocokkan lewat sidik jari audionya (perlu ffmpeg)."
      },
      "import_move": {
        "label": "Impor: pindahkan ke folder musik",
        "help": "Bawaan untuk impor baru. Mati: file tetap di tempatnya."
      },
      "backup_folder": {
        "label": "Folder cadangan",
        "help": "Tempat file cadangan disimpan. Kosong: “backups” di folder data.",
        "ph": "kosong = folder data\\backups"
      }
    },
    "db": {
      "label": "Basis data",
      "help": "Status semua video, sumber, dan sesi. Pencadangan menyalin file ke folder “backups”.",
      "backup": "Buat cadangan DB",
      "backing_up": "Mencadangkan …",
      "open": "Folder data",
      "open_logs": "Folder log",
      "open_title": "Buka folder berisi basis data, konfigurasi, dan cadangan",
      "open_logs_title": "Buka folder berisi file log",
      "info": {
        "other": "{n} entri · {mb} MB"
      },
      "last": "Cadangan terakhir",
      "never": "belum ada",
      "keep": "10 cadangan terbaru disimpan, yang lebih lama dihapus pada pencadangan berikutnya.",
      "backups": "Cadangan",
      "backups_more": "+ {n} lebih lama di folder “backups”",
      "fresh": "baru"
    },
    "reset_all": {
      "label": "Semua pengaturan",
      "help": "Mengembalikan semua tab ke bawaan. Basis data dan file musik tidak tersentuh.",
      "button": "Setel ulang semuanya"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Pencarian per jam",
        "help": "“Cari set yang belum ada” menyebar pencariannya secara merata (10 = satu tiap 6 mnt). Batas global pencarian per jam juga berlaku."
      },
      "collector_results_per_search": {
        "label": "Hasil per pencarian",
        "help": "Berapa banyak hasil yang diperiksa satu pencarian set yang belum ada (satu permintaan per pencarian)."
      },
      "collector_auto_confirm": {
        "label": "Konfirmasi otomatis mulai",
        "help": "Mulai tingkat keyakinan ini, hasil dianggap sah tanpa konfirmasimu – hanya jika judul memuat DJ, festival, dan tahun. Semua yang di bawahnya menunggu satu klik."
      },
      "detect": {
        "label": "Deteksi otomatis",
        "help": "Menetapkan festival atau seri, tahun, panggung, dan jenis set pada hasil dan unduhan baru. Nilai yang diatur manual tidak pernah ditimpa."
      },
      "min_confidence": {
        "label": "Ambang deteksi",
        "help": "Tingkat keyakinan agar kecocokan ditetapkan. Di bawahnya, kecocokan hanya muncul sebagai saran yang bisa Anda terima."
      },
      "year_from_upload_date": {
        "label": "Tahun dari tanggal unggah",
        "help": "Jika judul tidak memuat tahun, tahun unggah dipakai (dianggap kurang pasti)."
      },
      "match_description": {
        "label": "Cari juga di deskripsi",
        "help": "Mencari nama festival juga di deskripsi yang tersimpan."
      },
      "extra_stages": {
        "label": "Panggung tambahan",
        "help": "Nama panggung selain yang bawaan (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ panggung"
      }
    },
    "fest_types": {
      "label": "Istilah jenis set sendiri",
      "help": "Kata dalam judul yang menunjukkan jenis set. Diperiksa sebelum istilah bawaan.",
      "ph": "Istilah dalam judul",
      "add": "Istilah"
    },
    "fest_test": {
      "label": "Uji judul",
      "help": "Menampilkan apa yang ditemukan deteksi dalam sebuah judul. Tidak ada yang disimpan; pengaturan tersimpan yang berlaku.",
      "ph": "mis. Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Tidak ada yang terdeteksi",
      "assigned": "akan ditetapkan",
      "suggested": "hanya saran"
    },
    "fest_status": {
      "title": "{assigned} dari {total} mix ditetapkan",
      "last": "Proses terakhir",
      "help": "Berjalan luring pada pustaka yang ada. Nilai manual tetap; berkas tidak ditandai ulang atau dipindahkan.",
      "button": "Tetapkan festival sekarang",
      "running": "Menetapkan … {done} / {total}"
    },
    "series": {
      "hint": "Festival, acara radio, dan podcast yang dikenal. Perubahan pada daftar ini langsung disimpan.",
      "add": "Seri",
      "show_hidden": "Tampilkan yang disembunyikan",
      "reset_all": "Setel ulang seri bawaan",
      "builtin": "bawaan",
      "own": "sendiri",
      "modified": "diubah",
      "hidden": "disembunyikan",
      "no_aliases": "tanpa alias",
      "enable": "Deteksi seri ini",
      "hide": "Sembunyikan",
      "restore": "Pulihkan",
      "new_title": "Seri baru",
      "edit_title": "Edit seri",
      "name": "Nama",
      "kind": "Jenis",
      "default_genre": "Genre bawaan",
      "aliases": "Alias",
      "aliases_help": "Ejaan lain. Satu kecocokan di judul sudah cukup.",
      "weak_aliases": "Alias lemah",
      "weak_help": "Kata umum yang hanya dihitung bila disertai tahun.",
      "variants": "Varian",
      "variants_help": "Edisi tersendiri, mis. Australia atau at Home.",
      "channels": "Kanal penyelenggara",
      "channels_help": "Nama, ID, atau URL kanal. Hanya menaikkan keyakinan."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Entri maks. per sumber",
        "help": "“Baca semua (sekali)” di daftar pantauan membaca paling banyak sejumlah ini entri dari kanal atau playlist."
      },
      "backfill_requests_per_hour": {
        "label": "Permintaan per jam",
        "help": "Permintaan halaman “Baca semua” disebar merata (120 = satu tiap 30 d); jeda normal dan backoff juga berlaku. Jalankan terjadwal (Task Scheduler) melanjutkan paling banyak sejumlah ini permintaan."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Analisis setelah setiap unduhan",
        "help": "Mengukur kenyaringan (EBU R128) dan menghitung bentuk gelombang tepat setelah unduhan – offline, prioritas rendah, satu file per waktu."
      },
      "write_tags": {
        "label": "Tulis tag ReplayGain",
        "help": "Menulis REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) atau R128_TRACK_GAIN (Opus) ke file agar pemutar lain juga dapat memakainya. Audio tidak pernah di-encode ulang."
      },
      "waveforms": {
        "label": "Hitung bentuk gelombang di muka",
        "help": "Juga menghitung bentuk gelombang saat analisis. Mati: hanya saat set pertama kali diputar."
      }
    },
    "analysis": {
      "title": "{done} dari {total} file dianalisis",
      "counts": "{tagged} bertag · {waves} bentuk gelombang · {failed} gagal",
      "help": "Berjalan offline di seluruh pustaka, satu file per waktu dengan prioritas rendah – tanpa jaringan, audio tetap utuh. Dapat dibatalkan kapan saja.",
      "button": "Analisis file baru",
      "button_n": "Analisis {n} baru",
      "all": "Analisis ulang semua",
      "all_title": "Ukur ulang setiap file (mis. setelah mengganti file di luar aplikasi)",
      "running": "Menganalisis … {done} / {total}",
      "no_ffmpeg_title": "ffmpeg tidak ada",
      "no_ffmpeg": "Kenyaringan dan bentuk gelombang memerlukan ffmpeg (bin\\ffmpeg.exe, dipasang oleh setup.ps1). Pengaturan › Pemeliharaan menampilkan statusnya."
    },
    "playlists": {
      "folder": {
        "label": "Folder playlist",
        "help": "Tempat playlist hasil ekspor disimpan. Kosong = “Playlists” di folder tujuan.",
        "ph": "“Playlists” di folder tujuan"
      },
      "relative_paths": {
        "label": "Jalur relatif",
        "help": "Entri relatif terhadap playlist agar tetap berfungsi saat folder musik dipindahkan (mis. ke USB). File di drive lain selalu mendapat jalur lengkap."
      },
      "sync_after_download": {
        "label": "Perbarui playlist tersimpan setelah unduhan",
        "help": "Playlist yang diekspor dengan “Selalu perbarui” ditulis ulang setelah setiap unduhan – hanya lokal, tanpa jaringan."
      }
    },
    "playlists_saved": {
      "label": "Playlist tersimpan",
      "help": "Setiap ekspor diingat di sini. “Selalu perbarui” menulis ulang setelah unduhan.",
      "none": "Belum ada playlist yang diekspor – gunakan “M3U” di pustaka, di halaman DJ, atau di daftar periksa.",
      "gone": "file hilang",
      "sync": "Selalu perbarui",
      "sync_title": "Tulis ulang playlist ini setelah unduhan",
      "forget": "Hapus dari daftar (file tetap ada)",
      "now": "Perbarui sekarang"
    },
    "notifications": {
      "enabled": {
        "label": "Notifikasi Windows",
        "help": "Tampilkan notifikasi di pusat notifikasi Windows – juga setelah pemeriksaan terjadwal saat aplikasi ditutup."
      },
      "new_sets": {
        "label": "Set baru di kotak masuk",
        "help": "Pemeriksaan watchlist (di aplikasi atau terjadwal) menemukan set baru."
      },
      "downloads_done": {
        "label": "Unduhan selesai",
        "help": "Satu pesan per putaran unduhan dengan jumlah set dan judulnya."
      },
      "downloads_failed": {
        "label": "Unduhan gagal",
        "help": "Satu pesan per putaran jika ada unduhan yang gagal. Detail tetap di Unduhan."
      },
      "quiet_hours": {
        "label": "Jam tenang",
        "help": "Tidak ada notifikasi selama waktu ini. Yang terjadi ditampilkan setelahnya sebagai satu ringkasan."
      },
      "quiet_from": {
        "label": "Dari",
        "help": "Awal jam tenang (24 jam)."
      },
      "quiet_to": {
        "label": "Sampai",
        "help": "Akhir jam tenang. Lebih awal dari awal = melewati tengah malam (mis. 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Notifikasi aktif",
      "off": "Notifikasi nonaktif",
      "detail": "Ditampilkan melalui {backend}. Beberapa kejadian berdekatan menjadi satu notifikasi.",
      "backend_powershell": "Windows PowerShell (bawaan Windows)",
      "backend_winrt": "API notifikasi Windows (pywinrt)",
      "test": "Kirim uji",
      "testing": "Mengirim …",
      "test_sent": "Notifikasi uji terkirim – lihat pojok kanan bawah layar.",
      "unavailable": "Notifikasi Windows tidak tersedia",
      "unavailable_detail": "Sistem ini tidak dapat menampilkannya (Windows PowerShell tidak ada atau diblokir). Kejadian hanya ditulis ke log."
    },
    "media_server": {
      "type": {
        "label": "Server media",
        "help": "Server mana yang memindai ulang perpustakaannya setelah unduhan. Nonaktif = HCLoader tidak menghubungi server media apa pun."
      },
      "url": {
        "label": "Alamat server",
        "help": "Alamat di jaringan rumah Anda, mis. http://192.168.1.10:32400 (Plex) atau http://nas:8096 (Jellyfin). Hanya alamat ini yang dihubungi.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Folder di server",
        "help": "Lokasi folder tujuan Anda menurut server (NAS, Docker), mis. /data/music/HCLoader. Kosong = jalur yang sama seperti di sini. Diperlukan agar hanya folder baru yang dipindai.",
        "ph": "jalur yang sama dengan folder tujuan"
      },
      "delay_seconds": {
        "label": "Tunggu sebelum memindai",
        "help": "Setelah unduhan terakhir, tunggu selama ini – beberapa unduhan menjadi satu pemindaian."
      },
      "verify_tls": {
        "label": "Periksa sertifikat",
        "help": "Untuk alamat https://. Matikan hanya untuk sertifikat self-signed di jaringan rumah Anda."
      }
    },
    "ms": {
      "off": "Tidak ada server media",
      "off_detail": "Pilih Plex atau Jellyfin di bawah agar perpustakaannya dipindai ulang setelah unduhan.",
      "unsaved": "Perubahan belum disimpan – pemindaian memakai pengaturan yang tersimpan.",
      "on": "{server} diperbarui setelah unduhan",
      "last_ok": "Pemindaian terakhir {t} ({n} file baru)",
      "last_fail": "Pemindaian terakhir {t} gagal",
      "never": "Belum ada pemindaian",
      "all_libraries": "Semua perpustakaan",
      "no_secret": "Belum ada token / kunci API tersimpan – masukkan di bawah lalu uji koneksi.",
      "scan_now": "Pindai sekarang",
      "scanning": "Meminta …",
      "scan_sent": "Pemindaian diminta – server membaca perpustakaan di latar belakang.",
      "secret_plex": {
        "label": "Token Plex",
        "help": "X-Plex-Token Anda (Plex Web › item apa pun › Info › Lihat XML: “X-Plex-Token=” di alamat). Disimpan di Windows Credential Manager setelah uji berhasil – tidak pernah di config.yaml atau log."
      },
      "secret_jellyfin": {
        "label": "Kunci API Jellyfin",
        "help": "Dasbor › Kunci API › “+”. Disimpan di Windows Credential Manager setelah uji berhasil – tidak pernah di config.yaml atau log."
      },
      "secret_ph": "tempel di sini",
      "secret_kept": "tersimpan – biarkan kosong untuk mempertahankan",
      "stored_short": "tersimpan",
      "stored_title": "Tersimpan di Windows Credential Manager",
      "forget": "Hapus",
      "forgotten": "Token dihapus dari Windows Credential Manager",
      "connect": {
        "label": "Koneksi",
        "help": "Memeriksa alamat dan token serta memuat daftar perpustakaan. Dua permintaan singkat ke server Anda, tidak lebih."
      },
      "test": "Uji koneksi",
      "testing": "Menguji …",
      "test_ok": "Terhubung ke {name} (versi {v}).",
      "test_libs": "{n} perpustakaan ditemukan.",
      "stored": "Token tersimpan.",
      "library": {
        "label": "Perpustakaan",
        "help": "Perpustakaan mana yang dipindai. “Semua perpustakaan” memindai semuanya (lebih lambat di server besar)."
      },
      "lib_paths": "Folder di server: {p}"
    },
    "platform": {
      "enabled": {
        "label": "Gunakan {p}",
        "help": "Nonaktif: tidak ada pencarian {p}, tidak ada pemeriksaan sumber {p}, dan tidak ada unduhan {p}. Yang sudah diunduh tetap ada di pustaka."
      },
      "sleep_requests": {
        "label": "Jeda antar permintaan",
        "help": "Waktu tunggu antar kueri metadata ke {p} (pencarian, daftar pantau)."
      },
      "sleep_interval": {
        "label": "Jeda unduhan – minimum",
        "help": "Setelah tiap unduhan {p}, jeda acak antara minimum dan maksimum menyusul."
      },
      "max_sleep_interval": {
        "label": "Jeda unduhan – maksimum",
        "help": "Batas atas jeda acak."
      },
      "limit_rate_mb": {
        "label": "Kecepatan unduh",
        "help": "Bandwidth maksimum. 0 = tanpa batas (tidak disarankan)."
      },
      "max_downloads_per_run": {
        "label": "Maks. unduhan per sesi",
        "help": "Penghitung terpisah untuk {p}. Sisanya tetap di antrean."
      },
      "max_downloads_per_day": {
        "label": "Maks. unduhan per hari",
        "help": "Penghitung terpisah untuk {p}, unduhan manual dan otomatis sekaligus."
      },
      "max_searches_per_hour": {
        "label": "Maks. pencarian per jam",
        "help": "Penghitung terpisah untuk {p}."
      },
      "backoff_initial_hours": {
        "label": "Backoff – nilai awal",
        "help": "Lama blokir setelah {p} melaporkan terlalu banyak permintaan (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Backoff – maksimum",
        "help": "Lama blokir berlipat ganda pada setiap blokir berikutnya hingga nilai ini."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Deteksi unggahan ulang",
        "help": "Menghitung sidik jari audio ringkas per set secara offline dengan ffmpeg dan membandingkan unduhan baru dengan pustaka Anda. Kecocokan ditandai “Kemungkinan unggahan ulang dari …” – tidak ada yang dihapus otomatis."
      },
      "fingerprint_after_download": {
        "label": "Sidik jari setelah tiap unduhan",
        "help": "Satu file setiap kali dengan prioritas rendah, setelah analisis kenyaringan. Mati: hanya pencocokan pustaka di bawah."
      },
      "precheck": {
        "label": "Periksa sebelum mengunduh",
        "help": "Sebelum unduhan juga membandingkan durasi (±5 dtk) dan judul dengan pustaka di platform yang sama – tanpa permintaan tambahan. Hasil cocok masuk ke kotak masuk, bukan antrean, dan menampilkan “Kemungkinan sudah diunduh”."
      },
      "head_minutes": {
        "label": "Menit dari awal",
        "help": "Seberapa banyak bagian awal yang masuk ke sidik jari. Lebih banyak = lebih aman untuk set dengan intro panjang yang sama, sedikit lebih lambat."
      },
      "windows": {
        "label": "Jendela tambahan",
        "help": "Jendela 30 detik pada waktu tetap: separuh dari awal (5, 10, 15 … mnt), separuh sebelum akhir (2, 6, 12 … mnt), agar salinan dengan intro atau outro lebih panjang tetap sejajar. Dengan ini dua set berbeda yang dibuka dengan lagu yang sama dapat dibedakan. 0 = hanya awal."
      },
      "min_score": {
        "label": "Ambang kecocokan",
        "help": "Proporsi hash sidik jari yang cocok agar set dianggap unggahan ulang. Lebih rendah = menemukan lebih banyak, tapi lebih banyak salah."
      },
      "title": "{done} dari {total} file punya sidik jari",
      "marks": "{open} terbuka · {linked} tertaut · {kept} disimpan",
      "help": "Berjalan offline di pustaka, satu file setiap kali dengan prioritas rendah – tanpa jaringan, audio tidak berubah. Bisa dibatalkan kapan saja.",
      "button": "Cocokkan file baru",
      "button_n": "Cocokkan {n} baru",
      "all": "Cocokkan semua lagi",
      "all_title": "Hitung ulang setiap sidik jari (mis. setelah mengubah jendela) – keputusan Anda tetap",
      "running": "Mencocokkan … {done} / {total} · {found} ditemukan",
      "show": "Tampilkan {n} di pustaka",
      "no_ffmpeg": "Sidik jari memerlukan ffmpeg (bin\\ffmpeg.exe, dipasang oleh setup.ps1). Pengaturan › Pemeliharaan menampilkan statusnya."
    },
    "pace": {
      "desc_gentle": "Bawaan. Jeda dan batas di bawah berlaku tanpa perubahan.",
      "desc_more": "Hingga 100 hasil per pencarian, durasi/tanggal pasti untuk hasil yang belum punya, paling lama 1 dtk antar permintaan, 10–30 dtk antar unduhan, minimal 60 pencarian per jam. Menggantikan nilai yang lebih ketat di bawah.",
      "desc_unlimited": "Tanpa jeda antar permintaan atau unduhan, tanpa batas pencarian per jam, tanpa batas kecepatan, hingga 200 hasil per pencarian. Batas unduhan per proses dan per hari tetap berlaku.",
      "warn": "<b>YouTube berhak memblokir alamat IP Anda – sementara atau lebih lama.</b> Gunakan dengan risiko sendiri. Backoff setelah HTTP 429 / pemeriksaan bot tetap aktif, agar blokir tidak terus dibebani."
    },
    "backup": {
      "label": "File cadangan",
      "help": "Satu file berisi database, pengaturan (tanpa kata sandi dan token), arsip unduhan, dan metadata – mis. untuk pindah ke PC baru.",
      "create": "Buat cadangan",
      "creating": "Menyimpan …",
      "restore": "Pulihkan …",
      "restoring": "Memulihkan …",
      "open": "Folder cadangan",
      "open_title": "Buka folder berisi file cadangan",
      "note": "Sebelum memulihkan, keadaan saat ini disimpan sebagai cadangan. File musik tidak termasuk dalam cadangan.",
      "too_new": "Cadangan ini berasal dari HCLoader yang lebih baru – perbarui dulu."
    },
    "care": {
      "label": "Koleksi",
      "help": "Impor mix yang sudah kamu punya, atau periksa pustaka untuk file yang hilang dan tag yang rusak.",
      "import": "Impor koleksi …",
      "check": "Periksa pustaka …"
    },
    "diag": {
      "label": "Paket diagnostik",
      "help": "ZIP berisi log, versi, dan pengaturan untuk laporan bug.",
      "create": "Buat paket diagnostik",
      "creating": "Mengumpulkan …",
      "note": "Kata sandi, token, dan cookie dihapus; nama pengguna di jalur diganti. Tanpa musik dan tanpa database."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Analisis setelah setiap unduhan",
        "help": "Mengukur tempo dan kunci secara offline dengan ffmpeg pada prioritas rendah. Tanpa akses jaringan."
      },
      "write_tags": {
        "label": "Tulis tag BPM/kunci",
        "help": "TBPM dan TKEY di dalam file. „File sendiri” hanya menyentuh file yang diunduh HCLoader sendiri, tidak pernah file impor."
      },
      "genre_hint": {
        "label": "Saran genre dari BPM",
        "help": "Mix yang belum diurutkan mendapat saran (mis. 200 BPM → Uptempo). Hanya petunjuk, tidak pernah diterapkan otomatis."
      }
    },
    "tempo_status": {
      "title": "{done} dari {total} file diukur",
      "counts": "{tagged} diberi tag · {failed} gagal",
      "help": "Berjalan offline di seluruh pustaka, satu file sekaligus dengan prioritas rendah. Dapat dibatalkan kapan saja dan melanjutkan dari titik berhenti.",
      "button": "Ukur file baru",
      "button_n": "Ukur {n} baru",
      "all": "Ukur ulang semua",
      "all_title": "Ukur ulang setiap file (mis. setelah mengganti file di luar aplikasi)",
      "running": "Mengukur … {done} / {total}",
      "no_numpy_title": "numpy tidak ada",
      "no_numpy": "Deteksi BPM dan kunci memerlukan paket Python numpy. Jalankan setup.ps1 lagi atau perbarui aplikasi.",
      "no_ffmpeg": "Deteksi BPM dan kunci memerlukan ffmpeg (bin\\ffmpeg.exe, dipasang oleh setup.ps1). Pengaturan › Pemeliharaan menampilkan statusnya."
    },
    "setup": {
      "label": "Asisten penyiapan",
      "help": "Bahasa, alat, folder musik, kecepatan YouTube, minat, saran daftar pantau, dan analisis – langkah demi langkah.",
      "button": "Buka asisten penyiapan"
    },
    "dj_export_open": {
      "label": "Ekspor untuk perangkat lunak DJ",
      "help": "XML rekordbox, crate Serato, M3U8, atau CSV – hanya ditulis ke file yang Anda pilih.",
      "button": "Buka ekspor DJ"
    },
    "dj_export": {
      "folder": {
        "label": "Folder ekspor",
        "help": "Tempat ekspor XML rekordbox, CSV, dan M3U8 disimpan. Kosong = “DJ export” di folder tujuan.",
        "ph": "“DJ export” di folder tujuan"
      },
      "serato_folder": {
        "label": "Folder crate Serato",
        "help": "Biasanya Musik\\_Serato_\\Subcrates, atau _Serato_\\Subcrates di drive eksternal. Kosong = folder itu jika ada, jika tidak “Serato” di folder ekspor.",
        "ph": "Musik\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory cue",
        "help": "rekordbox: awal trek dari daftar trek menjadi memory cue."
      },
      "hot_cues": {
        "label": "Hot cue",
        "help": "rekordbox: delapan awal trek pertama juga menjadi hot cue A–H."
      },
      "beat_grid": {
        "label": "Beat grid",
        "help": "rekordbox: tulis beat grid dari BPM terukur, mulai 0:00. Mati = rekordbox menganalisisnya."
      },
      "csv_delimiter": {
        "label": "Pemisah CSV",
        "help": "Titik koma untuk Excel dengan pengaturan regional Jerman atau Swiss."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Gunakan lagu dari pustaka",
        "help": "File unduhan hingga durasi di bawah dihitung sebagai lagu tunggal dan masuk ke indeks. File yang lebih panjang adalah mix."
      },
      "tracks_folder": {
        "label": "Folder lagu tambahan",
        "help": "Folder berisi lagu tunggal milikmu (MP3, FLAC, WAV …), dibaca offline termasuk subfolder. Kosong = tidak ada.",
        "ph": "mis. D:\\Musik\\Lagu"
      },
      "max_track_minutes": {
        "label": "Lagu tunggal terpanjang",
        "help": "File hingga durasi ini dihitung sebagai lagu; yang lebih panjang dianggap mix dan dilewati."
      },
      "pitch_range": {
        "label": "Toleransi tempo",
        "help": "Seberapa jauh DJ mungkin mempercepat atau memperlambat lagu (pitch ±). Lebih besar menemukan lebih banyak, tetapi lebih lambat. 0 = hanya tempo asli."
      },
      "key_lock": {
        "label": "Juga dengan key lock",
        "help": "Juga mencari lagu yang tempo-nya diubah tanpa mengubah nada (master tempo / key lock). Sedikit lebih lambat."
      },
      "service": {
        "label": "Layanan pengenalan",
        "help": "Mati secara bawaan. AudD mengenali lagu yang tidak ada di indeksmu – perlu kunci API milikmu dan bisa berbayar."
      },
      "service_consent": {
        "label": "Izinkan mengirim cuplikan",
        "help": "Cuplikan audio pendek dari celah yang tidak dikenali dikirim ke layanan pihak ketiga. Tanpa persetujuan ini tidak ada yang dikirim."
      },
      "service_max_per_mix": {
        "label": "Permintaan per mix",
        "help": "Paling banyak sejumlah cuplikan ini per mix, celah terpanjang lebih dulu."
      },
      "service_max_per_hour": {
        "label": "Permintaan per jam",
        "help": "Batas per jam untuk semua mix. Jika layanan menolak (HTTP 429 atau batas tercapai), ia berhenti sejenak – tanpa percobaan ulang."
      },
      "snippet_seconds": {
        "label": "Panjang cuplikan",
        "help": "Panjang setiap cuplikan yang dikirim. Biasanya 10–12 dtk sudah cukup."
      }
    },
    "recog_status": {
      "title": "{n} lagu milikmu di indeks",
      "detail": "{size} MB · {folder} dari folder · {failed} tak terbaca",
      "help": "Dibuat offline dengan ffmpeg, satu file demi satu dengan prioritas rendah. Lagu baru ditambahkan otomatis sebelum setiap pemindaian.",
      "button": "Perbarui indeks",
      "all": "Bangun ulang semua",
      "all_title": "Baca ulang semua lagu (mis. setelah mengganti file)",
      "running": "Mengindeks … {done} / {total}",
      "done": "Indeks diperbarui: {n} lagu ditambahkan, {failed} tak terbaca.",
      "cancelled": "Indeks dijeda setelah {n} lagu – lanjut lain kali.",
      "no_tools_title": "Pengenalan tidak tersedia",
      "no_numpy": "Pengenalan lagu memerlukan paket Python numpy. Jalankan setup.ps1 lagi atau perbarui aplikasi.",
      "no_ffmpeg": "Pengenalan lagu memerlukan ffmpeg (bin\\ffmpeg.exe, dipasang oleh setup.ps1). Pengaturan › Pemeliharaan menampilkan statusnya.",
      "ram": "{ram} MB memori saat mengenali",
      "ram_high": "Indeks memerlukan sekitar {ram} MB memori saat sebuah mix dikenali (dibebaskan sesudahnya). «Lagu tunggal terpanjang» yang lebih pendek atau lebih sedikit lagu folder membuatnya lebih kecil.",
      "stale": "Folder lagu tidak dapat dijangkau – lagunya tetap di indeks sampai folder itu kembali."
    },
    "recog_key": {
      "label": "Kunci API",
      "help": "Kunci milikmu dari layanan. Disimpan di Credential Manager Windows – tidak pernah di config.yaml atau log.",
      "ph": "Tempel kunci API",
      "kept": "Tersimpan – ketik untuk mengganti",
      "save": "Simpan kunci",
      "stored_short": "tersimpan",
      "stored_title": "Tersimpan di Credential Manager Windows",
      "session_title": "Hanya disimpan sampai aplikasi ditutup (Credential Manager tidak tersedia)",
      "forget": "Lupakan",
      "usage": "{hour} dari {max} permintaan jam ini · {month} bulan ini",
      "backoff": "Layanan menolak permintaan – dijeda sampai {time}.",
      "consent_needed": "Tidak ada yang dikirim sampai kamu mengizinkan pengiriman cuplikan di atas.",
      "saved": "Kunci API disimpan.",
      "forgotten": "Kunci API dilupakan."
    }
  },
  "opt": {
    "general": {
      "log_level": {
        "DEBUG": "DEBUG",
        "INFO": "INFO",
        "WARNING": "WARNING",
        "ERROR": "ERROR"
      },
      "language": {
        "auto": "Otomatis (bahasa sistem)"
      }
    },
    "player": {
      "mode": {
        "internal": "Pemutar bawaan aplikasi (disarankan)",
        "external": "Pemutar bawaan Windows"
      },
      "resume": {
        "ask": "Tanya",
        "auto": "Otomatis",
        "off": "Mati"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Asli (Opus/M4A, tanpa konversi)"
      },
      "mp3_quality": {
        "320": "320 kbps CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "Nonaktif",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Nonaktif",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Lembut",
        "more": "Lebih banyak hasil & detail",
        "unlimited": "Tanpa pertimbangan"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Mati",
        "own": "File sendiri",
        "all": "Semua file"
      }
    },
    "dj_export": {
      "csv_delimiter": {
        "comma": "Koma",
        "semicolon": "Titik koma"
      }
    },
    "recognition": {
      "service": {
        "off": "Mati",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Blokir kanal",
      "text": "Video dari “{ch}” tidak akan ditampilkan lagi. Batalkan di Pengaturan › Filter & kata kunci.",
      "ok": "Blokir"
    },
    "ignore_all": {
      "title": "Abaikan temuan",
      "text": {
        "other": "Tandai {n} temuan di kotak masuk sebagai diabaikan? Tidak akan diunduh dan tidak muncul lagi di kotak masuk."
      },
      "ok": "Abaikan"
    },
    "del_source": {
      "title": "Hapus sumber",
      "text": "Buang “{name}” dari daftar pantau? Mix yang sudah diunduh tetap disimpan."
    },
    "del_mix": {
      "title": "Hapus mix",
      "text": "“{title}” dibuang dari pustaka dan file dihapus dari disk:",
      "ok": "Hapus file",
      "warn": "<b>Tindakan ini tidak dapat dibatalkan.</b> File audio dan file .cue terkait dihapus. Mix ditandai “diabaikan” dan <b>tidak akan diunduh lagi</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Hanya buang entri",
      "text": "File untuk “{title}” berada di luar folder tujuan saat ini sehingga tidak akan dihapus:",
      "ok": "Hanya buang entri",
      "warn": "File dibiarkan di tempatnya. Entri hilang dari pustaka, mix ditandai “diabaikan” dan <b>tidak akan diunduh lagi</b>."
    },
    "remove_mix": {
      "title": "Buang entri",
      "text": "File untuk “{title}” tidak ditemukan di lokasi tersimpan:",
      "ok": "Buang entri",
      "warn": "Entri hilang dari pustaka. Mix ditandai “diabaikan” dan <b>tidak akan diunduh lagi</b>. Jika file ada di tempat lain, file itu tidak tersentuh."
    },
    "backoff": {
      "title": "Cabut backoff",
      "ok": "Tetap cabut",
      "text": "Waktu blokir melindungi Anda: {p} memberi sinyal bahwa terlalu banyak permintaan masuk.",
      "warn": "<b>Cabut hanya jika Anda yakin blokir sudah berakhir.</b> Jika aplikasi mengaksesnya lagi terlalu cepat, {p} dapat membatasi IP Anda lebih lama atau permanen."
    },
    "reset_all": {
      "title": "Setel ulang semuanya",
      "text": "Semua pengaturan di semua tab langsung dikembalikan ke bawaan dan disimpan.",
      "ok": "Setel ulang"
    },
    "series_delete": {
      "title": "Hapus seri?",
      "text": "“{name}” dan edisinya akan dihapus.",
      "warn": {
        "other": "{n} mix kehilangan penetapannya."
      }
    },
    "series_hide": {
      "title": "Sembunyikan seri?",
      "text": "“{name}” tidak lagi dideteksi. Anda bisa mengembalikannya lewat “Tampilkan yang disembunyikan”."
    },
    "series_reset": {
      "title": "Setel ulang seri bawaan?",
      "text": "Semua seri bawaan kembali ke keadaan semula dan yang disembunyikan muncul lagi. Seri Anda sendiri tetap ada.",
      "ok": "Setel ulang"
    },
    "reupload_del": {
      "title": "Hapus unggahan ulang?",
      "ok": "Hapus file",
      "text": "“{title}” kemungkinan mix yang sama dengan “{of}”. Hapus file yang lebih baru ini?",
      "note": "Aslinya tetap ada. Entri diubah menjadi “diabaikan” dan tidak diunduh lagi."
    },
    "pace": {
      "title": "Beralih ke “Tanpa pertimbangan”?",
      "text": "HCLoader kemudian mengirim permintaannya ke YouTube tanpa jeda dan tanpa batas per jam.",
      "ok": "Gunakan dengan risiko sendiri"
    },
    "restore": {
      "title": "Pulihkan cadangan",
      "text": "Ini mengganti pustaka, pengaturan, dan arsip saat ini dengan isi cadangan.",
      "file": "File",
      "created": "Dibuat",
      "version": "HCLoader",
      "library": "Isi",
      "counts": {
        "other": "{n} set · {sources} sumber · {playlists} playlist"
      },
      "migrate": "Cadangan ini lebih lama (versi database {from}) dan akan diperbarui ke versi {to}.",
      "stripped": "Kata sandi tidak disimpan di cadangan – yang sekarang tetap dipakai.",
      "warn": "Keadaan saat ini disimpan dulu sebagai cadangan. Setelah itu aplikasi dimuat ulang.",
      "ok": "Pulihkan"
    }
  },
  "toast": {
    "enqueued": {
      "other": "{n} mix ditambahkan ke antrean"
    },
    "enqueued_none": "Tidak ada yang ditambahkan – sudah diantrekan atau diunduh",
    "enqueued_skipped": "{n} dilewati",
    "queue_cancelled": "Dibatalkan: {title}",
    "queue_removed": "Dibuang: {title}",
    "queue_retry": "Diantrekan lagi: {title}",
    "queue_paused": "Antrean dijeda",
    "queue_resumed": "Antrean dilanjutkan",
    "new_run": "Sesi baru dimulai",
    "ignored": "Diabaikan: {title}",
    "unignored": "Terlihat lagi: {title}",
    "ignored_n": {
      "other": "{n} temuan diabaikan"
    },
    "opening": "Membuka {p} di browser …",
    "watch_added": "Ditambahkan ke daftar pantau: {ch}",
    "blocked": "Kanal diblokir: {ch}",
    "genre_set": "Genre diatur: {genre}",
    "done": "Terunduh: {title}",
    "failed": "Gagal: {title} – {error}",
    "wl_started": {
      "other": "Memeriksa daftar pantau ({n} sumber, dibatasi) …"
    },
    "wl_started_one": "Memeriksa “{name}” …",
    "wl_none": "Tidak ada sumber aktif – tidak ada yang diperiksa",
    "wl_done": {
      "other": "Daftar pantau diperiksa: {n} sumber, tidak ada yang baru"
    },
    "wl_done_found": {
      "other": "Daftar pantau diperiksa: {n} temuan baru"
    },
    "wl_errors": {
      "other": "{n} sumber dengan galat"
    },
    "source_added": "Sumber ditambahkan: {name}",
    "source_saved": "Sumber disimpan: {name}",
    "source_deleted": "Sumber dihapus: {name}",
    "retagged": "Ditandai ulang: {title}",
    "retagged_moved": "Ditandai ulang dan dipindahkan: {title} → {path}",
    "deleted": "Dihapus: {title}",
    "removed": "Entri dibuang: {title}",
    "folder_opening": "Membuka folder …",
    "copied": {
      "other": "{n} baris disalin"
    },
    "copy_failed": "Tidak dapat menyalin",
    "copy_none": "Tidak ada baris yang terlihat",
    "settings_saved": "Pengaturan disimpan",
    "settings_errors": {
      "other": "{n} isian tidak valid"
    },
    "backoff_cleared": "Backoff ({p}) dicabut manual",
    "genre_moved": "Genre: {genre} – dipindahkan ke {path}",
    "genre_retagged": "Genre: {genre} – tag diperbarui",
    "genre_entry_only": "Genre: {genre} – hanya entri yang diubah, file tidak terjangkau",
    "genre_failed": "Genre tidak dapat diatur: {error}",
    "task_created": "Tugas dibuat di Penjadwal Tugas Windows",
    "task_removed": "Tugas dihapus",
    "updated": "Diperbarui ke yt-dlp {v}",
    "up_to_date": "Sudah terbaru (yt-dlp {v})",
    "update_failed": "Pembaruan gagal",
    "restart_required": "Diperbarui – mulai ulang HCLoader agar pencarian dan unduhan berfungsi lagi",
    "backup_done": "Cadangan dibuat: {path}",
    "reset_all": "Semua pengaturan disetel ulang",
    "festival_entry_only": "“{name}” hanya disimpan di entri – berkas tidak dapat dijangkau",
    "series_saved": "Seri “{name}” disimpan",
    "series_deleted": "Seri “{name}” dihapus",
    "series_hidden": "Seri “{name}” disembunyikan",
    "series_reset": "Seri bawaan dipulihkan",
    "assign_done": "Festival ditetapkan: {assigned} baru, {suggested} saran",
    "assign_cancelled": "Penetapan dibatalkan: {assigned} baru, {suggested} saran",
    "analysis_done": "Kenyaringan dianalisis: {n} file ({failed} gagal)",
    "analysis_cancelled": "Analisis dibatalkan setelah {n} file",
    "fp_done": "Pustaka dicocokkan: {n} file, {found} kemungkinan unggahan ulang",
    "fp_cancelled": "Pencocokan dibatalkan setelah {n} file",
    "backup_file_done": "Cadangan disimpan: {path}",
    "restored": "Cadangan dipulihkan",
    "restored_reload": "Cadangan dipulihkan – memuat ulang …",
    "diag_done": "Paket diagnostik disimpan: {path}",
    "tempo_done": "BPM dan kunci diukur: {n} file ({failed} gagal)",
    "tempo_cancelled": "Pengukuran BPM dibatalkan setelah {n} file"
  },
  "upd": {
    "available": "Versi {v} tersedia",
    "available_sub": "Terpasang: {cur}",
    "download": "Unduh",
    "notes": "Perubahan",
    "later": "Nanti",
    "close": "Tutup",
    "cancel": "Batal",
    "retry": "Coba lagi",
    "downloading": "Mengunduh pembaruan {v}",
    "phase_download": "Unduh",
    "phase_verify": "Verifikasi",
    "phase_prepare": "Persiapan",
    "ready": "Pembaruan {v} siap",
    "ready_sub": "Untuk memasangnya, HCLoader ditutup sebentar lalu dimulai ulang.",
    "restart_now": "Mulai ulang sekarang",
    "on_exit": "Saat keluar",
    "applying": "Memasang pembaruan …",
    "applying_sub": "HCLoader akan segera ditutup dan dimulai ulang.",
    "error": "Pembaruan aplikasi gagal",
    "blocked": "Pembaruan otomatis tidak dapat dilakukan",
    "notes_title": "Perubahan di versi {v}",
    "notes_empty": "Tidak ada catatan rilis.",
    "notes_link": "Rilis di GitHub",
    "notes_all": "Tampilkan semua perubahan",
    "notes_less": "Tampilkan sorotan saja",
    "confirm_title": "Mulai ulang sekarang?",
    "confirm_ok": "Mulai ulang",
    "confirm_text": "HCLoader ditutup, pembaruan dipasang, dan aplikasi dimulai ulang. Unduhan yang sedang berjalan dibatalkan dan tetap di antrean. Musik, pengaturan, dan basis data tidak berubah.",
    "on_exit_toast": "Pembaruan akan dipasang saat HCLoader keluar.",
    "later_toast": "Pembaruan tetap siap dan akan ditawarkan lagi saat mulai berikutnya.",
    "section_label": "Versi HCLoader",
    "section_help": "Versi baru berasal dari GitHub. Data, pengaturan, dan musik tidak tersentuh oleh pembaruan; cadangan dibuat otomatis sebelum migrasi basis data.",
    "current": "Terpasang",
    "latest": "Terbaru",
    "checked": "Pemeriksaan terakhir",
    "check_now": "Periksa sekarang",
    "checking": "Memeriksa …",
    "st_idle": "Sudah terbaru",
    "st_available": "Versi baru tersedia",
    "st_checking": "Memeriksa …",
    "st_downloading": "Mengunduh …",
    "st_ready": "Siap dipasang",
    "st_applying": "Memasang …",
    "st_error": "Galat",
    "st_unknown": "Belum diperiksa",
    "up_to_date": "HCLoader sudah terbaru (v{v})",
    "portable": "Versi portabel",
    "installed": "Terpasang (setup)",
    "git": "Checkout Git",
    "from_repo": "dari {repo} (bukan sumber resmi)",
    "unverified": "tanpa checksum (hanya integritas ZIP yang diverifikasi)",
    "rn_label": "Catatan rilis",
    "rn_help": "Apa yang berubah di setiap versi, dari catatan yang disertakan (berfungsi offline).",
    "rn_older": "Lebih lama",
    "rn_newer": "Lebih baru",
    "rn_pos": "{i} dari {n}",
    "rn_installed": "terpasang",
    "rn_empty": "Catatan rilis tidak ditemukan.",
    "rn_version": "Versi",
    "notes_more": "lainnya"
  },
  "err": {
    "generic": "Galat tidak diketahui",
    "bridge": "Galat di “{name}”: {msg}",
    "boot": "Gagal memulai: {msg}",
    "no_backend": "Tidak ada koneksi ke backend"
  },
  "fatal": {
    "title": "Koneksi ke backend gagal",
    "text": "Antarmuka tidak menerima respons dari bagian Python HCLoader. Tidak ada yang tidak nyata yang ditampilkan atau disimpan.",
    "waiting": "Masih menunggu backend …",
    "reload": "Muat ulang",
    "diag": "Paket diagnostik",
    "diag_hint": "Tidak mungkin tanpa backend. Jalankan HCLoader dengan --diagnostics, atau lampirkan file dari folder “logs” di %APPDATA%\\HCLoader."
  },
  "fest": {
    "all": "Semua seri",
    "other": "Lainnya / belum ditetapkan",
    "other_hint": "Tanpa festival",
    "sets": {
      "other": "{n} set"
    },
    "editions": {
      "other": "{n} edisi"
    },
    "suggestions": {
      "other": "{n} saran"
    },
    "all_years": "Semua",
    "no_stage": "Tanpa panggung",
    "kind": {
      "festival": "Festival",
      "radio": "Acara radio",
      "podcast": "Podcast"
    },
    "set_type": {
      "live_set": "Live set",
      "closing_ceremony": "Upacara penutupan",
      "opening": "Pembukaan",
      "endshow": "Endshow",
      "full_show": "Acara penuh",
      "warm_up": "Warm-up",
      "anthem": "Anthem",
      "episode": "Episode"
    },
    "change": "ubah festival",
    "change_manual": "diatur manual, klik untuk mengubah",
    "add": "Atur festival atau seri",
    "suggested": "Saran kurang pasti: {name}",
    "accept": "Terima saran",
    "p_title": "Festival / seri",
    "p_search": "Cari seri …",
    "p_none": "Tanpa festival",
    "p_no_match": "Seri tidak ditemukan",
    "p_year": "Tahun",
    "p_variant": "Varian",
    "p_stage": "Panggung",
    "p_type": "Jenis set",
    "p_apply": "Terapkan",
    "p_auto": "Kembali ke otomatis"
  },
  "backfill": {
    "action": "Baca semua (sekali)",
    "action_title": "Baca seluruh daftar sumber ini sekali, halaman demi halaman – temuan baru masuk ke kotak masuk",
    "again_title": "Baca semua lagi – hanya entri yang belum dikenal yang ditambahkan",
    "search_title": "Bukan untuk pencarian tersimpan – pencarian memberi paling banyak 100 hasil",
    "why_open": "Pembacaan sudah dimulai – jeda atau batalkan di bawah nama",
    "st_pending": "Menunggu",
    "st_running": "Membaca …",
    "st_paused": "Dijeda",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / maks. {cap}",
    "added": "+{n} di kotak masuk",
    "done_short": "Semua dibaca {date}",
    "done_title": "Dibaca lengkap: {date} · {n} entri",
    "note_title": "Gangguan terakhir",
    "pause": "Jeda",
    "resume": "Lanjutkan",
    "cancel": "Batal",
    "keep": "Lanjut membaca",
    "dlg_title": "Baca semua dari “{name}”?",
    "dlg_text": "Membaca seluruh daftar sumber ini sekali, halaman demi halaman – datar dan murah, lewat pembatas; tidak ada yang diunduh. Temuan yang lolos filter Anda masuk ke <b>kotak masuk</b>, juga untuk sumber dengan unduhan otomatis. Video yang sudah dikenal tidak pernah ditambahkan dua kali.",
    "dlg_requests": "permintaan",
    "dlg_time": "durasi",
    "dlg_entries": "entri",
    "dlg_known": "Diketahui dari pemeriksaan terakhir: <b>{n}</b> entri.",
    "dlg_unknown": "Ukuran tidak diketahui – perkiraan hati-hati untuk maksimum {cap} entri.",
    "dlg_capped": "Hanya {cap} entri pertama yang dibaca (Pengaturan › Jadwal).",
    "dlg_resume": "Melanjutkan setelah {n} entri yang sudah dibaca; halamannya diminta ulang terlebih dahulu.",
    "dlg_headless": "Terlalu besar untuk proses terjadwal ({n} permintaan per jam): jika aplikasi ditutup sebelum selesai, hanya dilanjutkan di aplikasi.",
    "dlg_pace": "Paling banyak {n} permintaan per jam, tersebar merata. Backoff (HTTP 429 / pemeriksaan bot), menutup aplikasi, atau galat hanya menyela – nanti berlanjut otomatis. Anda bisa menjeda atau membatalkan kapan saja.",
    "dlg_ok": "Mulai membaca",
    "dlg_ok_resume": "Lanjut membaca",
    "dlg_cancel_title": "Batalkan pembacaan?",
    "dlg_cancel_text": "Pembacaan “{name}” berhenti dan kemajuannya dibuang. Temuan di kotak masuk tetap ada.",
    "toast_started": "“{name}” dibaca lengkap – berjalan di latar belakang",
    "toast_done": "“{name}” dibaca lengkap – +{n} di kotak masuk",
    "toast_paused": "“{name}” dijeda – lanjutkan dengan “Lanjutkan”",
    "toast_cancelled": "Pembacaan “{name}” dibatalkan"
  },
  "collector": {
    "nav": "Kolektor",
    "open_title": "Kolektor festival: kumpulkan semua set satu edisi festival dengan daftar periksa",
    "title": "Kolektor festival",
    "sub": "Semua set dari satu edisi festival – menurut jadwalnya, dengan daftar periksa",
    "back_library": "Kembali ke pustaka",
    "back_list": "Semua daftar periksa",
    "collect": "Kumpulkan edisi ini",
    "collect_title": "Daftar periksa semua set {name}: cari set yang belum ada lalu unduh",
    "open_checklist": "Daftar periksa {n} / {total}",
    "sets": "Set",
    "lists": "Daftar periksa",
    "card_empty": "Belum ada set",
    "new_title": "Daftar periksa baru",
    "new_text": "Pilih festival dan tahun. Set berasal dari playlist penyelenggara, jadwal yang ditempel, atau berkas bawaan.",
    "new_ok": "Buka daftar periksa",
    "f_series": "Festival / seri",
    "f_series_ph": "Pilih …",
    "f_series_other": "Acara radio & podcast",
    "err_series": "Pilih festival atau seri.",
    "err_year": "Masukkan tahun edisinya.",
    "empty_title": "Belum ada daftar periksa",
    "empty_text": "Daftar periksa memuat setiap set dari satu edisi festival dan menunjukkan apa yang sudah kamu miliki.",
    "step1": "Pilih festival dan tahun di atas.",
    "step2": "Impor playlist penyelenggara atau tempel jadwalnya.",
    "step3": "Hapus centang yang tidak kamu inginkan, cari set yang belum ada, lalu unduh.",
    "delete": "Hapus daftar periksa",
    "dlg_delete_title": "Hapus daftar periksa?",
    "dlg_delete_text": "Daftar periksa “{name}” dihapus beserta semua barisnya. Pencarian yang berjalan akan berhenti.",
    "dlg_delete_keep": "Berkas yang sudah diunduh, entri pustaka, dan hasil tersimpan tetap ada.",
    "toast_deleted": "Daftar periksa “{name}” dihapus",
    "in_library": "{n} di pustaka",
    "show_library": "Tampilkan di pustaka ({n})",
    "more": "Lainnya",
    "st": {
      "found": "Ditemukan",
      "queued": "Antre",
      "downloaded": "Diunduh",
      "missing": "Belum ada",
      "ignored": "Diabaikan"
    },
    "filter_status": "Hanya tampilkan: {name}",
    "sources": "Sumber",
    "src_playlist": "Impor playlist penyelenggara",
    "src_paste": "Tempel jadwal",
    "files": "Jadwal bawaan",
    "src_add": "Tambah baris",
    "all_stages": "Semua panggung",
    "all_days": "Semua hari",
    "no_day": "Tanpa hari",
    "search": "Filter menurut DJ …",
    "col_dj": "DJ / set",
    "col_when": "Hari / waktu",
    "col_status": "Status",
    "col_match": "Video yang cocok",
    "source": {
      "playlist": "Playlist",
      "timetable": "Jadwal",
      "file": "Berkas jadwal",
      "manual": "Ditambahkan manual"
    },
    "edited": "Diubah manual – nilai ini tetap berlaku atas impor berikutnya",
    "check_title": "Kumpulkan set ini",
    "all_title": "Pilih semua / tidak ada (baris yang tampil)",
    "m_none": "Belum dicari",
    "m_searched": "Tidak ditemukan ({date})",
    "confirm": "Konfirmasi",
    "confirm_title": "Hasil belum pasti – konfirmasi bahwa ini set yang benar",
    "reject_title": "Bukan video ini – jangan sarankan lagi untuk baris ini",
    "reject": "Buang hasil",
    "candidates": "Hasil lain: {n}",
    "candidates_head": "Pakai hasil lain",
    "ignore": "Abaikan set ini",
    "unignore": "Berhenti mengabaikan",
    "delete_row": "Hapus baris",
    "f_artist": "DJ / artis",
    "f_day": "Hari",
    "f_start": "Mulai",
    "f_end": "Selesai",
    "add_ok": "Tambah",
    "err_artist": "DJ / artis wajib diisi.",
    "none_title": "Tidak ada baris",
    "none_text": "Tidak ada baris yang cocok dengan filter saat ini.",
    "rows_empty_title": "Daftar periksa ini kosong",
    "rows_empty_text": "Mulailah dengan playlist resmi penyelenggara – satu daftar datar biasanya mencakup sebagian besar set. Atau tempel jadwalnya sebagai teks.",
    "checked_of": "dari {total} dicentang",
    "select_all": "Pilih semua",
    "select_none": "Tidak ada",
    "shown": "{n} dari {total} baris ditampilkan",
    "to_confirm": "Perlu konfirmasi: {n}",
    "to_confirm_title": "Hasil yang belum pasti menunggu konfirmasimu – klik untuk hanya menampilkannya",
    "find": "Cari set yang belum ada ({n})",
    "find_again": "Cari lagi ({n})",
    "find_title": "Mencari set bercentang tanpa hasil, satu per satu dan berjeda – menampilkan perkiraan dulu",
    "find_again_title": "Semua set sudah pernah dicari – cari lagi yang belum punya hasil",
    "find_none": "Tidak ada yang dicari – setiap set bercentang sudah punya hasil",
    "find_running": "Pencarian sedang berjalan",
    "queue": "Unduh yang dicentang ({n})",
    "queue_title": "Tambahkan semua set bercentang yang terkonfirmasi ke antrean unduhan",
    "queue_none": "Tidak ada yang diunduh – tidak ada set bercentang dengan hasil terkonfirmasi yang belum diunduh",
    "job_pending": "Menunggu",
    "job_running": "Mencari …",
    "job_paused": "Dijeda",
    "job_hits": "Ditemukan: {n}",
    "job_cancel": "Hentikan",
    "job_resume": "Lanjutkan",
    "imp_running": "Membaca playlist …",
    "imp_entries": "Entri: {n}",
    "imp_hint": "daftar datar, halaman demi halaman",
    "imp_busy": "Sebuah playlist sedang dibaca",
    "imp_added": "baru: {n}",
    "imp_merged": "digabung: {n}",
    "imp_matched": "ditemukan di pustaka: {n}",
    "imp_unchecked": "tanpa centang (terlalu pendek / aftermovie): {n}",
    "imp_invalid": "tidak valid: {n}",
    "pl_title": "Impor playlist penyelenggara",
    "pl_text": "Playlist liveset resmi penyelenggara adalah sumber termurah: satu daftar datar, tidak ada yang diunduh. Setiap entri menjadi baris terkonfirmasi; DJ, panggung, dan jenis set diambil dari judul.",
    "pl_url": "Tautan playlist",
    "pl_hint": "Playlist YouTube atau set SoundCloud. Entri yang terlalu pendek, aftermovie, dan trailer ditambahkan tanpa centang. Baris dari jadwal mendapat video yang cocok.",
    "pl_ok": "Impor",
    "pl_err_empty": "Tempel tautan sebuah playlist.",
    "toast_pl_started": "Membaca playlist – berjalan di latar belakang",
    "toast_pl_done": "Playlist dibaca –",
    "toast_pl_cancelled": "Impor playlist dihentikan –",
    "tt_title": "Tempel jadwal – {name}",
    "tt_text": "Tempel jadwal sebagai teks atau tabel. Pratinjau menunjukkan cara setiap baris dibaca: sesuaikan interpretasi atau baris tertentu sampai benar. Tidak ada yang disimpan sebelum impor.",
    "tt_input": "Jadwal",
    "tt_preview": "Pratinjau",
    "tt_placeholder": "Saturday – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Set yang dikenali muncul di sini.",
    "tt_nothing": "Belum ada set yang dikenali.",
    "tt_sum": "Set: {n}",
    "tt_days": "Hari: {n}",
    "tt_stages": "Panggung: {n}",
    "tt_skipped": "Baris yang tidak dipahami: {n}",
    "tt_ok": "Impor ({n})",
    "tt_edit_hint": "Pilih cara baris dibaca, perbaiki sel langsung di sini, atau abaikan baris. Mengubah teks yang ditempel akan membacanya ulang.",
    "tt_map": "Interpretasi",
    "tt_map_empty": "Tempel jadwal – opsi pembacaan muncul di sini.",
    "tt_read_as": "Baca sebagai",
    "tt_mode_text": "Teks",
    "tt_mode_table": "Tabel",
    "tt_sep": "Pemisah",
    "tt_sep_tab": "Tab",
    "tt_sep_semicolon": "Titik koma ;",
    "tt_sep_comma": "Koma ,",
    "tt_sep_pipe": "Garis tegak |",
    "tt_header": "Baris pertama adalah header",
    "tt_columns": "Kolom",
    "tt_col": "Kolom {n}",
    "tt_col_role": "Arti kolom {n}",
    "tt_role_artist": "DJ / artis",
    "tt_role_stage": "Panggung",
    "tt_role_day": "Hari",
    "tt_role_time": "Waktu (mulai–selesai)",
    "tt_role_start": "Mulai",
    "tt_role_end": "Selesai",
    "tt_role_set_type": "Jenis set",
    "tt_role_ignore": "Abaikan",
    "tt_stage_from": "Panggung dari",
    "tt_stage_auto": "Otomatis",
    "tt_stage_headings": "Baris judul",
    "tt_stage_prefix": "Awal baris (RED: …)",
    "tt_stage_none": "Tanpa panggung",
    "tt_times": "Waktu berupa",
    "tt_times_auto": "Otomatis",
    "tt_times_start": "Hanya mulai",
    "tt_times_range": "Mulai–selesai (selesai dari set berikutnya)",
    "tt_times_none": "Diabaikan",
    "tt_tz": "Selisih zona waktu (jam)",
    "tt_tz_hint": "Ditambahkan ke setiap waktu, mis. 1 atau -6. 0 membiarkan waktu seperti ditempel.",
    "tt_join": "Gabungkan baris yang terpotong",
    "tt_timed_only": "Hanya baris dengan waktu yang menjadi set",
    "tt_credits": "Hapus kredit MC",
    "tt_reset": "Atur ulang",
    "tt_remembered": "Interpretasi diingat untuk {name}",
    "tt_h_read": "Baca sebagai",
    "tt_h_line": "Baris yang ditempel",
    "tt_line_role": "Cara baris {n} dibaca",
    "tt_kind_auto": "Otomatis: {kind}",
    "tt_kind_reset": "Otomatis",
    "tt_kind_set": "Set",
    "tt_kind_stage": "Judul panggung",
    "tt_kind_day": "Judul hari",
    "tt_kind_ignore": "Abaikan",
    "tt_kind_skip": "Tidak dipahami",
    "tt_kind_info": "Bagian dari set",
    "tt_kind_header": "Baris header",
    "tt_kind_joined": "Digabung dengan baris di atas",
    "tt_label": "Teks judul",
    "tt_show_all": "Tampilkan semua {n} baris",
    "tt_show_less": "Tampilkan {n} baris pertama",
    "tt_dup": "duplikat – diimpor sekali",
    "toast_tt": "Jadwal diimpor –",
    "files_text": "Jadwal yang dikelola di repositori HCLoader dan dikirim bersama pembaruan. Mengimpor satu jadwal membuat daftar periksa edisinya.",
    "files_empty_title": "Belum ada jadwal bawaan",
    "files_empty": "Hanya jadwal yang terbukti benar yang disertakan – versi ini belum membawa satu pun. Tempel saja jadwalnya sebagai teks.",
    "files_how_title": "Sumbangkan jadwal",
    "files_how": "Satu berkas JSON per edisi berisi set (artis, panggung, hari, mulai, selesai) dan tautan ke jadwal resmi sebagai sumber. Kirim sebagai issue atau pull request di GitHub; README di samping berkas menjelaskan formatnya.",
    "files_meta": "Set: {n} · diperbarui {date}",
    "files_source": "sumber resmi",
    "files_import": "Impor",
    "files_broken": "Berkas tidak valid: {error}",
    "files_unknown": "Seri tidak dikenal atau disembunyikan di sini",
    "est_title": "Cari set yang belum ada – {name}",
    "est_text": "Mencari setiap set bercentang tanpa hasil, satu per satu: <b>DJ + festival + tahun</b> sebagai pencarian datar melalui pembatas. Tidak ada yang diunduh.",
    "est_requests": "pencarian",
    "est_left": "tersisa jam ini",
    "est_again": "Semua set sudah pernah dicari – kini yang belum punya hasil dicari lagi.",
    "est_offline": "Baru saja dicocokkan gratis dengan pustakamu: {n}.",
    "est_resume": "Melanjutkan pencarian yang terputus.",
    "est_wait": "Batas pencarian jam ini sudah habis – pencarian pertama dimulai {t}.",
    "est_backoff": "Backoff aktif sampai {t} – pencarian tidak bisa dimulai sebelum itu.",
    "est_pace": "Paling banyak {n} pencarian per jam, tersebar merata (kira-kira satu tiap {min} mnt). Hasil yang belum pasti menunggu konfirmasimu. Backoff, menutup aplikasi, atau galat hanya menyela pencarian – pencarian berlanjut otomatis.",
    "est_ok": "Mulai pencarian",
    "est_ok_resume": "Lanjutkan pencarian",
    "toast_find_started": "Mencari set “{name}” yang belum ada – berjalan di latar belakang",
    "toast_find_done": "Pencarian selesai – ditemukan {n} dari {total}",
    "toast_find_cancelled": "Pencarian dihentikan – “Cari set yang belum ada” melanjutkannya",
    "toast_offline": "Dicocokkan dengan pustakamu: {n} – tidak perlu mencari",
    "toast_confirmed": "“{name}” dikonfirmasi",
    "toast_rejected": "Hasil untuk “{name}” dibuang",
    "toast_ignored": "“{name}” diabaikan",
    "toast_unignored": "“{name}” dikumpulkan lagi",
    "toast_row_added": "“{name}” ditambahkan",
    "toast_row_added_hit": "“{name}” ditambahkan – ditemukan di pustaka",
    "toast_row_saved": "“{name}” disimpan",
    "toast_row_retag": "“{name}” disimpan – tag berkas sedang diperbarui",
    "toast_row_deleted": "Baris “{name}” dihapus",
    "q_none": "Tidak ada yang ditambahkan ke antrean",
    "q_unconfirmed": "belum dikonfirmasi: {n}",
    "q_missing": "tanpa hasil: {n}",
    "q_other": "tidak bisa diunduh: {n}",
    "q_retag": "tag diperbarui: {n}",
    "export": "Playlist",
    "export_title": "Ekspor set yang diunduh dari daftar periksa ini sebagai playlist M3U8"
  },
  "tracks": {
    "nav": "Lagu",
    "open_title": "Set mana yang memutar sebuah lagu? Cari di tracklist pustaka",
    "title": "Lagu",
    "sub": "Set mana yang memutar lagu ini?",
    "back": "Kembali ke pustaka",
    "search": "Artis atau judul, mis. Dragonborn",
    "n_tracks": {
      "other": "{n} lagu"
    },
    "n_sets": {
      "other": "{n} set"
    },
    "status": "{tracks} di {sets}",
    "status_last": "Dibaca:",
    "scan": "Baca tracklist",
    "scan_title": "Baca tracklist semua set (offline: chapter, deskripsi, file CUE)",
    "rescan": "Baca ulang semua",
    "rescan_title": "Baca ulang daftar lagu semua set",
    "scan_new": "Baca yang baru",
    "scan_new_title": "Hanya baca set yang baru atau berubah sejak proses terakhir",
    "running": "Membaca tracklist … {done} / {total}",
    "engine_like": "Pencarian sederhana: SQLite ini tidak punya indeks teks lengkap",
    "top_title": "Lagu paling sering diputar",
    "top_sub": "di paling banyak set",
    "top_sets": {
      "other": "{n} set"
    },
    "top_find": "Tampilkan set dengan lagu ini",
    "top_empty": "Belum ada lagu yang muncul di lebih dari satu set.",
    "results": {
      "other": "{n} set dengan “{q}”"
    },
    "truncated": "{n} pertama – persempit pencarian",
    "more_hits": {
      "other": "+ {n} hasil lagi"
    },
    "no_results_title": "Tidak ada set yang memutar “{q}”",
    "no_results_text": "Coba sebagian nama artis atau judul. Hanya set dengan tracklist (chapter, deskripsi, file CUE) yang ditemukan.",
    "empty_title": "Belum ada tracklist",
    "empty_text": "HCLoader membaca tracklist dari chapter, deskripsi, dan file CUE set Anda – offline, tanpa bertanya ke YouTube.",
    "empty_none_title": "Tidak ada set Anda yang punya tracklist",
    "empty_none_text": "Tracklist berasal dari chapter, deskripsi bertanda waktu, dan file CUE. Set tanpa itu tidak bisa dicari.",
    "library_empty": "Unduh beberapa set dulu – tracklist-nya akan muncul di sini.",
    "jump": "Putar dari {time}",
    "jump_external": "Dibuka di pemutar bawaan – lompat ke {time} di sana",
    "no_time": "Tidak ada tanda waktu di tracklist",
    "tracklist": "Tracklist",
    "tracklist_title": "Tampilkan seluruh tracklist set ini",
    "panel_source": "Sumber: {source}",
    "source_chapters": "chapter",
    "source_description": "deskripsi",
    "source_id3": "chapter ID3",
    "source_cue": "file CUE",
    "source_none": "tidak ada",
    "panel_empty": "Set ini tidak punya tracklist",
    "panel_empty_hint": "Tidak ditemukan chapter, deskripsi dengan tracklist, maupun file CUE.",
    "close": "Tutup",
    "id_track": "Lagu belum rilis atau tak dikenal (ID)",
    "play_set": "Putar set dari awal",
    "toast_done": "Tracklist dibaca: {sets}, {tracks}",
    "toast_cancelled": "Membaca tracklist dibatalkan",
    "source_recognised": "dikenali"
  },
  "pl": {
    "title": "Ekspor playlist",
    "export": "Ekspor",
    "overwrite": "Timpa",
    "exists": "Sudah ada playlist dengan nama ini di folder tersebut. “Timpa” akan menggantinya.",
    "nothing": "Tidak ada yang bisa diekspor – tidak ada set yang diunduh di sini.",
    "missing": "{n} file hilang – akan dilewati",
    "name": "Nama file",
    "folder": "Folder",
    "browse": "Telusuri …",
    "paths": "Jalur dalam playlist",
    "relative": "Relatif",
    "absolute": "Absolut",
    "relative_help": "Relatif terhadap playlist – tetap berfungsi jika seluruh folder musik dipindahkan. File di drive lain ditulis dengan jalur lengkap.",
    "absolute_help": "Jalur lengkap – playlist bisa disimpan di mana saja, tetapi rusak jika musik dipindahkan.",
    "sync": "Selalu perbarui setelah unduhan",
    "sync_help": "Ditulis ulang otomatis setelah setiap unduhan.",
    "sync_off": "Dicatat – berlaku setelah “Perbarui playlist tersimpan setelah unduhan” aktif (Pengaturan › Penyimpanan).",
    "done": "Playlist disimpan ({sets}): {path}",
    "skipped": "{n} yang hilang dilewati",
    "fallback": "{n} di drive lain dengan jalur lengkap",
    "synced": "Playlist diperbarui: {n}",
    "sync_failed": "Playlist tidak diperbarui: {n} (lihat log)"
  },
  "djs": {
    "nav": "DJ",
    "open_title": "Halaman DJ: semua artis di pustaka Anda, dengan alias dan set b2b",
    "title": "DJ",
    "sub": "Artis di pustaka Anda",
    "back_library": "Kembali ke pustaka",
    "back": "Semua DJ",
    "add": "Tambah DJ / grup",
    "search": "Cari DJ atau alias",
    "sort": "Urutkan",
    "sort_sets": "Set",
    "sort_recent": "Terbaru",
    "sort_name": "Nama",
    "hidden_chip": "Tersembunyi: {n}",
    "n_festivals": "Festival: {n}",
    "n_b2b": "b2b: {n}",
    "aka": "alias {names}",
    "unhide": "Tampilkan lagi di daftar",
    "none_title": "DJ tidak ditemukan",
    "none_text": "Coba nama atau alias lain.",
    "empty_title": "Belum ada DJ",
    "empty_text": "DJ dikenali secara offline dari judul set yang diunduh, daftar periksa festival, dan kanal artis.",
    "b2b_title": "Dimainkan bersama (b2b) – set dihitung untuk setiap artis",
    "b2b_with": "b2b dengan {names}",
    "aliases": "Alias",
    "no_aliases": "Tanpa alias",
    "split_title": "Pisahkan “{alias}” – hitung sebagai DJ sendiri",
    "play_all": "Putar semua",
    "export": "Ekspor M3U",
    "export_title": "Ekspor playlist: {name}",
    "watch": "Tambahkan ke daftar pantau",
    "discover": "Cari di Temukan",
    "stat_sets": "Set",
    "stat_hours": "Jam",
    "stat_festivals": "Festival",
    "stat_years": "Tahun",
    "stat_b2b": "b2b",
    "other_sets": "Set lain · {year}",
    "tracks": "Paling sering diputar di set-nya",
    "track_sets": "{n}×",
    "tracks_none": "Belum ada daftar lagu untuk set ini – Pustaka › Lagu membacanya secara offline.",
    "play_all_external": "“Putar semua” memerlukan pemutar bawaan (Pengaturan › Pemutaran).",
    "watch_exists": "Sudah ada di daftar pantau: {name}",
    "watch_title": "Pantau {name}",
    "watch_ok": "Tambahkan ke daftar pantau",
    "watch_channel": "Set baru dari kanal milik {name} akan masuk ke kotak masuk Anda:",
    "watch_search": "Kanal sendiri tidak diketahui – daftar pantau akan rutin mencari di YouTube:",
    "watch_note": "Tidak ada yang diunduh otomatis. Anda bisa mengubah atau menghapus sumber di daftar pantau kapan saja.",
    "watch_added": "Ditambahkan ke daftar pantau: {name}",
    "split_q_title": "Pisahkan alias",
    "split_q": "Hitung set dengan “{alias}” sebagai DJ terpisah, bukan {name}?",
    "split_ok": "Pisahkan",
    "split_done": "“{alias}” kembali menjadi DJ sendiri",
    "edit": "Edit nama dan alias",
    "edit_title": "Edit {name}",
    "add_title": "Tambah DJ atau grup",
    "f_name": "Nama",
    "f_aliases": "Alias",
    "f_aliases_help": "Ejaan lain dan nama pendek (mis. “HH”). Set dengan alias dihitung untuk DJ ini.",
    "f_act_help": "Opsional. Duo dengan “&” di namanya (mis. “D-Block & S-te-Fan”) lalu dihitung sebagai satu grup, bukan b2b.",
    "f_alias_add": "+ alias",
    "f_channel": "Kanal sendiri (opsional)",
    "f_channel_help": "URL kanal YouTube atau SoundCloud – dipakai oleh “Tambahkan ke daftar pantau”.",
    "saved": "Disimpan",
    "merge": "Gabungkan dengan DJ lain …",
    "merge_title": "Gabungkan {name}",
    "merge_text": "Semua set dan ejaan {name} akan dihitung untuk DJ yang dipilih. Nanti bisa dipisahkan lagi.",
    "merge_into": "Gabungkan ke",
    "merge_ok": "Gabungkan",
    "merge_none": "Tidak ada DJ lain untuk digabungkan.",
    "merged": "{name} digabungkan",
    "hide": "Bukan DJ – sembunyikan",
    "hidden_done": "Disembunyikan dari daftar DJ",
    "unhidden_done": "Kembali di daftar DJ",
    "sub_n": {
      "other": "{n} DJ"
    }
  },
  "stats": {
    "title": "Statistik",
    "sub": "Perpustakaan Anda dalam angka – offline, dari basis data",
    "range": "Periode",
    "p_all": "Semua",
    "p_12m": "12 bulan",
    "p_30d": "30 hari",
    "p_year": "Tahun ini",
    "p_custom": "Kustom",
    "from": "Dari",
    "to": "Sampai",
    "n_sets": {
      "other": "{n} set"
    },
    "sets_word": {
      "other": "set"
    },
    "k_sets": "Set",
    "k_hours": "Durasi total",
    "k_size": "Di disk",
    "k_avg": "Rata-rata set",
    "of_library": "dari {n} di perpustakaan",
    "since": "sejak {d}",
    "days_nonstop": "{n} hari nonstop",
    "last_dl": "unduhan terakhir {d}",
    "avg_size": "{s} per set",
    "sizes_missing": {
      "other": "{n} file belum diukur"
    },
    "measuring": "Mengukur ukuran file … {done} / {total}",
    "h_months": "Unduhan per bulan",
    "h_years_dl": "Unduhan per tahun",
    "best_month": "Terbaik: {m} ({n})",
    "h_genres": "Menurut genre",
    "h_sources": "Sumber",
    "h_festivals": "Festival teratas",
    "editions": {
      "other": "{n} edisi"
    },
    "festivals_other": "+ {n} set dari {f} festival lain",
    "no_festivals": "Tidak ada set festival pada periode ini – Pengaturan › Festival & seri yang menetapkannya.",
    "h_djs": "DJ teratas",
    "open_dj": "Buka halaman DJ {name}",
    "no_djs": "Tidak ada DJ yang dikenali pada periode ini.",
    "h_years": "Menurut tahun set",
    "year_unknown": "{n} tanpa tahun yang diketahui",
    "h_tracks": "Lagu paling sering diputar",
    "no_tracks": "Belum ada lagu yang muncul di dua set – tracklist berasal dari bab dan deskripsi (Perpustakaan › Lagu).",
    "h_watchlist": "Aktivitas watchlist",
    "w_checks": "Pemeriksaan",
    "w_scheduled": "di antaranya terjadwal",
    "w_found": "Ditemukan",
    "w_inbox": "Di kotak masuk",
    "w_library": "Di perpustakaan",
    "w_source": "Sumber",
    "w_found_n": "{n} ditemukan",
    "w_checks_n": "{n} pemeriksaan",
    "w_last": "pemeriksaan terakhir {t}",
    "w_none_range": "Tidak ada sumber yang menemukan apa pun pada periode ini.",
    "w_no_sources": "Belum ada sumber di watchlist.",
    "none": "Tidak ada apa pun pada periode ini.",
    "range_empty": "Tidak ada yang diunduh pada periode ini – pilih yang lebih panjang.",
    "error": "Statistik tidak tersedia",
    "empty_title": "Belum ada set",
    "empty_text": "Begitu set pertama ada di perpustakaan, Anda akan melihat di sini apa yang Anda koleksi – genre, festival, DJ, jam.",
    "empty_go": "Temukan set"
  },
  "reupload": {
    "tag": "Unggahan ulang?",
    "tag_title": "Kemungkinan unggahan ulang dari “{title}” ({p}, {score} % cocok) – klik untuk memutuskan",
    "linked": "Mix sama",
    "linked_title": "Ditautkan sebagai mix yang sama dengan “{title}” ({p})",
    "chip": "Unggahan ulang ({n})",
    "chip_title": "Tampilkan hanya set yang ditandai sebagai kemungkinan unggahan ulang",
    "menu_head": "Kemungkinan unggahan ulang dari “{title}” · {score} %",
    "menu_head_linked": "Mix yang sama dengan “{title}”",
    "keep": "Simpan keduanya",
    "link": "Tautkan sebagai mix yang sama",
    "undo": "Batalkan keputusan",
    "show_original": "Tampilkan aslinya",
    "delete_new": "Hapus file yang lebih baru ini",
    "toast_keep": "Keduanya disimpan – tanda dihapus",
    "toast_link": "Ditautkan sebagai mix yang sama",
    "toast_open": "Keputusan dibatalkan",
    "toast_found": "Kemungkinan unggahan ulang: “{title}” cocok dengan “{of}” – lihat pustaka",
    "dl_notice": "Unduhan terbaru yang kemungkinan unggahan ulang dari set yang sudah Anda miliki ({n}):",
    "review": "Tinjau di pustaka",
    "adopt": "Asli hilang – simpan salinan ini",
    "toast_adopt": "Salinan ini sekarang menggantikan file asli yang hilang",
    "original_missing_head": "File asli hilang – salinan ini yang terakhir dan tidak dapat dihapus di sini",
    "original_unknown_head": "Folder tujuan tidak dapat dijangkau – file asli tidak dapat diperiksa"
  },
  "catchup": {
    "cancel": "Hentikan pembaruan di latar belakang",
    "tip": "Item lama di pustaka diproses offline di latar belakang. Jika dihentikan, lanjut saat mulai berikutnya.",
    "step": {
      "festivals": "Menetapkan festival",
      "tracklists": "Membaca tracklist",
      "analysis": "Menganalisis kenyaringan",
      "fingerprints": "Sidik jari",
      "tempo": "Mengukur BPM dan kunci"
    }
  },
  "care": {
    "nav": "Impor & periksa",
    "open_title": "Impor koleksi yang ada, periksa dan perbaiki pustaka",
    "title": "Impor & periksa",
    "sub": "Offline – file kamu tetap di tempatnya",
    "back": "Kembali ke pustaka",
    "tab_import": "Impor",
    "tab_check": "Periksa pustaka",
    "import_h": "Impor koleksi yang ada",
    "import_lead": "HCLoader membaca folder berisi mix yang sudah kamu punya, mencocokkannya dengan pustaka, dan mengingatnya agar tidak pernah diunduh lagi.",
    "folder": "Folder",
    "folder_ph": "mis. D:\\Musik\\Mix lama",
    "opt_fp": "Bandingkan file tanpa id lewat audionya",
    "opt_fp_help": "Menemukan set yang sama dengan nama lain. Lebih lambat: beberapa detik per file.",
    "opt_fp_off": "Perlu ffmpeg – tidak tersedia, file hanya dicocokkan lewat tag dan nama.",
    "opt_move": "Pindahkan file ke folder musik",
    "opt_move_help": "Mati: file tetap di tempatnya dan hanya ditautkan. Nyala: dipindahkan dan diganti nama seperti unduhan.",
    "scan": "Baca folder",
    "safe_note": "Tidak ada yang lewat jaringan. File tidak diubah.",
    "resume_text": "Pembacaan {path} dijeda setelah {n} dari {total} file.",
    "resume": "Lanjutkan",
    "discard": "Buang",
    "pause": "Jeda",
    "listing": "Mencari file audio …",
    "scanning": "Membaca {done} dari {total} file …",
    "scan_hint": "Kamu bisa menjeda kapan saja – pembacaan lanjut dari titik berhentinya.",
    "paused": "Pembacaan dijeda – lanjut lain kali",
    "last": "Impor terakhir {when}: {added} ditambahkan, {relinked} ditautkan ulang",
    "preview_h": "Pratinjau",
    "filter": "Tampilkan",
    "search": "Saring file …",
    "select_all": "Pilih semua yang tampil",
    "select_none": "Kosongkan pilihan",
    "truncated": "Menampilkan {n} pertama dari {total} file.",
    "col_include": "Tambah",
    "col_file": "File",
    "col_cat": "Hasil",
    "col_why": "Alasan",
    "col_dur": "Durasi",
    "col_size": "Ukuran",
    "include": "Tambahkan {name}",
    "cat": {
      "all": "Semua",
      "new": "Baru",
      "match": "Cocok dengan pustaka",
      "duplicate": "Duplikat",
      "unknown": "Tidak dikenal"
    },
    "conf": {
      "strong": "pasti",
      "medium": "mungkin"
    },
    "via": {
      "tag": "Ditemukan lewat id di tag",
      "filename": "Ditemukan lewat id di nama file",
      "url": "Ditemukan lewat tautan di komentar",
      "title": "Ditemukan lewat judul, artis, dan durasi",
      "fingerprint": "Ditemukan lewat sidik jari audio",
      "none": "Tidak ada kecocokan",
      "local": "File lokal (tanpa platform)",
      "filename_weak": "Hanya kemungkinan id di nama file (belum dikonfirmasi)"
    },
    "reason": {
      "new": "Belum ada di pustaka – akan ditambahkan",
      "in_queue": "Menunggu di antrean unduhan – akan ditambahkan sebagai gantinya",
      "was_removed": "Kamu pernah menghapus set ini – tambahkan lagi?",
      "downloading": "Sedang diunduh sekarang",
      "same_file": "Sudah ada di pustaka: {title}",
      "in_library": "Sudah ada di pustaka beserta filenya: {title}",
      "file_missing": "File pustaka hilang – tautkan yang ini: {title}",
      "same_id_in_folder": "Set yang sama dengan {path}",
      "same_audio_in_folder": "Audio yang sama dengan {path}",
      "no_id": "Tanpa id, tanpa kecocokan – tidak bisa ditambahkan",
      "unreadable": "Bukan file audio yang bisa dibaca",
      "local": "Tanpa id platform – ditambahkan sebagai file lokal",
      "local_match": "Audio sama dengan file lokal {title} – ditambahkan dan ditautkan dengannya",
      "weak_id": "Nama tampak seperti id YouTube, tetapi tidak ada yang mengonfirmasinya – centang untuk tetap menambahkannya (tanpa baris arsip)"
    },
    "empty_h": "Tidak ada apa-apa",
    "empty_filter": "Tidak ada file yang cocok dengan saringan ini.",
    "empty_text": "Tidak ditemukan file audio di folder ini.",
    "chosen": {
      "other": "{n} file dipilih"
    },
    "commit": {
      "other": "Tambahkan {n} file"
    },
    "commit_title": "Tambahkan ke pustaka",
    "commit_text": {
      "other": "{n} file ditambahkan ke pustaka dan arsip unduhan. File tidak diubah."
    },
    "commit_text_move": {
      "other": "{n} file ditambahkan ke pustaka dan dipindahkan ke folder musik."
    },
    "committing": "Menambahkan {done} dari {total} …",
    "committed": {
      "other": "{n} set kini ada di pustaka ({failed} gagal)"
    },
    "more": "Tampilkan {n} lagi",
    "check_h": "Periksa pustaka",
    "check_lead": "Mencari file yang hilang, file di folder musik yang tidak ada di pustaka, tag rusak, dan celah di arsip unduhan.",
    "opt_tags": "Periksa juga tag (membaca setiap file)",
    "check": "Periksa pustaka",
    "check_again": "Periksa lagi",
    "check_safe": "Offline. Tidak ada file yang pernah dihapus.",
    "checked": "Diperiksa {when}",
    "check_files": "Menelusuri folder musik …",
    "check_progress": "Memeriksa {done} dari {total} entri …",
    "repairing": "Memperbaiki {done} dari {total} …",
    "found": {
      "other": "{n} hal untuk dilihat"
    },
    "all_good": "Semuanya beres.",
    "root_down": "Folder musik {path} tidak dapat dijangkau – file di sana tidak diperiksa.",
    "fix_safe": {
      "other": "Perbaiki semua {n} yang aman"
    },
    "fix_safe_title": "Perbaiki yang aman",
    "fix_safe_text": {
      "other": "{n} perbaikan dijalankan: menautkan file yang ditemukan, menulis ulang tag, dan menambah baris arsip. Tidak ada yang dihapus."
    },
    "repaired": {
      "other": "{n} masalah diperbaiki ({failed} gagal)"
    },
    "import_all": {
      "other": "Impor {n} file …"
    },
    "capped": "Menampilkan {n} dari {total}.",
    "found_at": "Ditemukan di {path}",
    "archive_status": "Ada di arsip, tetapi status entrinya “{status}” – akan dilewati karena dianggap sudah diunduh",
    "archive_no_row": "Ada di arsip, tetapi tidak di database",
    "kind": {
      "missing": "File hilang",
      "orphans": "File di luar pustaka",
      "tags": "Masalah tag",
      "archive_only": "Baris arsip tanpa entri",
      "archive_missing": "Entri tanpa baris arsip"
    },
    "kind_help": {
      "missing": "Entri menunjuk ke file yang sudah tidak ada",
      "orphans": "Audio di folder musik yang tidak dikenal entri mana pun",
      "tags": "Tag tak terbaca atau tanpa judul/id",
      "archive_only": "Ini tidak akan pernah diunduh",
      "archive_missing": "Ini bisa terunduh lagi"
    },
    "problem": {
      "unreadable": "tak terbaca",
      "no_tags": "tanpa tag",
      "no_title": "tanpa judul",
      "no_id": "tag id tidak ada",
      "wrong_id": "id lain di tag"
    },
    "act": {
      "relink": "Tautkan file yang ditemukan",
      "forget": "Hapus entri",
      "retag": "Tulis ulang tag",
      "archive_add": "Tambah baris arsip",
      "archive_remove": "Hapus baris arsip",
      "import": "Impor …"
    },
    "confirm": {
      "forget_title": "Hapus entri?",
      "forget": "Entri keluar dari pustaka (tidak ada file yang dihapus). Entri tetap di arsip, jadi tidak diunduh lagi.",
      "archive_remove_title": "Hapus baris arsip?",
      "archive_remove": "Tanpa baris ini, set bisa diunduh lagi.",
      "retag_title": "Tag ulang file dari tempat lain?",
      "retag_intro": "“{title}” tidak punya tag id HCLoader, jadi kemungkinan bukan dari HCLoader. Tag ulang mengubah file ini:",
      "retag_tags": "Judul, artis, artis album, album, genre, tanggal, tautan, dan id ditimpa dengan nilai dari pustaka",
      "retag_cover": "Sampul tersemat, penanda bab, dan file .cue diganti",
      "retag_move": "File diganti namanya dan dipindahkan ke tempat sesuai templat folder Anda",
      "retag_keep": "Tag lain (BPM, kunci nada, rating, ReplayGain, lirik) tetap. Tidak ada yang dihapus.",
      "retag_ok": "Tag ulang file ini"
    },
    "foreign": "bukan dari HCLoader – tag ulang satu per satu",
    "fix_safe_rename": "Hanya file dengan tag id HCLoader yang ditag ulang; file itu bisa diganti nama atau dipindahkan sesuai templat folder."
  },
  "smart": {
    "title": "Playlist pintar",
    "sub": "Aturan, bukan daftar – diperbarui sendiri",
    "sub_n": {
      "other": "{n} playlist pintar"
    },
    "new": "Playlist pintar baru",
    "nav": "Playlist",
    "open_title": "Playlist pintar dan sinkronisasi ke ponsel atau drive USB",
    "empty_title": "Belum ada playlist pintar",
    "empty_text": "Gabungkan genre, BPM, kunci, DJ, festival, atau status diputar – daftar selalu memperbarui dirinya sendiri.",
    "no_rules": "Semua mix",
    "no_rules_help": "Tanpa aturan, daftar berisi seluruh pustaka.",
    "or": "atau",
    "max_n": "maks. {n}",
    "sort": {
      "newest": "Terbaru dulu",
      "oldest": "Terlama dulu",
      "title": "Judul",
      "bpm": "BPM naik",
      "bpm_desc": "BPM turun",
      "duration": "Terpanjang dulu",
      "played": "Baru diputar",
      "upload": "Tanggal unggah"
    },
    "field": {
      "genre": "Genre",
      "series": "Festival/seri",
      "dj": "DJ",
      "year": "Tahun",
      "uploaded": "Diunggah",
      "duration": "Durasi",
      "bpm": "BPM",
      "key": "Kunci",
      "platform": "Platform",
      "played": "Diputar",
      "added": "Ditambahkan",
      "title": "Judul"
    },
    "op": {
      "in": "adalah",
      "not_in": "bukan",
      "between": "antara",
      "within": "dalam",
      "not_within": "tidak dalam",
      "is": "ya",
      "is_not": "tidak",
      "contains": "berisi",
      "not_contains": "tidak berisi",
      "compatible": "cocok secara harmonis dengan"
    },
    "days": {
      "other": "{n} hari terakhir"
    },
    "days_label": "Jumlah hari",
    "days_unit": "hari",
    "from": "dari",
    "to": "sampai",
    "dj_hint": "Nama DJ, dipisahkan koma",
    "field_label": "Kolom",
    "op_label": "Kondisi",
    "remove_rule": "Hapus aturan",
    "name": "Nama",
    "match": "Mix harus memenuhi",
    "match_all": "semua aturan",
    "match_any": "salah satu aturan",
    "add_rule": "Tambah aturan",
    "sort_label": "Urutan",
    "max": "Batas",
    "max_none": "tanpa batas",
    "edit_title": "Edit „{name}”",
    "new_title": "Playlist pintar baru",
    "saved": "„{name}” disimpan",
    "delete": "Hapus playlist pintar",
    "delete_title": "Hapus playlist pintar?",
    "delete_text": "„{name}” akan dihapus. Mix-nya tetap ada di pustaka.",
    "deleted": "„{name}” dihapus",
    "export_title": "Ekspor „{name}” sebagai M3U"
  },
  "sync": {
    "title": "Sinkronkan ke ponsel atau drive USB",
    "button": "Sinkronkan",
    "button_long": "Sinkronkan ke perangkat",
    "from_library_title": "Salin tampilan saat ini (atau playlist) ke ponsel atau drive USB",
    "src_view": "Tampilan pustaka saat ini",
    "n_files": {
      "other": "{n} file"
    },
    "group_preset": "Dari pustaka",
    "group_smart": "Playlist pintar",
    "group_saved": "Playlist",
    "group_genre": "Genre",
    "target": "Folder atau drive tujuan",
    "target_hint": "mis. E:\\Musik",
    "sources": "Yang disalin",
    "limit": "Batas ukuran",
    "limit_none": "tanpa batas",
    "strategy": "Jika tidak muat semua, utamakan",
    "strategy_newest": "Terbaru",
    "strategy_newest_title": "Mix yang terakhir diunduh lebih dulu",
    "strategy_random": "Acak",
    "strategy_random_title": "Pilihan acak yang tetap sama selama sumbernya tidak berubah",
    "strategy_played": "Baru diputar",
    "strategy_played_title": "Mix yang terakhir diputar lebih dulu (HCLoader tidak punya penilaian)",
    "remove": "Hapus file yang tidak dipilih lagi",
    "remove_help": "Hanya file yang disalin HCLoader sendiri ke sana (daftar di tujuan). File Anda yang lain tidak disentuh. Bertanya dulu.",
    "m3u": "Tulis playlist M3U",
    "m3u_help": "Playlist dengan jalur relatif di samping file di tujuan.",
    "will_copy": "Akan disalin",
    "already": "Sudah ada",
    "will_delete": "Akan dihapus",
    "left_out": "Dilewati (batas)",
    "free": "{size} kosong",
    "limit_is": "batas {size}",
    "too_large": "{n} file lebih besar dari 4 GB dan tidak muat di FAT32.",
    "kept": "{n} file yang berubah di tujuan dipertahankan.",
    "need_target": "Pilih folder atau drive tujuan.",
    "need_source": "Pilih minimal satu playlist atau genre.",
    "close": "Tutup",
    "start": "Sinkronkan",
    "start_delete": "Sinkronkan dan hapus {n}",
    "confirm_delete": "{n} file ({size}) yang sebelumnya disalin HCLoader akan dihapus dari tujuan. Klik lagi untuk mengonfirmasi.",
    "nothing": "Semua sudah terbaru.",
    "running": "{done} / {total} disalin · {size} dari {all}",
    "stop": "Batal",
    "done_errors": "Sinkronisasi selesai dengan {failed} kesalahan – lihat log.",
    "toast_done": "Sinkronisasi selesai: {copied} disalin, {skipped} sudah ada, {deleted} dihapus",
    "toast_cancelled": "Sinkronisasi dibatalkan: {copied} disalin, {skipped} sudah ada, {deleted} dihapus",
    "space_note": "Ruang yang dibebaskan dengan menghapus file tidak dihitung – sinkronkan lagi setelahnya untuk mengisinya.",
    "checking": "Memeriksa tujuan …"
  },
  "dj": {
    "title": "Ekspor untuk perangkat lunak DJ",
    "button": "Ekspor DJ",
    "button_title": "Ekspor untuk rekordbox atau Serato, sebagai M3U8 atau CSV",
    "library": "Seluruh pustaka",
    "format": "Format",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Satu file XML berisi semua trek dan daftar putar, BPM, kunci nada, dan titik cue dari daftar trek. Anda mengimpornya di rekordbox – pustaka rekordbox Anda tidak disentuh.",
    "fmt_serato_help": "Satu crate per daftar putar di bawah “HCLoader”. Pilih folder Subcrates di _Serato_ – database Serato sendiri tidak pernah diubah.",
    "fmt_m3u8_help": "Satu file daftar putar per sumber – berfungsi di hampir semua pemutar dan program DJ.",
    "fmt_csv_help": "Satu tabel berisi semua trek, BPM, kunci nada, dan jalur – untuk spreadsheet.",
    "sources": "Yang diekspor",
    "group_preset": "Pilihan saat ini",
    "group_library": "Pustaka",
    "group_smart": "Daftar putar pintar",
    "group_saved": "Daftar putar tersimpan",
    "group_genre": "Genre",
    "group_festival": "Festival dan seri",
    "folder": "Folder",
    "file_name": "Nama file",
    "name_ph": "Nama bawaan",
    "memory_cues": "Memory cue dari daftar trek",
    "memory_cues_help": "Setiap awal trek yang berwaktu menjadi memory cue.",
    "hot_cues": "Delapan pertama juga sebagai hot cue A–H",
    "beat_grid": "Beat grid dari BPM",
    "beat_grid_help": "Mulai dari 0:00 – hanya berguna untuk set dengan tempo stabil. Mati: rekordbox menganalisis grid sendiri.",
    "delimiter": "Pemisah",
    "delim_comma": "Koma",
    "delim_semicolon": "Titik koma (Excel)",
    "serato_note": "Serato menyimpan crate per drive: set di drive lain selain folder ini dilewati. Mulai ulang Serato untuk melihat crate baru.",
    "need_source": "Pilih setidaknya satu sumber.",
    "checking": "Memeriksa …",
    "sum_tracks": {
      "other": "{n} trek"
    },
    "sum_playlists": {
      "other": "{n} daftar putar"
    },
    "sum_cues": "dengan titik cue: {n}",
    "sum_bpm": "dengan BPM: {n}",
    "sum_key": "dengan kunci nada: {n}",
    "missing": "file hilang: {n}",
    "unsupported": "format tidak didukung: {n}",
    "other_drive": "di drive lain, dilewati: {n}",
    "files": "File: {n}",
    "exists": {
      "other": "{n} file sudah ada dan akan diganti:"
    },
    "export": "Ekspor",
    "overwrite": "Ganti",
    "close": "Tutup",
    "done": "{tracks} dalam {playlists} diekspor ke {folder}.",
    "howto_rekordbox": "Di rekordbox: Preferensi › Tampilan › Tata letak › aktifkan “rekordbox xml”, lalu Preferensi › Lanjutan › Database › rekordbox xml › pilih file ini. Daftar putar muncul di bawah “rekordbox xml”.",
    "howto_serato": "Mulai ulang Serato DJ – crate muncul di bawah “HCLoader”.",
    "howto_m3u8": "Buka file di pemutar atau program DJ Anda, atau seret ke sana.",
    "howto_csv": "Buka file di program spreadsheet.",
    "not_serato": "Ini bukan folder Subcrates Serato: Serato baru melihat crate ini setelah disalin ke _Serato_\\Subcrates."
  },
  "cp": {
    "title": "Palet perintah",
    "placeholder": "Cari tampilan, pengaturan, tindakan, mix …",
    "results": "Hasil",
    "help": "↑↓ pilih · Enter jalankan · Esc tutup",
    "none": "Tidak ada yang ditemukan.",
    "count": {
      "other": "{n} hasil"
    },
    "g": {
      "recent": "Terbaru",
      "action": "Tindakan",
      "view": "Tampilan",
      "setting": "Pengaturan",
      "playlist": "Daftar putar",
      "dj": "DJ",
      "festival": "Festival",
      "mix": "Mix",
      "smart": "Daftar putar pintar"
    },
    "a": {
      "queue_start": "Mulai antrean unduhan",
      "queue_pause": "Jeda antrean unduhan",
      "watchlist": "Periksa daftar pantau sekarang",
      "loudness": "Analisis kenyaringan dan bentuk gelombang",
      "tempo": "Analisis BPM dan kunci nada",
      "fingerprint": "Temukan unggahan ulang (sidik jari)",
      "tracklists": "Baca daftar trek",
      "festivals": "Tetapkan festival",
      "dj_export": "Ekspor untuk perangkat lunak DJ",
      "sync": "Sinkronkan ke ponsel atau drive USB",
      "import": "Impor koleksi yang ada",
      "check": "Periksa pustaka",
      "backup": "Cadangkan database",
      "update": "Periksa pembaruan aplikasi",
      "setup": "Buka asisten penyiapan",
      "shortcuts": "Pintasan keyboard"
    },
    "k": {
      "queue": "unduhan antrean mulai lanjutkan jeda",
      "watchlist": "daftar pantau sumber periksa set baru",
      "analysis": "analisis pemindaian pustaka pindai",
      "dj_export": "rekordbox serato crate xml m3u csv dj ekspor",
      "sync": "sinkron ponsel usb flashdisk salin perangkat",
      "import": "impor koleksi folder pemeliharaan",
      "backup": "cadangan database",
      "update": "pembaruan versi",
      "setup": "penyiapan asisten mulai pertama selamat datang",
      "shortcuts": "tombol keyboard pintasan bantuan"
    },
    "started": "Dimulai: {what}",
    "already_running": "Sudah berjalan: {what}",
    "queue_started": "Antrean unduhan dimulai",
    "queue_paused": "Antrean unduhan dijeda",
    "backup_done": "Cadangan disimpan: {path}",
    "dj_export_hint": "Ekspor DJ",
    "sc": {
      "palette": "Buka palet perintah (juga di kolom teks)",
      "views": "Ganti tampilan (Jelajahi … Pengaturan)",
      "save": "Simpan pengaturan",
      "search": "Ke kolom pencarian (Jelajahi)",
      "space": "Spasi",
      "play": "Putar atau jeda di pemutar mini",
      "seek": "Lompat 10 dtk mundur atau maju",
      "close": "Tutup dialog dan menu"
    }
  },
  "setup": {
    "title": "Asisten penyiapan",
    "step_of": "Langkah {n} dari {total}",
    "step_language": "Bahasa",
    "step_tools": "Alat",
    "step_folder": "Folder musik",
    "step_pace": "Kecepatan YouTube",
    "step_interests": "Minat",
    "step_watchlist": "Saran daftar pantau",
    "step_analysis": "Analisis",
    "welcome": "Selamat datang di HCLoader! Beberapa pertanyaan, lalu Anda siap. Anda bisa melewati kapan saja dan mengubah semuanya nanti di Pengaturan.",
    "language_note": "Asisten langsung berganti bahasa, sisa aplikasi saat selesai.",
    "tools_lead": "HCLoader membutuhkan dua program pembantu. Tidak ada yang diunduh di sini.",
    "deno_what": "Menyelesaikan tantangan JavaScript YouTube – diperlukan untuk unduhan YouTube.",
    "ffmpeg_what": "Mengonversi ke MP3 dan mengukur kenyaringan, BPM, dan kunci nada.",
    "tool_ok": "ditemukan",
    "tool_missing": "tidak ada",
    "tools_ok": "Semua siap.",
    "fix_portable": "Unduh ulang ZIP portabel dan ekstrak di atas folder ini – berisi kedua program.",
    "fix_installed": "Jalankan lagi penginstal HCLoader (perbaiki) – akan memasang kedua program.",
    "fix_venv": "Jalankan scripts\\fetch_binaries.ps1 di PowerShell dan periksa lagi.",
    "recheck": "Periksa lagi",
    "folder_lead": "Di mana mix Anda disimpan? HCLoader mengurutkannya di sana ke folder per genre dan artis.",
    "import": "Saya sudah punya mix di komputer ini",
    "import_help": "Setelah asisten, impor akan terbuka: membaca folder Anda sekali, offline, dan tidak mengubah apa pun tanpa bertanya.",
    "pace_lead": "HCLoader menjaga YouTube: satu permintaan sekaligus, jeda, batas harian, dan jeda panjang setelah diblokir. Anda bisa mengizinkan sedikit lebih:",
    "pace_note": "“Tanpa pertimbangan” hanya ada di Pengaturan › Pembatasan – YouTube bisa memblokir alamat IP Anda.",
    "interests_lead": "Apa yang Anda dengarkan? Ini hanya memilih saran daftar pantau.",
    "genres": "Genre",
    "festivals": "Festival",
    "watchlist_lead": "Sumber daftar pantau diperiksa untuk set baru. Tidak ada pencarian sekarang – pemeriksaan pertama berjalan nanti dengan kecepatan yang lembut.",
    "watchlist_title": "Saran",
    "watchlist_none": "Tidak ada saran – pilih genre atau festival di langkah sebelumnya, atau tambahkan sumber nanti di Daftar pantau.",
    "watchlist_note": "Set baru masuk ke Kotak masuk; tidak ada yang diunduh otomatis.",
    "analysis_lead": "Setelah setiap unduhan, HCLoader dapat menganalisis file secara offline (prioritas rendah, satu file sekaligus):",
    "an_loudness": "Kenyaringan dan bentuk gelombang",
    "an_loudness_help": "Volume merata di pemutar dan bentuk gelombang sebagai garis waktu.",
    "an_tempo": "BPM dan kunci nada",
    "an_tempo_help": "Untuk filter, daftar putar pintar, dan ekspor DJ.",
    "an_fingerprint": "Sidik jari audio",
    "an_fingerprint_help": "Mengenali unggahan ulang set yang sudah Anda miliki.",
    "analysis_note": "Anda bisa menjalankan pemindaian untuk seluruh pustaka nanti di Pengaturan.",
    "back": "Kembali",
    "next": "Berikutnya",
    "finish": "Selesai",
    "skip": "Lewati asisten",
    "skipped": "Asisten dilewati – Anda selalu bisa menemukannya di Pengaturan › Umum.",
    "done": "Semua siap – selamat menikmati!",
    "done_sources": {
      "other": "Semua siap – {n} sumber ditambahkan ke daftar pantau."
    },
    "hint_title": "Baru: asisten penyiapan",
    "hint_text": "Periksa alat, folder, kecepatan YouTube, dan analisis dalam beberapa langkah.",
    "hint_open": "Buka",
    "hint_later": "Nanti saja"
  },
  "rc": {
    "title": "Kenali lagu",
    "open": "Kenali lagu",
    "open_title": "Temukan lagu yang diputar di mix ini – offline terhadap lagu milikmu, opsional dengan layanan pengenalan",
    "eta_s": "~{n} dtk",
    "eta_min": "~{n} mnt",
    "step_index": "Memperbarui indeks lagumu … {done} / {total}",
    "step_scan": "Memindai mix … {done} / {total}",
    "step_service": "Menanyakan layanan pengenalan … {done} / {total}",
    "queued": "Menunggu – analisis lain sedang berjalan",
    "starting": "Memulai …",
    "left": "sisa {time}",
    "pause": "Jeda",
    "service_btn": "Layanan untuk celah (sisa {n})",
    "service_title": "Kirim cuplikan pendek dari celah ke layanan pengenalan – untuk mix ini paling banyak {n} lagi",
    "none": "Belum dipindai. {n} lagu milikmu di indeks – sekitar {time}.",
    "none_empty": "Belum dipindai. Indeks lagu milikmu masih kosong – dibuat lebih dulu.",
    "run": "Kenali",
    "with_service": "Dengan layanan",
    "with_service_title": "Pindai offline, lalu layanan pengenalan untuk celah – sekitar {time}",
    "paused": "Dijeda di {done} dari {total} – lanjut dari titik berhenti.",
    "resume": "Lanjutkan",
    "done": "{n} usulan · {open} terbuka",
    "done_none": "Sudah dipindai – tidak ada lagu yang dikenali.",
    "written": "ditulis",
    "rerun": "Pindai lagi",
    "rerun_title": "Pindai seluruh mix lagi – perubahan dan keputusanmu tetap ada",
    "conf_tracklist": "Dari tracklist yang ada – tanpa kecocokan audio",
    "conf_title": "Keyakinan {n} %",
    "artist": "Artis",
    "artist_at": "Artis ({time})",
    "title_ph": "Judul",
    "title_at": "Judul ({time})",
    "src_own": "lagu sendiri",
    "src_service": "layanan",
    "src_tracklist": "tracklist",
    "src_manual": "manual",
    "in_tracklist": "Juga ada di tracklist yang ada",
    "edited": "Diubah olehmu",
    "accept_at": "Terima {time}",
    "reject_at": "Tolak {time}",
    "gap": "{time} – tidak dikenali",
    "add": "Tambah lagu",
    "add_at": "Tambah lagu di {time}",
    "empty_title": "Belum ada usulan",
    "empty_text": "Mulai pemindaian – kamu boleh menutup dialog ini, tugas berjalan di latar belakang.",
    "nothing_title": "Tidak ada yang dikenali",
    "nothing_text": "Tidak ada lagu milikmu yang ditemukan di mix ini. Tambahkan lagu secara manual atau tanyakan celahnya ke layanan pengenalan.",
    "existing": "Tracklist yang ada: {n} lagu ({source})",
    "write_all": "Terima semua dan tulis ({n})",
    "write": "Tulis tracklist ({n})",
    "write_title": "Hanya menulis lagu yang diterima sebagai file CUE, bab ID3 (MP3) dan sebagai tracklist mix ini",
    "discard": "Buang usulan",
    "discard_q": "Buang semua usulan?",
    "discard_text": "Usulan, perubahanmu, dan status pemindaian mix ini dilupakan. File CUE dan bab yang ditulis HCLoader diganti dengan yang sebelumnya.",
    "start": "Mulai (m:ss)",
    "end": "Selesai (m:ss)",
    "bad_time": "Masukkan waktu sebagai m:ss atau h:mm:ss, akhir setelah awal.",
    "written_toast": "Tracklist ditulis ({n} lagu).",
    "paused_toast": "Dijeda – lanjut dari titik berhenti.",
    "write_all_title": "Terima juga semua usulan terbuka dan tulis semuanya – periksa dulu",
    "replace_q": "Ganti tracklist yang ada?",
    "replace_text": "Menulis akan mengganti data yang tidak ditulis oleh HCLoader:",
    "replace_cue": "file CUE di samping mix",
    "replace_chapters": "{n} bab ID3 di MP3",
    "replace_tracklist": "tracklist berisi {n} lagu ({source})",
    "replace_undo": "Salinan disimpan: «Buang usulan» mengembalikan semuanya.",
    "replace_ok": "Ganti",
    "restored_toast": "File CUE dan bab sebelumnya sudah kembali.",
    "running_title": "Memindai …",
    "running_text": "Usulan muncul di sini setelah pemindaian selesai. Kamu boleh menutup dialog ini sementara itu.",
    "index_first": "Pertama {n} lagu baru dimasukkan ke indeks (~{time})."
  }
});
