/* ============================================================
   RaiaSpace i18n: every interface string lives in this file.
   To add a language, copy the "en" block, translate each value,
   and add the code to SUPPORTED. Keep the keys identical.
   ============================================================ */
(function () {
    "use strict";

    const SUPPORTED = ["en", "id"];
    const STORE_KEY = "rs_ui_lang";

    const MESSAGES = {
        en: {
            "meta.title": "RaiaSpace Search: Private Web, Image, Video and Raia AI Search",
            "meta.description": "RaiaSpace is a private search page for the web, images, videos, news, and more. It runs on your own SearXNG backend and tracks nothing.",
            "meta.ogDescription": "Private search across the web, images, videos, and news. Runs on your own SearXNG backend.",

            "mode.web": "Web",
            "mode.ai": "Raia AI",
            "mode.images": "Images",
            "mode.videos": "Videos",
            "mode.news": "News",
            "mode.maps": "Maps",
            "mode.shopping": "Shopping",
            "mode.academic": "Academic",
            "mode.social": "Social",
            "mode.files": "Files",
            "mode.desc.web": "Search across the public web.",
            "mode.desc.ai": "Get a summary built from the search results.",
            "mode.desc.images": "Find pictures and visual references.",
            "mode.desc.videos": "Find videos, tutorials, and explainers.",
            "mode.desc.news": "Find recent reports and current events.",
            "mode.desc.maps": "Find places and addresses. For now, this shows general web results.",
            "mode.desc.shopping": "Compare products and prices. For now, this shows general web results.",
            "mode.desc.academic": "Find papers, journals, and scholarly sources.",
            "mode.desc.social": "Find discussions and posts. For now, this shows general web results.",
            "mode.desc.files": "Find documents and files. For now, this shows general web results.",
            "mode.fallbackNotice": "This mode shows general web results for now.",
            "ph.web": "Search the web or ask a question…",
            "ph.ai": "Ask a question about a topic…",
            "ph.images": "Describe the picture you are looking for…",
            "ph.videos": "Search for tutorials, explainers, or videos…",
            "ph.news": "Search recent news and reports…",
            "ph.maps": "Search places, addresses, or directions…",
            "ph.shopping": "Search products, brands, or prices…",
            "ph.academic": "Search papers, journals, or authors…",
            "ph.social": "Search discussions and communities…",
            "ph.files": "Search documents such as PDF, DOCX, or TXT…",

            "nav.more": "More",
            "nav.mainLabel": "Main navigation",
            "nav.moreMenu": "More search modes",

            "aria.support": "Support RaiaSpace",
            "aria.history": "Search history",
            "aria.settings": "Settings",
            "aria.openMenu": "Open menu",
            "aria.closeMenu": "Close menu",
            "aria.close": "Close",
            "aria.clearSearch": "Clear search",
            "aria.submitSearch": "Search",
            "aria.removeSearch": "Remove this search",
            "aria.bookmark": "Bookmark",
            "aria.copyLink": "Copy link",
            "aria.share": "Share",
            "aria.openNewTab": "Open in new tab",
            "aria.openNamed": "Open {title}",
            "aria.removeFilter": "Remove filter",
            "aria.dismiss": "Dismiss",
            "aria.searchQuery": "Search query",
            "aria.siteFilter": "Site",
            "aria.toggleReducedMotion": "Reduce motion",
            "aria.toggleSuggestions": "Show suggestions",
            "aria.toggleSaveHistory": "Save history",
            "aria.backendUrl": "Backend API base URL",
            "aria.interfaceLanguage": "Interface language",

            "tip.support": "Support us",
            "tip.history": "History",
            "tip.settings": "Settings",
            "tip.bookmark": "Bookmark",
            "tip.copy": "Copy link",
            "tip.share": "Share",
            "tip.open": "Open in new tab",

            "menu.groupSearch": "Search",
            "menu.groupExplore": "Explore",
            "menu.groupTools": "Tools",
            "menu.groupTheme": "Theme",
            "menu.moreTools": "More search modes",
            "menu.history": "History",
            "menu.settings": "Settings",
            "menu.support": "Support us",

            "theme.light": "Light",
            "theme.dark": "Dark",
            "theme.system": "System",
            "theme.label": "Theme",
            "theme.desc": "Choose light, dark, or your system setting.",

            "settings.title": "Settings",
            "settings.appearance": "Appearance",
            "settings.language": "Interface language",
            "settings.languageDesc": "Language for menus and messages.",
            "settings.reducedMotion": "Reduced motion",
            "settings.reducedMotionDesc": "Turn off most animations and transitions.",
            "settings.backend": "Search backend",
            "settings.backendUrl": "Backend API base URL",
            "settings.sendTo": "Searches are sent to {url}",
            "settings.test": "Test",
            "settings.save": "Save",
            "settings.reset": "Reset",
            "settings.httpsWarn": "This page uses HTTPS, but the backend URL uses HTTP, so your browser may block requests. Use an HTTPS address, or a path such as /api.",
            "settings.howTitle": "How the backend works",
            "settings.howIntro": "RaiaSpace sends your searches to a small backend. The backend forwards them to your SearXNG instance and returns clean results.",
            "settings.howStep1": "The page calls /api/search with your query.",
            "settings.howStep2": "The backend asks SearXNG for JSON results.",
            "settings.howStep3": "The backend returns the results to the page.",
            "settings.howNote": "Keep /api when the backend runs on the same domain. Enter a full address only when it runs somewhere else.",
            "settings.howDocs": "SearXNG documentation",
            "settings.privacy": "Privacy and data",
            "settings.suggestions": "Suggestions",
            "settings.suggestionsDesc": "Show suggestions while you type.",
            "settings.saveHistory": "Save history",
            "settings.saveHistoryDesc": "Keep recent searches on this device.",
            "settings.clearHistory": "Clear all search history",
            "settings.policy": "Privacy and data policy",
            "settings.support": "Support",
            "settings.buyCoffee": "Buy me a coffee",

            "status.untested": "Not tested",
            "status.testing": "Testing…",
            "status.ok": "Connected. The backend returned valid results.",
            "toast.apiSaved": "API base URL saved",
            "toast.apiReset": "Reset to default",

            "history.title": "Search history",
            "history.empty": "Your recent searches will appear here.",
            "history.clearAll": "Clear all history",
            "toast.historyCleared": "Search history cleared",
            "time.justNow": "just now",
            "time.minAgo": "{n} min ago",
            "time.hourAgo": "{n} h ago",
            "time.dayAgo": "{n} d ago",

            "hero.title": "Search beyond the obvious.",
            "hero.lede": "Search the web with a clean, private page. It runs on your own SearXNG backend.",
            "search.voice": "Voice",
            "search.filters": "Filters",
            "search.submit": "Search",
            "validation.empty": "Enter a search term first.",
            "ideas.title": "Search ideas",
            "ideas.note": "Curated topics",
            "ideas.items": [
                { "title": "Latest space exploration missions", "category": "Science" },
                { "title": "Frontend performance techniques", "category": "Technology" },
                { "title": "Lossless audio format comparison", "category": "Audio" },
                { "title": "New developments in AI", "category": "Technology" },
                { "title": "Climate technology breakthroughs", "category": "Environment" },
                { "title": "Modern aerospace engineering", "category": "Engineering" }
            ],
            "suggestions": [
                "artificial intelligence trends", "space exploration news", "best lossless audio formats",
                "frontend performance techniques", "climate technology", "aerospace engineering jobs",
                "how search indexing works", "privacy focused browsers", "machine learning basics",
                "renewable energy breakthroughs"
            ],
            "features.title": "Why RaiaSpace",
            "feature.focus.title": "Focused results",
            "feature.focus.desc": "Find useful results on a clean page with few distractions.",
            "feature.modes.title": "Many search modes",
            "feature.modes.desc": "Switch between web, images, videos, news, academic, and more.",
            "feature.voice.title": "Voice input",
            "feature.voice.desc": "Speak your query with your browser's microphone.",
            "feature.private.title": "Privacy first",
            "feature.private.desc": "No cookies, analytics, or trackers. Searches go to your own backend.",

            "promo.title": "Try Raia AI",
            "promo.text": "Chat with AI models from several providers, right in your browser.",
            "promo.button": "Try Raia AI",
            "promo.aria": "Try Raia AI in a new tab",

            "privacyBand.title": "Your search, your data",
            "privacyBand.text": "RaiaSpace does not track you. There are no cookies, no analytics, and no tracking scripts. Searches go only to your backend and your SearXNG instance.",

            "filters.time": "Time",
            "filters.language": "Language",
            "filters.safe": "Safe search",
            "filters.fileType": "File type",
            "filters.site": "Site",
            "filters.exclude": "Exclude",
            "filters.exact": "Exact phrase",
            "filters.apply": "Apply",
            "filters.reset": "Reset",
            "filters.anyTime": "Any time",
            "filters.pastDay": "Past day",
            "filters.pastWeek": "Past week",
            "filters.pastMonth": "Past month",
            "filters.pastYear": "Past year",
            "filters.anyLanguage": "Any language",
            "filters.safeModerate": "Moderate",
            "filters.safeStrict": "Strict",
            "filters.safeOff": "Off",
            "filters.anyType": "Any type",
            "filters.applied": "Filters applied ({n})",
            "filters.cleared": "Filters reset",
            "filters.sitePlaceholder": "example.org",
            "filters.excludePlaceholder": "term -example.com",
            "filters.exactPlaceholder": "exact phrase",

            "shortcuts.title": "Keyboard shortcuts",
            "shortcuts.focus": "Focus search",
            "shortcuts.slash": "Focus search when you are not typing",
            "shortcuts.open": "Open shortcuts",
            "shortcuts.close": "Close a dialog or panel",
            "shortcuts.submit": "Search",
            "shortcuts.newline": "New line in the query",

            "privacy.title": "Privacy and data policy",
            "privacy.lead": "RaiaSpace is built with privacy in mind.",
            "privacy.item1": "Searches go only to your own backend and SearXNG instance.",
            "privacy.item2": "RaiaSpace does not send your searches to its own servers or to third parties.",
            "privacy.item3": "Search history and settings are stored in your browser only.",
            "privacy.item4": "No cookies, no analytics, and no tracking scripts.",
            "privacy.item5": "You can clear your local data at any time from Settings.",
            "privacy.openSource": "RaiaSpace is open source. You can read the code and run it yourself.",

            "voice.title": "Voice search",
            "voice.idle": "Tap start and allow microphone access.",
            "voice.placeholder": "Your speech will appear here…",
            "voice.start": "Start listening",
            "voice.stop": "Stop listening",
            "voice.cancel": "Cancel",
            "voice.use": "Use this query",
            "voice.listening": "Listening…",
            "voice.stopped": "Stopped listening.",
            "voice.denied": "Microphone access was denied. Allow it in your browser settings.",
            "voice.error": "We could not hear that. Try again or type your query.",
            "voice.unsupported": "Voice search is not supported in this browser. Type your query instead.",
            "voice.startFail": "Could not start voice input.",

            "results.back": "Back",
            "results.poweredBy": "Powered by SearXNG",
            "results.count": "{n} results",
            "results.time": "{s} s",
            "results.noneTitle": "No results",
            "results.noneText": "No results were found for this query. Try different words.",
            "results.related": "Related searches",
            "results.pageLabel": "Page {n}",
            "pager.prev": "Previous",
            "pager.next": "Next",

            "ai.label": "Summary from search results",
            "ai.disclaimer": "This summary is built from the text of the results below. It is not a live AI answer.",
            "ai.noText": "The results did not include enough text to summarize.",
            "ai.sources": "Sources",

            "result.bookmarked": "Bookmarked",
            "result.bookmarkRemoved": "Bookmark removed",
            "result.linkCopied": "Link copied",
            "result.copyFailed": "Could not copy the link",
            "result.copyUnsupported": "Copying is not supported in this browser",
            "result.shareFallback": "Sharing is not available. The link was copied.",

            "error.title": "Something went wrong",
            "error.openSettings": "Open settings",
            "error.retry": "Try again",
            "error.showDetail": "Show technical details",
            "error.hideDetail": "Hide technical details",
            "err.bad_request": "Check your search and try again.",
            "err.timeout": "The search took too long. Try again.",
            "err.network": "Could not reach the RaiaSpace backend. Make sure it is running.",
            "err.cancelled": "Search cancelled.",
            "err.invalid_url": "Enter a valid HTTP or HTTPS address, or a path such as /api.",
            "err.unreachable": "Could not reach the search service. Check the backend settings.",
            "err.upstream_forbidden": "The search service did not accept the request. Check its settings.",
            "err.rate_limited": "Too many searches. Wait a moment and try again.",
            "err.upstream_error": "The search service returned an error. Try again later.",
            "err.invalid_response": "The search service sent a response that could not be read.",
            "err.not_found": "This backend address was not found. Check the API base URL.",
            "err.internal_error": "The backend ran into a problem. Try again.",
            "err.backend": "The backend returned an error. Try again.",

            "status.timeout": "The backend did not respond in time.",
            "status.invalid": "Enter a valid API base URL or a path such as /api.",

            "ac.suggestions": "Suggestions",
            "ac.recent": "Recent searches",
            "ac.ideas": "Ideas",
            "ac.none": "No suggestions found.",
            "ac.remove": "Remove",

            "donate.float": "Support",

            "footer.shortcuts": "Shortcuts",
            "footer.privacy": "Privacy Policy",
            "footer.terms": "Terms & Conditions",
            "footer.help": "Help",
            "footer.support": "Support",
            "footer.tagline": "Built for focused discovery.",
            "footer.copyright": "© 2026 RaiaSpace · v0.1.6",

            "toast.copyLinkDone": "Link copied",
            "skip.content": "Skip to content"
        },

        id: {
            "meta.title": "RaiaSpace Search: Pencarian Web, Gambar, Video, dan Raia AI yang Privat",
            "meta.description": "RaiaSpace adalah halaman pencarian privat untuk web, gambar, video, berita, dan lainnya. Berjalan di backend SearXNG milikmu dan tidak melacak apa pun.",
            "meta.ogDescription": "Pencarian privat untuk web, gambar, video, dan berita. Berjalan di backend SearXNG milikmu.",

            "mode.web": "Web",
            "mode.ai": "Raia AI",
            "mode.images": "Gambar",
            "mode.videos": "Video",
            "mode.news": "Berita",
            "mode.maps": "Peta",
            "mode.shopping": "Belanja",
            "mode.academic": "Akademik",
            "mode.social": "Sosial",
            "mode.files": "Berkas",
            "mode.desc.web": "Cari di seluruh web publik.",
            "mode.desc.ai": "Dapatkan ringkasan dari hasil pencarian.",
            "mode.desc.images": "Temukan gambar dan referensi visual.",
            "mode.desc.videos": "Temukan video, tutorial, dan penjelasan.",
            "mode.desc.news": "Temukan berita dan peristiwa terkini.",
            "mode.desc.maps": "Cari tempat dan alamat. Untuk saat ini, mode ini menampilkan hasil web umum.",
            "mode.desc.shopping": "Bandingkan produk dan harga. Untuk saat ini, mode ini menampilkan hasil web umum.",
            "mode.desc.academic": "Temukan makalah, jurnal, dan sumber ilmiah.",
            "mode.desc.social": "Temukan diskusi dan unggahan. Untuk saat ini, mode ini menampilkan hasil web umum.",
            "mode.desc.files": "Temukan dokumen dan berkas. Untuk saat ini, mode ini menampilkan hasil web umum.",
            "mode.fallbackNotice": "Untuk saat ini, mode ini menampilkan hasil web umum.",
            "ph.web": "Cari di web atau ajukan pertanyaan…",
            "ph.ai": "Ajukan pertanyaan tentang suatu topik…",
            "ph.images": "Deskripsikan gambar yang kamu cari…",
            "ph.videos": "Cari tutorial, penjelasan, atau video…",
            "ph.news": "Cari berita dan laporan terbaru…",
            "ph.maps": "Cari tempat, alamat, atau rute…",
            "ph.shopping": "Cari produk, merek, atau harga…",
            "ph.academic": "Cari makalah, jurnal, atau penulis…",
            "ph.social": "Cari diskusi dan komunitas…",
            "ph.files": "Cari dokumen seperti PDF, DOCX, atau TXT…",

            "nav.more": "Lainnya",
            "nav.mainLabel": "Navigasi utama",
            "nav.moreMenu": "Mode pencarian lainnya",

            "aria.support": "Dukung RaiaSpace",
            "aria.history": "Riwayat pencarian",
            "aria.settings": "Pengaturan",
            "aria.openMenu": "Buka menu",
            "aria.closeMenu": "Tutup menu",
            "aria.close": "Tutup",
            "aria.clearSearch": "Hapus pencarian",
            "aria.submitSearch": "Cari",
            "aria.removeSearch": "Hapus pencarian ini",
            "aria.bookmark": "Simpan penanda",
            "aria.copyLink": "Salin tautan",
            "aria.share": "Bagikan",
            "aria.openNewTab": "Buka di tab baru",
            "aria.openNamed": "Buka {title}",
            "aria.removeFilter": "Hapus filter",
            "aria.dismiss": "Tutup",
            "aria.searchQuery": "Kata kunci pencarian",
            "aria.siteFilter": "Situs",
            "aria.toggleReducedMotion": "Kurangi animasi",
            "aria.toggleSuggestions": "Tampilkan saran",
            "aria.toggleSaveHistory": "Simpan riwayat",
            "aria.backendUrl": "Alamat API backend",
            "aria.interfaceLanguage": "Bahasa antarmuka",

            "tip.support": "Dukung kami",
            "tip.history": "Riwayat",
            "tip.settings": "Pengaturan",
            "tip.bookmark": "Simpan penanda",
            "tip.copy": "Salin tautan",
            "tip.share": "Bagikan",
            "tip.open": "Buka di tab baru",

            "menu.groupSearch": "Cari",
            "menu.groupExplore": "Jelajahi",
            "menu.groupTools": "Alat",
            "menu.groupTheme": "Tema",
            "menu.moreTools": "Mode pencarian lainnya",
            "menu.history": "Riwayat",
            "menu.settings": "Pengaturan",
            "menu.support": "Dukung kami",

            "theme.light": "Terang",
            "theme.dark": "Gelap",
            "theme.system": "Sistem",
            "theme.label": "Tema",
            "theme.desc": "Pilih tema terang, gelap, atau mengikuti sistem.",

            "settings.title": "Pengaturan",
            "settings.appearance": "Tampilan",
            "settings.language": "Bahasa antarmuka",
            "settings.languageDesc": "Bahasa untuk menu dan pesan.",
            "settings.reducedMotion": "Kurangi animasi",
            "settings.reducedMotionDesc": "Matikan sebagian besar animasi dan transisi.",
            "settings.backend": "Layanan pencarian",
            "settings.backendUrl": "Alamat API backend",
            "settings.sendTo": "Pencarian dikirim ke {url}",
            "settings.test": "Uji",
            "settings.save": "Simpan",
            "settings.reset": "Atur ulang",
            "settings.httpsWarn": "Halaman ini memakai HTTPS, tetapi alamat backend memakai HTTP, sehingga browser mungkin memblokir permintaan. Gunakan alamat HTTPS, atau path seperti /api.",
            "settings.howTitle": "Cara kerja backend",
            "settings.howIntro": "RaiaSpace mengirim pencarianmu ke backend kecil. Backend meneruskannya ke instance SearXNG milikmu lalu mengembalikan hasil yang rapi.",
            "settings.howStep1": "Halaman memanggil /api/search dengan kata kuncimu.",
            "settings.howStep2": "Backend meminta hasil JSON dari SearXNG.",
            "settings.howStep3": "Backend mengembalikan hasil ke halaman.",
            "settings.howNote": "Biarkan /api jika backend berjalan di domain yang sama. Isi alamat lengkap hanya jika backend berjalan di tempat lain.",
            "settings.howDocs": "Dokumentasi SearXNG",
            "settings.privacy": "Privasi dan data",
            "settings.suggestions": "Saran pencarian",
            "settings.suggestionsDesc": "Tampilkan saran saat kamu mengetik.",
            "settings.saveHistory": "Simpan riwayat",
            "settings.saveHistoryDesc": "Simpan pencarian terakhir di perangkat ini.",
            "settings.clearHistory": "Hapus semua riwayat pencarian",
            "settings.policy": "Kebijakan privasi dan data",
            "settings.support": "Dukungan",
            "settings.buyCoffee": "Traktir kopi",

            "status.untested": "Belum diuji",
            "status.testing": "Menguji…",
            "status.ok": "Terhubung. Backend mengembalikan hasil yang valid.",
            "toast.apiSaved": "Alamat API disimpan",
            "toast.apiReset": "Dikembalikan ke default",

            "history.title": "Riwayat pencarian",
            "history.empty": "Pencarian terakhirmu akan muncul di sini.",
            "history.clearAll": "Hapus semua riwayat",
            "toast.historyCleared": "Riwayat pencarian dihapus",
            "time.justNow": "baru saja",
            "time.minAgo": "{n} menit lalu",
            "time.hourAgo": "{n} jam lalu",
            "time.dayAgo": "{n} hari lalu",

            "hero.title": "Cari lebih dari yang biasa.",
            "hero.lede": "Cari di web lewat halaman yang bersih dan privat. Berjalan di backend SearXNG milikmu.",
            "search.voice": "Suara",
            "search.filters": "Filter",
            "search.submit": "Cari",
            "validation.empty": "Tulis kata kunci dulu.",
            "ideas.title": "Ide pencarian",
            "ideas.note": "Topik pilihan",
            "ideas.items": [
                { "title": "Misi eksplorasi luar angkasa terbaru", "category": "Sains" },
                { "title": "Teknik performa frontend", "category": "Teknologi" },
                { "title": "Perbandingan format audio lossless", "category": "Audio" },
                { "title": "Perkembangan terbaru AI", "category": "Teknologi" },
                { "title": "Terobosan teknologi iklim", "category": "Lingkungan" },
                { "title": "Rekayasa dirgantara modern", "category": "Rekayasa" }
            ],
            "suggestions": [
                "tren kecerdasan buatan", "berita eksplorasi luar angkasa", "format audio lossless terbaik",
                "teknik performa frontend", "teknologi iklim", "lowongan rekayasa dirgantara",
                "cara kerja pengindeksan pencarian", "browser yang fokus pada privasi", "dasar machine learning",
                "terobosan energi terbarukan"
            ],
            "features.title": "Kenapa RaiaSpace",
            "feature.focus.title": "Hasil yang fokus",
            "feature.focus.desc": "Temukan hasil yang berguna di halaman yang bersih dan tidak ramai.",
            "feature.modes.title": "Banyak mode pencarian",
            "feature.modes.desc": "Pindah antara web, gambar, video, berita, akademik, dan lainnya.",
            "feature.voice.title": "Input suara",
            "feature.voice.desc": "Ucapkan kata kunci dengan mikrofon browser.",
            "feature.private.title": "Mengutamakan privasi",
            "feature.private.desc": "Tanpa cookie, analitik, atau pelacak. Pencarian dikirim ke backend milikmu.",

            "promo.title": "Coba Raia AI",
            "promo.text": "Ngobrol dengan model AI dari beberapa penyedia, langsung di browser.",
            "promo.button": "Coba Raia AI",
            "promo.aria": "Coba Raia AI di tab baru",

            "privacyBand.title": "Pencarianmu, datamu",
            "privacyBand.text": "RaiaSpace tidak melacakmu. Tidak ada cookie, analitik, atau skrip pelacak. Pencarian hanya dikirim ke backend dan instance SearXNG milikmu.",

            "filters.time": "Waktu",
            "filters.language": "Bahasa",
            "filters.safe": "Pencarian aman",
            "filters.fileType": "Jenis berkas",
            "filters.site": "Situs",
            "filters.exclude": "Kecualikan",
            "filters.exact": "Frasa persis",
            "filters.apply": "Terapkan",
            "filters.reset": "Atur ulang",
            "filters.anyTime": "Kapan saja",
            "filters.pastDay": "24 jam terakhir",
            "filters.pastWeek": "Seminggu terakhir",
            "filters.pastMonth": "Sebulan terakhir",
            "filters.pastYear": "Setahun terakhir",
            "filters.anyLanguage": "Semua bahasa",
            "filters.safeModerate": "Sedang",
            "filters.safeStrict": "Ketat",
            "filters.safeOff": "Nonaktif",
            "filters.anyType": "Semua jenis",
            "filters.applied": "Filter diterapkan ({n})",
            "filters.cleared": "Filter diatur ulang",
            "filters.sitePlaceholder": "contoh.org",
            "filters.excludePlaceholder": "kata -contoh.com",
            "filters.exactPlaceholder": "frasa persis",

            "shortcuts.title": "Pintasan keyboard",
            "shortcuts.focus": "Fokus ke pencarian",
            "shortcuts.slash": "Fokus ke pencarian saat tidak mengetik",
            "shortcuts.open": "Buka pintasan",
            "shortcuts.close": "Tutup dialog atau panel",
            "shortcuts.submit": "Cari",
            "shortcuts.newline": "Baris baru di kata kunci",

            "privacy.title": "Kebijakan privasi dan data",
            "privacy.lead": "RaiaSpace dibuat dengan mengutamakan privasi.",
            "privacy.item1": "Pencarian hanya dikirim ke backend dan instance SearXNG milikmu.",
            "privacy.item2": "RaiaSpace tidak mengirim pencarianmu ke server sendiri atau pihak ketiga.",
            "privacy.item3": "Riwayat dan pengaturan pencarian hanya disimpan di browser.",
            "privacy.item4": "Tanpa cookie, analitik, dan skrip pelacak.",
            "privacy.item5": "Kamu bisa menghapus data lokal kapan saja dari Pengaturan.",
            "privacy.openSource": "RaiaSpace bersifat open source. Kamu bisa membaca kodenya dan menjalankannya sendiri.",

            "voice.title": "Pencarian suara",
            "voice.idle": "Tekan mulai lalu izinkan akses mikrofon.",
            "voice.placeholder": "Ucapanmu akan muncul di sini…",
            "voice.start": "Mulai mendengarkan",
            "voice.stop": "Berhenti mendengarkan",
            "voice.cancel": "Batal",
            "voice.use": "Pakai kata kunci ini",
            "voice.listening": "Mendengarkan…",
            "voice.stopped": "Berhenti mendengarkan.",
            "voice.denied": "Akses mikrofon ditolak. Izinkan lewat pengaturan browser.",
            "voice.error": "Suaramu tidak terdengar jelas. Coba lagi atau ketik kata kunci.",
            "voice.unsupported": "Browser ini belum mendukung pencarian suara. Ketik kata kunci saja.",
            "voice.startFail": "Tidak dapat memulai input suara.",

            "results.back": "Kembali",
            "results.poweredBy": "Didukung SearXNG",
            "results.count": "{n} hasil",
            "results.time": "{s} dtk",
            "results.noneTitle": "Tidak ada hasil",
            "results.noneText": "Tidak ada hasil untuk kata kunci ini. Coba kata lain.",
            "results.related": "Pencarian terkait",
            "results.pageLabel": "Halaman {n}",
            "pager.prev": "Sebelumnya",
            "pager.next": "Berikutnya",

            "ai.label": "Ringkasan dari hasil pencarian",
            "ai.disclaimer": "Ringkasan ini dibuat dari teks hasil di bawah. Ini bukan jawaban AI langsung.",
            "ai.noText": "Hasil pencarian tidak memuat teks yang cukup untuk diringkas.",
            "ai.sources": "Sumber",

            "result.bookmarked": "Disimpan sebagai penanda",
            "result.bookmarkRemoved": "Penanda dihapus",
            "result.linkCopied": "Tautan disalin",
            "result.copyFailed": "Tautan tidak dapat disalin",
            "result.copyUnsupported": "Fitur salin tidak didukung di browser ini",
            "result.shareFallback": "Fitur bagikan tidak tersedia. Tautan sudah disalin.",

            "error.title": "Ada yang bermasalah",
            "error.openSettings": "Buka pengaturan",
            "error.retry": "Coba lagi",
            "error.showDetail": "Lihat detail teknis",
            "error.hideDetail": "Sembunyikan detail teknis",
            "err.bad_request": "Periksa kembali pencarianmu, lalu coba lagi.",
            "err.timeout": "Pencarian memakan waktu terlalu lama. Coba lagi.",
            "err.network": "Tidak dapat terhubung ke backend RaiaSpace. Pastikan backend berjalan.",
            "err.cancelled": "Pencarian dibatalkan.",
            "err.invalid_url": "Masukkan alamat HTTP atau HTTPS yang valid, atau path seperti /api.",
            "err.unreachable": "Tidak dapat terhubung ke layanan pencarian. Periksa pengaturan backend.",
            "err.upstream_forbidden": "Layanan pencarian menolak permintaan. Periksa pengaturannya.",
            "err.rate_limited": "Terlalu banyak pencarian. Tunggu sebentar lalu coba lagi.",
            "err.upstream_error": "Layanan pencarian mengembalikan error. Coba lagi nanti.",
            "err.invalid_response": "Layanan pencarian mengirim respons yang tidak bisa dibaca.",
            "err.not_found": "Alamat backend tidak ditemukan. Periksa alamat API.",
            "err.internal_error": "Backend mengalami masalah. Coba lagi.",
            "err.backend": "Backend mengembalikan error. Coba lagi.",

            "status.timeout": "Backend tidak merespons tepat waktu.",
            "status.invalid": "Masukkan alamat API backend yang valid, atau path seperti /api.",

            "ac.suggestions": "Saran",
            "ac.recent": "Pencarian terakhir",
            "ac.ideas": "Ide",
            "ac.none": "Tidak ada saran.",
            "ac.remove": "Hapus",

            "donate.float": "Dukung",

            "footer.shortcuts": "Pintasan",
            "footer.privacy": "Kebijakan Privasi",
            "footer.terms": "Syarat & Ketentuan",
            "footer.help": "Bantuan",
            "footer.support": "Dukung",
            "footer.tagline": "Dibuat untuk pencarian yang fokus.",
            "footer.copyright": "© 2026 RaiaSpace · v0.1.6",

            "toast.copyLinkDone": "Tautan disalin",
            "skip.content": "Lewati ke konten"
        }
    };

    function detectLanguage() {
        try {
            const saved = localStorage.getItem(STORE_KEY);
            if (saved && SUPPORTED.includes(saved)) return saved;
        } catch (e) { /* storage unavailable */ }
        return (navigator.language || "en").toLowerCase().startsWith("id") ? "id" : "en";
    }

    let current = detectLanguage();

    function lookup(key) {
        const table = MESSAGES[current] || {};
        if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
        if (Object.prototype.hasOwnProperty.call(MESSAGES.en, key)) return MESSAGES.en[key];
        return undefined;
    }

    function t(key, vars) {
        const value = lookup(key);
        if (typeof value !== "string") return key;
        if (!vars) return value;
        return value.replace(/\{(\w+)\}/g, (match, name) =>
            Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
        );
    }

    function list(key) {
        const value = lookup(key);
        return Array.isArray(value) ? value : [];
    }

    function has(key) {
        return lookup(key) !== undefined;
    }

    // Fills [data-i18n] text and [data-i18n-attr="attr=key;attr2=key2"] attributes.
    function apply(root) {
        const scope = root || document;
        scope.querySelectorAll("[data-i18n]").forEach(el => {
            el.textContent = t(el.dataset.i18n);
        });
        scope.querySelectorAll("[data-i18n-attr]").forEach(el => {
            el.dataset.i18nAttr.split(";").forEach(pair => {
                const i = pair.indexOf("=");
                if (i < 0) return;
                const attr = pair.slice(0, i).trim();
                const key = pair.slice(i + 1).trim();
                if (attr && key) el.setAttribute(attr, t(key));
            });
        });
        document.documentElement.lang = current;
    }

    function setLanguage(lang) {
        if (!SUPPORTED.includes(lang) || lang === current) return;
        current = lang;
        try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* storage unavailable */ }
        apply();
        document.dispatchEvent(new CustomEvent("raia:langchange", { detail: { lang } }));
    }

    window.RaiaI18n = {
        t,
        list,
        has,
        apply,
        setLanguage,
        supported: SUPPORTED.slice(),
        get lang() { return current; }
    };

    apply();
})();
