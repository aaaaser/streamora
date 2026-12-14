import type { TranslationDictionary } from '../types';

export const id: TranslationDictionary = {
  app: {
    name: 'Streamora',
    description:
      'Aplikasi streaming overlay ringan untuk Windows 10 dan Windows 11.',
  },
  ui: {
    actions: {
      close: 'Tutup',
      loading: 'Memuat',
    },
    theme: {
      label: 'Tema',
      light: 'Mode Terang',
      dark: 'Mode Gelap',
      switchToLight: 'Beralih ke mode terang',
      switchToDark: 'Beralih ke mode gelap',
    },
  },
  web: {
    meta: {
      home: {
        title: 'Streamora — Aplikasi Streaming Overlay Ringan untuk Windows',
        description:
          'Streamora adalah proyek aplikasi streaming overlay yang minimalis dan ringan untuk Windows 10 dan Windows 11.',
      },
      features: {
        title: 'Fitur — Streamora',
        description:
          'Pelajari konsep streaming overlay, arsitektur aplikasi ringan, kustomisasi tampilan, dan rencana kompatibilitas OBS di Streamora.',
      },
      docs: {
        title: 'Dokumentasi — Streamora',
        description:
          'Dokumentasi awal pengenalan Streamora, persyaratan sistem awal, panduan instalasi, langkah memulai, dan FAQ.',
      },
      download: {
        title: 'Unduh — Streamora',
        description:
          'Informasi rilis, kompatibilitas Windows 10 dan Windows 11, serta tautan resmi GitHub Releases untuk Streamora.',
      },
      notFound: {
        title: 'Halaman Tidak Ditemukan — Streamora',
        description:
          'Halaman yang Anda cari tidak tersedia di situs web Streamora.',
      },
    },
    nav: {
      home: 'Beranda',
      features: 'Fitur',
      docs: 'Dokumentasi',
      download: 'Unduh',
      primaryNavigationLabel: 'Navigasi utama',
      mobileMenuOpen: 'Buka menu navigasi',
      mobileMenuClose: 'Tutup menu navigasi',
      languageLabel: 'Pilih bahasa',
      switchToId: 'Gunakan Bahasa Indonesia',
      switchToEn: 'Gunakan Bahasa Inggris',
    },
    footer: {
      description:
        'Aplikasi streaming overlay minimalis dan ringan yang sedang dikembangkan untuk Windows 10 dan Windows 11.',
      navigationHeading: 'Navigasi',
      resourcesHeading: 'Repositori',
      githubRepo: 'Repositori GitHub',
      githubReleases: 'GitHub Releases',
      copyright: '© 2026 Streamora. Proyek sumber terbuka.',
    },
    home: {
      eyebrow: 'Windows 10 & Windows 11 · Pengembangan Aktif',
      title: 'Streaming overlay yang bersih, ringan, dan teratur untuk Windows.',
      description:
        'Streamora dirancang sebagai aplikasi desktop streaming overlay yang berfokus pada kesederhanaan, penggunaan sumber daya yang efisien, serta pengaturan yang mudah dipahami oleh pengguna baru maupun streamer berpengalaman.',
      primaryCta: 'Unduh Streamora',
      secondaryCta: 'Lihat Fitur',
      compatibilityNote: 'Ditargetkan untuk Windows 10 dan Windows 11 · Sumber terbuka di GitHub',
      previewCaption: 'Ilustrasi konsep arsitektur overlay Streamora (tampilan aplikasi desktop sedang dalam tahap pengembangan).',
      previewTitle: 'Konsep Tata Letak Overlay',
      previewLabelCanvas: 'Area Overlay',
      previewLabelControls: 'Kontrol Ringkas',
      previewLabelTheme: 'Tema Gelap & Terang',
      introHeading: 'Mengapa Streamora dibangun',
      introBody:
        'Banyak perangkat overlay terasa rumit, padat pengaturan yang tidak perlu, atau membebani kinerja perangkat saat siaran berlangsung. Streamora sedang dikembangkan dengan pendekatan minimalis: antarmuka yang jelas, struktur modular, dan fokus pada kepraktisan sehari-hari di Windows.',
      introDisclaimer:
        'Catatan: Streamora saat ini berada pada tahap pengembangan awal. Deskripsi pada situs ini menjelaskan konsep dan arah fitur yang sedang dirancang.',
      benefitsHeading: 'Dirancang agar tetap fokus',
      benefitsSubheading:
        'Tiga prinsip inti yang menjadi dasar pengembangan aplikasi desktop Streamora.',
      benefits: [
        {
          title: 'Ringan sebagai prioritas',
          description:
            'Dibangun di atas fondasi desktop modern untuk menjaga jejak memori dan beban antarmuka tetap seminimal mungkin.',
        },
        {
          title: 'Mudah dipahami pengguna baru',
          description:
            'Setiap elemen kontrol dirancang memiliki tujuan yang jelas tanpa menu bertumpuk atau istilah teknis yang membingungkan.',
        },
        {
          title: 'Visual nyaman di berbagai kondisi',
          description:
            'Mendukung Mode Gelap dan Mode Terang secara setara dengan tipografi bersih dan kontras yang terukur.',
        },
      ],
      highlightsHeading: 'Sorotan konsep fitur',
      highlightsSubheading:
        'Gambaran kemampuan utama yang direncanakan untuk rilis desktop Streamora.',
      highlightsLink: 'Pelajari seluruh konsep fitur',
      highlights: [
        {
          title: 'Pengelolaan overlay terpusat',
          description:
            'Konsep pengaturan posisi, ukuran, dan visibilitas elemen overlay dalam satu antarmuka desktop yang rapi.',
          status: 'Direncanakan',
        },
        {
          title: 'Arsitektur desktop ringkas',
          description:
            'Memanfaatkan fondasi Rust dan Tauri 2 agar aplikasi tetap responsif di lingkungan Windows 10 dan Windows 11.',
          status: 'Fondasi siap',
        },
        {
          title: 'Kustomisasi tampilan terarah',
          description:
            'Rencana opsi penyesuaian tata letak dan tema visual yang konsisten tanpa memerlukan konfigurasi manual yang rumit.',
          status: 'Direncanakan',
        },
        {
          title: 'Rencana kompatibilitas OBS',
          description:
            'Konsep alur kerja yang ramah terhadap OBS Studio; detail teknis integrasi akan ditentukan pada fase implementasi berikutnya.',
          status: 'Dalam perancangan',
        },
      ],
      howItWorksHeading: 'Alur penggunaan yang direncanakan',
      howItWorksSubheading:
        'Gambaran singkat bagaimana Streamora dirancang untuk digunakan setelah rilis desktop tersedia.',
      steps: [
        {
          number: '01',
          title: 'Pasang di Windows',
          description:
            'Unduh installer resmi dari halaman GitHub Releases Streamora ketika rilis pertama dipublikasikan.',
        },
        {
          number: '02',
          title: 'Atur overlay sesuai kebutuhan',
          description:
            'Sesuaikan tata letak, tema, dan bahasa antarmuka melalui kontrol yang ringkas dan mudah dipahami.',
        },
        {
          number: '03',
          title: 'Gunakan bersama perangkat siaran',
          description:
            'Integrasikan overlay ke alur kerja siaran Anda sesuai mekanisme kompatibilitas yang tersedia pada rilis desktop.',
        },
      ],
      ctaHeading: 'Ikuti perkembangan rilis pertama Streamora',
      ctaDescription:
        'Rilis installer Windows belum dipublikasikan. Pantau halaman unduhan atau repositori GitHub untuk pembaruan versi perdana.',
      ctaPrimary: 'Buka Halaman Unduhan',
      ctaSecondary: 'Lihat di GitHub',
    },
    features: {
      heading: 'Konsep Fitur Streamora',
      intro:
        'Halaman ini merangkum konsep arsitektur dan fitur yang sedang dirancang untuk aplikasi desktop Streamora. Tidak semua fitur di bawah ini telah tersedia karena pengembangan aplikasi desktop dilakukan secara bertahap.',
      noticeBadge: 'Tahap Pengembangan',
      noticeText:
        'Fitur aplikasi desktop dan overlay belum dirilis secara publik. Seluruh deskripsi berikut mencerminkan rencana implementasi, bukan kemampuan yang sudah aktif saat ini.',
      coreHeading: 'Empat pilar utama yang direncanakan',
      coreConcepts: [
        {
          id: 'streaming-overlay',
          title: 'Konsep Streaming Overlay',
          badge: 'Konsep Fase Mendatang',
          summary:
            'Pendekatan overlay modular yang menempatkan elemen informasi secara terstruktur tanpa menutupi konten utama siaran.',
          details: [
            'Struktur kontrak posisi dan dimensi overlay yang dirancang konsisten.',
            'Fokus pada keterbacaan teks dan hierarki visual yang tenang saat ditonton.',
            'Pengaturan visibilitas elemen yang disiapkan agar mudah dikelola.',
          ],
        },
        {
          id: 'lightweight-application',
          title: 'Konsep Aplikasi Ringan',
          badge: 'Fondasi Arsitektur',
          summary:
            'Streamora dirancang menghindari kerangka kerja desktop yang berat agar perangkat tetap memiliki ruang sumber daya untuk game dan perangkat lunak siaran.',
          details: [
            'Menggunakan fondasi Rust dan Tauri 2 dengan WebView2 bawaan Windows.',
            'Menghindari dependensi eksternal yang tidak diperlukan pada arsitektur monorepo.',
            'Target dukungan resmi difokuskan pada Windows 10 dan Windows 11.',
          ],
        },
        {
          id: 'customization',
          title: 'Konsep Kustomisasi',
          badge: 'Konsep Fase Mendatang',
          summary:
            'Penyesuaian tampilan yang tetap terkendali agar pengguna dapat menyesuaikan gaya siaran tanpa kehilangan konsistensi visual.',
          details: [
            'Sistem desain dengan token tema Mode Gelap dan Mode Terang yang telah disiapkan sejak awal.',
            'Rencana pengaturan tata letak, visibilitas, dan preferensi pengguna yang tersimpan lokal.',
            'Dukungan penuh antarmuka Bahasa Indonesia dan Bahasa Inggris.',
          ],
        },
        {
          id: 'obs-compatibility',
          title: 'Konsep Kompatibilitas OBS',
          badge: 'Tunduk pada Implementasi',
          summary:
            'Streamora dirancang dengan mempertimbangkan kebutuhan pengguna OBS Studio agar transisi ke alur kerja siaran berjalan mulus.',
          details: [
            'Dukungan integrasi OBS belum diimplementasikan pada fase saat ini.',
            'Mekanisme koneksi, kontrol scene, dan sinkronisasi masih dalam tahap perencanaan teknis.',
            'Detail dukungan resmi akan didokumentasikan setelah implementasi terverifikasi.',
          ],
          note: 'Catatan: Integrasi OBS Studio belum tersedia dan detail implementasinya dapat berubah mengikuti tahap pengembangan berikutnya.',
        },
      ],
      foundationHeading: 'Fondasi yang sudah disiapkan',
      foundationIntro:
        'Bagian berikut merupakan fondasi teknis yang telah dibangun pada tahap awal repositori Streamora.',
      foundationItems: [
        {
          title: 'Sistem Desain Terpadu',
          description:
            'Token warna, tipografi Inter, dan komponen UI aksesibel yang dibagikan untuk situs web dan aplikasi desktop mendatang.',
          status: 'Tersedia di fondasi',
        },
        {
          title: 'Mode Gelap & Mode Terang',
          description:
            'Pergantian tema manual dengan penyimpanan preferensi pengguna tanpa kedipan layar saat halaman dimuat.',
          status: 'Tersedia di fondasi',
        },
        {
          title: 'Dukungan Bahasa Indonesia & Inggris',
          description:
            'Arsitektur internasionalisasi terpusat di paket bersama untuk menjaga konsistensi teks di seluruh aplikasi.',
          status: 'Tersedia di fondasi',
        },
      ],
      ctaHeading: 'Ingin memeriksa ketersediaan installer Windows?',
      ctaDescription:
        'Lihat status rilis terbaru dan tautan resmi GitHub Releases melalui halaman unduhan.',
      ctaPrimary: 'Ke Halaman Unduhan',
      ctaSecondary: 'Baca Dokumentasi',
    },
    docs: {
      heading: 'Dokumentasi Streamora',
      intro:
        'Panduan awal mengenai konsep, ruang lingkup, dan persiapan penggunaan Streamora.',
      sidebarTitle: 'Daftar Bagian',
      tocTitle: 'Pada Halaman Ini',
      mobileSectionLabel: 'Pilih bagian dokumentasi',
      preliminaryBadge: 'Dokumentasi Awal',
      preliminaryNotice:
        'Sebagian konten dokumentasi ini bersifat sementara (preliminary) karena aplikasi desktop Streamora masih dalam tahap pengembangan dan belum memiliki rilis publik.',
      sections: {
        introduction: {
          navLabel: 'Pendahuluan',
          title: '1. Pendahuluan',
          paragraphs: [
            'Selamat datang di dokumentasi resmi Streamora. Dokumentasi ini disusun untuk memberikan gambaran yang jelas mengenai tujuan proyek, status pengembangan saat ini, serta persiapan awal bagi calon pengguna.',
            'Karena Streamora dikembangkan secara bertahap dan terbuka melalui GitHub, setiap bagian yang bergantung pada rilis desktop diberi label sementara hingga fitur terkait selesai diimplementasikan dan diuji.',
          ],
        },
        whatIsStreamora: {
          navLabel: 'Apa itu Streamora?',
          title: '2. Apa itu Streamora?',
          paragraphs: [
            'Streamora adalah proyek aplikasi streaming overlay ringan untuk sistem operasi Windows 10 dan Windows 11. Proyek ini dibangun dengan pendekatan minimalis agar mudah digunakan tanpa antarmuka yang penuh dekorasi berlebihan.',
            'Situs web dan aplikasi desktop Streamora berbagi sistem desain, tipe data, dan dukungan bahasa yang sama dalam satu repositori monorepo.',
          ],
          principlesTitle: 'Fokus utama pengembangan',
          principles: [
            'Pengalaman antarmuka yang bersih, teratur, dan mudah dipahami pengguna baru.',
            'Arsitektur desktop berbasis Rust dan Tauri 2 untuk efisiensi sumber daya.',
            'Dukungan Mode Gelap, Mode Terang, Bahasa Indonesia, dan Bahasa Inggris.',
          ],
        },
        systemRequirements: {
          navLabel: 'Persyaratan Sistem',
          title: '3. Persyaratan Sistem',
          statusNote: 'Sementara — spesifikasi perangkat keras rinci belum diverifikasi.',
          intro:
            'Berikut adalah target lingkungan sistem yang direncanakan untuk aplikasi desktop Streamora:',
          items: [
            {
              label: 'Sistem Operasi',
              value: 'Windows 10 atau Windows 11 (target utama proyek)',
            },
            {
              label: 'Runtime Antarmuka',
              value: 'Microsoft Edge WebView2 Runtime (umumnya sudah tersedia di Windows 10/11 modern)',
            },
            {
              label: 'Spesifikasi CPU, RAM, & Penyimpanan',
              value: 'Akan diumumkan setelah rilis desktop pertama selesai diukur secara langsung',
            },
          ],
          caveat:
            'Kami tidak mencantumkan angka minimum RAM, CPU, atau ruang disk sebelum hasil pengujian nyata pada build rilis tersedia.',
        },
        installationGuide: {
          navLabel: 'Panduan Instalasi',
          title: '4. Panduan Instalasi',
          statusNote: 'Sementara — installer Windows belum dirilis.',
          intro:
            'Saat rilis publik pertama tersedia, installer Windows resmi akan didistribusikan melalui GitHub Releases Streamora. Alur instalasi yang direncanakan adalah sebagai berikut:',
          steps: [
            'Buka halaman Unduh di situs ini atau kunjungi langsung halaman GitHub Releases resmi Streamora.',
            'Unduh paket installer Windows resmi dari rilis terbaru yang telah ditandai stabil.',
            'Jalankan installer dan ikuti petunjuk pemasangan standar di Windows 10 atau Windows 11.',
            'Buka Streamora dari Start Menu setelah proses pemasangan selesai.',
          ],
          releasesLinkLabel: 'Lihat halaman GitHub Releases Streamora',
        },
        gettingStarted: {
          navLabel: 'Memulai',
          title: '5. Memulai',
          statusNote: 'Sementara — antarmuka desktop belum diimplementasikan.',
          intro:
            'Panduan langkah awal ini akan diperbarui secara rinci ketika dashboard desktop dan sistem overlay selesai dibangun. Secara garis besar, alur awal yang direncanakan meliputi:',
          steps: [
            'Memilih bahasa antarmuka (Bahasa Indonesia atau English) dan tema tampilan (Gelap atau Terang).',
            'Menyiapkan tata letak overlay dasar sesuai kebutuhan siaran.',
            'Menghubungkan alur kerja overlay ke perangkat lunak siaran setelah dukungan integrasi tersedia.',
          ],
        },
        faq: {
          navLabel: 'Pertanyaan Umum (FAQ)',
          title: '6. Pertanyaan Umum (FAQ)',
          items: [
            {
              question: 'Apakah Streamora sudah bisa diunduh sekarang?',
              answer:
                'Belum. Streamora masih berada pada tahap pengembangan awal dan belum memiliki rilis installer publik. Anda dapat memantau pembaruan di halaman GitHub Releases resmi.',
            },
            {
              question: 'Sistem operasi apa yang didukung oleh Streamora?',
              answer:
                'Streamora ditargetkan khusus untuk Windows 10 dan Windows 11.',
            },
            {
              question: 'Apakah Streamora sudah terintegrasi dengan OBS Studio?',
              answer:
                'Belum. Kompatibilitas dengan OBS Studio masih berupa konsep dan rincian teknis integrasinya akan ditentukan pada fase implementasi mendatang.',
            },
            {
              question: 'Di mana saya bisa melihat kode sumber Streamora?',
              answer:
                'Seluruh kode sumber proyek tersedia secara terbuka di repositori GitHub resmi https://github.com/aaaaser/streamora.',
            },
          ],
        },
      },
    },
    download: {
      heading: 'Unduh Streamora',
      intro:
        'Streamora adalah aplikasi streaming overlay ringan yang sedang dikembangkan untuk Windows 10 dan Windows 11. Paket installer resmi akan tersedia melalui GitHub Releases.',
      compatibilityTitle: 'Informasi Kompatibilitas',
      compatibilityItems: [
        {
          label: 'Platform Target',
          value: 'Windows 10 dan Windows 11',
        },
        {
          label: 'Distribusi Resmi',
          value: 'GitHub Releases (paket installer Windows direncanakan)',
        },
        {
          label: 'Status Saat Ini',
          value: 'Dalam pengembangan — belum ada rilis publik',
        },
      ],
      latestVersionTitle: 'Versi Terbaru',
      statusBadge: 'Segera Hadir',
      comingSoonTitle: 'Rilis Windows pertama belum dipublikasikan',
      comingSoonDescription:
        'Belum ada file installer yang tersedia untuk diunduh saat ini. Tombol unduhan langsung akan diaktifkan segera setelah rilis perdana diterbitkan di GitHub Releases.',
      installerButtonLabel: 'Unduh Installer Windows (Segera Hadir)',
      installerTooltip:
        'Installer belum tersedia karena rilis perdana belum dipublikasikan.',
      releasesButtonLabel: 'Buka GitHub Releases',
      repoLinkLabel: 'Lihat kode sumber di GitHub',
      releaseNotesTitle: 'Catatan Rilis',
      releaseNotesEmptyTitle: 'Belum ada catatan rilis',
      releaseNotesEmptyDescription:
        'Daftar perubahan versi, rincian pembaruan, dan catatan kompatibilitas akan ditampilkan di sini setelah versi publik pertama dirilis melalui GitHub Releases.',
      installationInfoTitle: 'Informasi Instalasi',
      installationInfoIntro:
        'Sebagai persiapan ketika installer resmi tersedia, perhatikan hal berikut:',
      installationInfoItems: [
        'Unduh installer hanya dari halaman resmi GitHub Releases Streamora.',
        'Pastikan perangkat Anda menjalankan Windows 10 atau Windows 11 dengan pembaruan WebView2 yang aktif.',
        'Panduan langkah demi langkah dan verifikasi paket akan diperbarui di halaman Dokumentasi saat rilis pertama diterbitkan.',
      ],
    },
    notFound: {
      code: '404',
      title: 'Halaman tidak ditemukan',
      description:
        'Tautan yang Anda buka tidak tersedia atau telah dipindahkan. Silakan kembali ke beranda atau buka dokumentasi Streamora.',
      homeCta: 'Kembali ke Beranda',
      docsCta: 'Buka Dokumentasi',
    },
  },
  desktop: {
    nav: {
      dashboard: 'Dasbor',
      overlay: 'Overlay',
      platforms: 'Platform',
      appearance: 'Tampilan',
      settings: 'Pengaturan',
      sidebarLabel: 'Navigasi aplikasi desktop',
      collapseSidebar: 'Ciutkan bilah samping',
      expandSidebar: 'Perluas bilah samping',
      openMenu: 'Buka navigasi',
      closeMenu: 'Tutup navigasi',
    },
    header: {
      statusLabel: 'Status aplikasi',
      statusReady: 'Mode Antarmuka',
      statusDesktopRuntime: 'Runtime Desktop',
      statusBrowserMode: 'Mode Browser',
      languageLabel: 'Pilih bahasa',
      switchToId: 'Gunakan Bahasa Indonesia',
      switchToEn: 'Gunakan Bahasa Inggris',
    },
    status: {
      notConnected: 'Belum Terhubung',
      notConfigured: 'Belum Dikonfigurasi',
      comingSoon: 'Segera Hadir',
      inactive: 'Nonaktif',
      draft: 'Draf',
      underEvaluation: 'Dalam Evaluasi',
    },
    dashboard: {
      title: 'Dasbor',
      description:
        'Ringkasan status aplikasi desktop, integrasi platform, dan pengelolaan overlay Streamora.',
      welcomeTitle: 'Selamat datang di Streamora',
      welcomeBody:
        'Kelola preferensi tampilan, bahasa, dan persiapan integrasi platform siaran Anda dari satu ruang kerja desktop yang ringkas.',
      appStatusTitle: 'Status Aplikasi',
      appStatusBadge: 'Pratinjau Antarmuka',
      appStatusDescription:
        'Antarmuka desktop siap digunakan. Modul koneksi platform dan mesin render overlay akan ditambahkan pada fase pengembangan berikutnya.',
      platformStatusHeading: 'Status Koneksi Platform',
      obsCardTitle: 'OBS Studio',
      obsCardDescription:
        'Integrasi belum dikonfigurasi. Pengaturan koneksi OBS Studio akan tersedia pada fase integrasi berikutnya.',
      tiktokCardTitle: 'TikTok LIVE Studio',
      tiktokCardDescription:
        'Ketersediaan integrasi sedang dalam evaluasi teknis. Belum ada koneksi aktif.',
      overlaySummaryTitle: 'Ringkasan Overlay',
      overlaySummaryCountLabel: 'Overlay tersimpan',
      overlaySummaryDescription:
        'Belum ada overlay yang dibuat. Daftar dan editor overlay akan aktif setelah modul overlay diimplementasikan.',
      recentActivityTitle: 'Aktivitas Terbaru',
      recentActivityEmptyTitle: 'Belum ada aktivitas',
      recentActivityEmptyDescription:
        'Riwayat perubahan overlay dan status koneksi platform akan muncul di sini setelah fitur terkait aktif.',
      quickActionsTitle: 'Navigasi Cepat',
      quickActionOverlay: 'Buka Overlay',
      quickActionPlatforms: 'Kelola Platform',
      quickActionAppearance: 'Atur Tampilan',
      quickActionSettings: 'Pengaturan',
      managePlatformsAction: 'Lihat halaman Platform',
      backend: {
        title: 'Status Aplikasi & Backend',
        subtitle:
          'Informasi sistem dan kesiapan runtime lokal dari backend Rust Tauri.',
        badgeLoading: 'Memuat...',
        badgeReady: 'Backend Siap',
        badgeNotReady: 'Belum Siap',
        badgeError: 'Gagal Terhubung',
        badgeBrowserMode: 'Mode Browser',
        loadingMessage:
          'Mengambil informasi aplikasi dan memeriksa kesiapan backend desktop...',
        readyDescription:
          'Backend desktop Rust Tauri aktif dan merespons perintah sistem dengan normal.',
        notReadyDescription:
          'Backend merespons tetapi melaporkan status kesiapan belum aktif.',
        errorTitle: 'Gagal memuat data dari backend desktop',
        errorDescription:
          'Terjadi kendala saat memanggil perintah backend Rust. Anda dapat mencoba memuat ulang status.',
        browserModeTitle: 'Berjalan dalam Mode Browser',
        browserModeDescription:
          'Aplikasi sedang dibuka di browser biasa di luar runtime Tauri Desktop, sehingga perintah backend Rust tidak dipanggil.',
        browserModeHint:
          'Jalankan melalui aplikasi desktop Streamora (Tauri) untuk membaca versi paket, sistem operasi, arsitektur, dan status backend secara langsung.',
        retryAction: 'Coba Lagi',
        refreshAction: 'Muat Ulang',
        appNameLabel: 'Nama Aplikasi',
        appVersionLabel: 'Versi Aplikasi',
        osLabel: 'Sistem Operasi',
        archLabel: 'Arsitektur',
        readinessLabel: 'Kesiapan Backend',
        readinessReady: 'Siap',
        readinessNotReady: 'Belum Siap',
        environmentLabel: 'Lingkungan Runtime',
      },
    },
    overlay: {
      title: 'Overlay',
      description:
        'Daftar dan struktur pengelolaan overlay siaran Anda di Windows.',
      createButton: 'Buat Overlay',
      listHeading: 'Daftar Overlay',
      countSuffix: 'item',
      emptyTitle: 'Belum ada overlay yang dibuat',
      emptyDescription:
        'Saat modul overlay tersedia, Anda dapat membuat, mengatur visibilitas, dan mengelola berbagai jenis overlay di sini.',
      emptyAction: 'Buat Overlay',
      editAction: 'Ubah',
      deleteAction: 'Hapus',
      actionPlaceholderTooltip:
        'Aksi ini masih berupa penampung antarmuka dan akan aktif pada fase berikutnya.',
      modalTitle: 'Pembuatan Overlay Belum Tersedia',
      modalDescription: 'Tahap implementasi antarmuka desktop (Fase 4)',
      modalBody:
        'Tombol ini merupakan bagian dari fondasi antarmuka pengelolaan overlay. Pembuatan, penyimpanan, dan rendering overlay belum diimplementasikan pada fase ini.',
      modalClose: 'Mengerti',
      typeGeneric: 'Overlay Standar',
    },
    platforms: {
      title: 'Platform',
      description:
        'Kelola persiapan integrasi perangkat lunak siaran secara terpisah dan modular.',
      noticeBadge: 'Status Ilustratif',
      noticeText:
        'Koneksi langsung ke perangkat lunak siaran belum diimplementasikan. Setiap modul platform dipisahkan agar dapat dikembangkan secara independen.',
      obs: {
        name: 'OBS Studio',
        subtitle: 'Integrasi perangkat lunak siaran lokal (direncanakan)',
        configureAction: 'Konfigurasi',
        infoHeading: 'Informasi Koneksi',
        infoPlaceholder:
          'Detail pengaturan koneksi OBS Studio belum tersedia pada fase antarmuka ini. Tidak ada koneksi aktif yang berjalan.',
        modalTitle: 'Konfigurasi OBS Studio',
        modalDescription: 'Penampung konfigurasi — belum diimplementasikan',
        modalBody:
          'Integrasi OBS Studio belum diaktifkan pada fase ini. Pengaturan koneksi resmi akan ditambahkan setelah lapisan komunikasi desktop diimplementasikan.',
        modalClose: 'Tutup',
      },
      tiktok: {
        name: 'TikTok LIVE Studio',
        subtitle: 'Integrasi platform terpisah (sedang dievaluasi)',
        configureAction: 'Konfigurasi',
        configureTooltip:
          'Konfigurasi belum tersedia karena metode integrasi TikTok LIVE Studio masih dalam evaluasi.',
        availabilityHeading: 'Ketersediaan Integrasi',
        availabilityBody:
          'Dukungan TikTok LIVE Studio tidak mengasumsikan API atau WebSocket yang sama dengan OBS Studio. Kelayakan dan metode integrasi resmi masih dalam tahap evaluasi.',
        evaluationNote:
          'Status saat ini: Dalam Evaluasi — belum ada metode koneksi resmi yang diverifikasi.',
      },
    },
    appearance: {
      title: 'Tampilan',
      description:
        'Pilih tema Mode Gelap atau Mode Terang untuk aplikasi desktop Streamora.',
      themeHeading: 'Tema Antarmuka',
      themeDescription:
        'Preferensi tema disimpan secara lokal dan tidak akan ditimpa oleh tema sistem operasi setelah Anda memilih secara manual.',
      darkTitle: 'Mode Gelap',
      darkDescription:
        'Latar belakang charcoal-navy yang tenang untuk kenyamanan saat siaran di ruangan redup.',
      lightTitle: 'Mode Terang',
      lightDescription:
        'Permukaan netral lembut dengan kontras seimbang untuk lingkungan terang.',
      activeBadge: 'Aktif',
      selectAction: 'Pilih tema',
      resetToSystemAction: 'Ikuti tema sistem',
      systemPreferenceActive: 'Mengikuti preferensi tema sistem',
      previewHeading: 'Pratinjau Tema',
      previewDescription:
        'Pratinjau langsung komponen sistem desain Streamora pada tema yang sedang aktif.',
      previewSampleTitle: 'Kartu Pratinjau Komponen',
      previewSampleText:
        'Seluruh halaman menggunakan token warna dan tipografi yang sama dari paket @streamora/ui.',
      previewSampleBadge: 'Mode Aktif',
      previewPrimaryButton: 'Aksi Utama',
      previewSecondaryButton: 'Aksi Sekunder',
      previewInputLabel: 'Contoh Kolom Input',
      previewInputPlaceholder: 'Masukkan teks contoh',
    },
    settings: {
      title: 'Pengaturan',
      description:
        'Preferensi umum aplikasi, pengaturan bahasa, dan informasi aplikasi desktop Streamora.',
      generalTitle: 'Umum',
      generalDescription:
        'Informasi lingkungan eksekusi aplikasi desktop saat ini.',
      generalTargetLabel: 'Target Sistem Operasi',
      generalTargetValue: 'Windows 10 & Windows 11',
      generalRuntimeLabel: 'Lingkungan Runtime',
      generalRuntimeTauri: 'Tauri Desktop',
      generalRuntimeBrowser: 'Pratinjau Browser (Frontend Desktop)',
      languageTitle: 'Bahasa',
      languageDescription:
        'Ubah bahasa antarmuka aplikasi antara Bahasa Indonesia dan English.',
      languageSelectLabel: 'Bahasa Antarmuka',
      languageOptionId: 'Bahasa Indonesia',
      languageOptionEn: 'English',
      appearanceShortcutTitle: 'Pintasan Tampilan',
      appearanceShortcutDescription:
        'Sesuaikan tema Mode Gelap dan Mode Terang melalui halaman Tampilan.',
      appearanceShortcutCurrentLabel: 'Tema aktif saat ini',
      appearanceShortcutAction: 'Buka Pengaturan Tampilan',
      appInfoTitle: 'Informasi Aplikasi',
      appInfoDescription:
        'Identitas dasar proyek dan status versi aplikasi desktop.',
      appNameLabel: 'Nama Aplikasi',
      versionLabel: 'Versi Aplikasi',
      versionPlaceholder: 'Belum dirilis (versi ditentukan saat rilis resmi)',
      repositoryLabel: 'Repositori Kode Sumber',
      repositoryLinkText: 'github.com/aaaaser/streamora',
    },
  },
};
