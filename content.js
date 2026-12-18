/* Presentasi PAB-1 dengan alur dari kebutuhan ke keputusan. */
window.PAB = {
  "team": [
    {
      "name": "Bagus Suhariadi",
      "nim": "101072400087",
      "initials": "BS",
      "part": "Pembuka, overview & charter",
      "slides": "01–03"
    },
    {
      "name": "Alonso Elmoriza Avatara",
      "nim": "101072400017",
      "initials": "AE",
      "part": "Jadwal & anggaran",
      "slides": "04–05"
    },
    {
      "name": "Prana Wildan Fauzan",
      "nim": "101072400095",
      "initials": "PW",
      "part": "Kelayakan & sumber daya",
      "slides": "06–07"
    },
    {
      "name": "Farhan Taufik Qurrohim",
      "nim": "101072400111",
      "initials": "FT",
      "part": "Risiko, pengendalian & kesimpulan",
      "slides": "08–10"
    }
  ],
  "chapters": [
    {
      "label": "Proyek & overview",
      "range": "01–02",
      "start": 0,
      "end": 1,
      "icon": "spark"
    },
    {
      "label": "Menetapkan solusi",
      "range": "03",
      "start": 2,
      "end": 2,
      "icon": "target"
    },
    {
      "label": "Jadwal & pendanaan",
      "range": "04–05",
      "start": 3,
      "end": 4,
      "icon": "chart"
    },
    {
      "label": "Kelayakan & orang",
      "range": "06–07",
      "start": 5,
      "end": 6,
      "icon": "people"
    },
    {
      "label": "Gangguan & bukti",
      "range": "08–09",
      "start": 7,
      "end": 8,
      "icon": "shield"
    },
    {
      "label": "Keputusan akhir",
      "range": "10",
      "start": 9,
      "end": 9,
      "icon": "flag"
    }
  ],
  "slides": [
    {
      "id": "cover",
      "title": "PORTS–Pike Technology Campus",
      "short": "PAB-1: proyek dan tantangannya",
      "tag": "OPENING · RENCANA PROYEK TERINTEGRASI",
      "source": "Ringkasan Eksekutif",
      "duration": "30 detik · 0:00–0:30",
      "notes": [
        "Selamat pagi/siang. Kami dari Kelompok 2 — Bagus, Alonso, Prana, dan Farhan — akan mempresentasikan rencana proyek terintegrasi PAB-1 di PORTS–Pike Technology Campus, Piketon, Ohio.",
        "Di dunia nyata, kawasan eks-DOE PORTS seluas 3.777 acre ini baru saja groundbreaking Maret 2026 untuk ekosistem AI hingga 10 GW bersama SoftBank/SB Energy, OpenAI, NVIDIA, dan AEP Ohio dengan target operasi awal 2028–2029. Dalam studi kasus ini, kami memodelkan PAB-1 sebagai blok pilot modular 500 kW IT dalam 24 minggu (W24 / 18 Juni 2027) sebelum replikasi skala penuh.",
        "Presentasi ini mengalir dari Executive Summary, Golden Slide solusi 4 sistem, jadwal & biaya, hingga risiko, pengendalian, dan keputusan akhir dalam disiplin waktu 10 menit."
      ],
      "cue": "Perkenalkan Kelompok 2, sebut konteks nyata Groundbreaking PORTS Maret 2026 (ekosistem AI 10 GW), lalu kunci angka pilot PAB-1: 500 kW IT, 24 Minggu, USD 4,704 Juta, dan PUE <= 1,25.",
      "glossary": [
        ["PAB-1", "Nama proyek pilot data hall modular 500 kW IT di PORTS–Pike Technology Campus."],
        ["W / W24", "W = Week (Minggu ke-). W24 = Minggu ke-24, target baseline serah terima (18 Jun 2027)."],
        ["kW IT", "Daya listrik murni untuk perangkat IT (4 rak x 125 kW = 500 kW IT)."],
        ["PUE <= 1,25", "Power Usage Effectiveness = Total daya fasilitas / Daya IT (maks. ±625 kW fasilitas)."],
        ["N+1", "Redundansi: 1 unit cadangan aktif di atas kebutuhan minimum."]
      ],
      "hook": "Bagaimana menyiapkan pilot 500 kW dalam 24 minggu?",
      "bridge": "Kita mulai dari persoalan yang harus diselesaikan."
    },
    {
      "id": "overview",
      "title": "Bagaimana 500 kW siap dalam 24 minggu?",
      "short": "Executive Summary: dari kebutuhan ke keputusan",
      "tag": "EXECUTIVE SUMMARY · BACKGROUND & KONTEKS",
      "source": "Ringkasan Eksekutif; panduan tugas besar",
      "duration": "90 detik · 0:30–2:00",
      "badge": "EXECUTIVE SUMMARY",
      "notes": [
        "Secara ringkas, proyek ini membangun blok pilot data hall modular 4 rak x 125 kilowatt di kawasan PORTS–Pike Technology Campus (di mana >350 acre lahan bersih eks-DOE sudah ditransfer ke SODI dan proyek utama 10 GW telah groundbreaking Maret 2026).",
        "Di kartu kiri terlihat Executive Summary-nya: durasi 24 minggu, investasi awal 4,704 juta dolar atau sekitar Rp77,62 miliar, NPV positif 423,1 ribu dolar, IRR 11,99 persen, balik modal 5,73 tahun, dengan rekomendasi awal Conditional GO atau lanjut bersyarat.",
        "Lima deliverable tugas besar terhubung dari atas ke bawah pada daftar di kanan: 01 Project Charter (apa & lingkup), 02 WBS & Gantt 24 minggu (kapan), 03 Anggaran & Kelayakan (berapa & layakkah), 04 Sumber Daya & RACI (siapa), dan 05 Risk Matrix & Kendali (risiko & bukti uji)."
      ],
      "cue": "Sorot strip Executive Review di kartu gelap (NPV, IRR, PBP, Conditional GO), lalu urutkan 01–05 di kanan. Tekan G untuk daftar slide.",
      "glossary": [
        ["W17 / W24", "W17 = Minggu ke-17 (titik temu kritis); W24 = Minggu ke-24 (serah terima baseline)."],
        ["B5", "Blok periode 4 mingguan ke-5 (W17–W20), saat puncak arus kas konstruksi terjadi."],
        ["NPV / IRR / PBP", "Net Present Value (+USD 423,1 rb) / Internal Rate of Return (11,99%) / Payback Period (5,73 th)."],
        ["Conditional GO", "Keputusan lanjut bersyarat: layak dijalankan jika prasyarat izin, daya, & kontrak terpenuhi."],
        ["RACI & EVM", "RACI = matriks peran; EVM = Earned Value Management (pengendalian jadwal & biaya)."]
      ],
      "hook": "Yang harus selesai bersama: fasilitas, pendanaan, orang, dan bukti uji.",
      "bridge": "Pertama, tentukan fasilitas seperti apa yang benar-benar kita serahkan."
    },
    {
      "id": "charter",
      "title": "Empat sistem harus bekerja sebagai satu fasilitas.",
      "short": "Golden Slide: solusi 4 sistem & bukti penerimaan",
      "tag": "GOLDEN SLIDE · INTI & KEUNGGULAN SOLUSI",
      "source": "§1.1–1.4",
      "duration": "90 detik · 2:00–3:30",
      "badge": "GOLDEN SLIDE",
      "notes": [
        "Project Charter menetapkan target 500 kW IT, selesai pada W24 atau Minggu ke-24 (toleransi maksimal W26 / Minggu ke-26), investasi awal 4,704 juta dolar, dan target PUE desain maksimal 1,25.",
        "Di bawahnya ada empat sistem fasilitas yang wajib terintegrasi: Daya (switchgear, UPS N+1, PDU, genset 1.000 kVA), Pendingin Cair (CDU, loop pendingin, chiller, pompa N+1), Dua Rute Fiber dengan bukti jalur terpisah fisik, serta Pengawasan (BMS/DCIM, keamanan fisik, dan deteksi kebakaran). GPU dan server berada di luar lingkup.",
        "Di sisi kanan, Definition of Done atau bukti penerimaan mensyaratkan uji beban 100 persen selama 4 jam pada IST, redundansi N+1 terverifikasi, serta izin dan dokumen as-built lengkap. Pelaksanaannya dikawal tiga gerbang persetujuan: G1 di W1, G2 di W11, dan G3 di W20, di bawah otorisasi Sponsor, Project Leader, dan PM."
      ],
      "cue": "Jelaskan 4 sistem terintegrasi, Definition of Done, batas luar lingkup, Gate G1–G3, dan blok otorisasi Sponsor/Leader/PM.",
      "glossary": [
        ["W1 / W11 / W20", "W = Week (Minggu ke-). W1 = kick-off, W11 = desain final, W20 = instalasi selesai."],
        ["W24 / Tol. W26", "W24 = target serah terima (18 Jun 2027); W26 = batas toleransi maks. +2 minggu (2 Jul 2027)."],
        ["G1 / G2 / G3", "Stage-Gate (gerbang keputusan formal) untuk persetujuan Charter, Desain, dan kesiapan SAT."],
        ["ME / NW", "Lead Engineer M&E (mekanikal-elektrikal) / Network & IT Engineer."],
        ["V3 / V4", "V3 = Pemasok M&E (daya & pendingin); V4 = Vendor Fiber (dua rute konektivitas)."],
        ["CDU / BMS / DCIM", "Coolant Distribution Unit / Building Management System / Data Center Infra Management."],
        ["DoD", "Definition of Done — syarat bukti agar fasilitas sah diterima."]
      ],
      "hook": "Satu sistem belum siap, fasilitas belum siap diterima.",
      "bridge": "Setelah hasilnya jelas, kita susun urutan agar semua sistem siap tepat waktu."
    },
    {
      "id": "schedule",
      "title": "Semua cabang harus bertemu di W17.",
      "short": "Perjalanan 24 minggu dan jalur kritis",
      "tag": "02 / GOLDEN PHASE · JADWAL 24 MINGGU",
      "source": "§2.1–2.7",
      "duration": "75 detik · 3:30–4:45",
      "notes": [
        "Gantt chart ini memetakan 11 kelompok aktivitas dari W1 atau Minggu ke-1 sampai W24 atau Minggu ke-24. Batang berwarna terakota menandai jalur kritis dengan nol float — artinya jika terlambat satu minggu, tanggal serah terima langsung bergeser satu minggu.",
        "Pada W1 sampai W9 kita menyelesaikan Charter, survei, pembekuan Basis of Design (BoD) dan antarmuka di W7, lalu penerbitan PO M&E dan award kontrak di W9. Setelah itu dua cabang kritis berjalan paralel dari W10 sampai akhir W17: fabrikasi peralatan M&E oleh V3 selama delapan minggu, serta fabrikasi dan pemasangan modul prefab oleh V1.",
        "Keduanya wajib bertemu di titik konvergensi akhir W17. Baru sesudah itu instalasi fasilitas berjalan di W18–W20, SAT di W21–W22, IST di W23, dan serah terima di W24 (18 Juni 2027) dengan cadangan toleransi dua minggu hingga W26."
      ],
      "cue": "Sorot jalur kritis terakota dan titik temu akhir W17. Jika dosen tanya rincian WBS, klik 'Pohon WBS & Dictionary' atau tekan Q.",
      "glossary": [
        ["W1–W24", "Week (Minggu ke-1 sampai Minggu ke-24); durasi baseline 24 minggu."],
        ["W17", "Minggu ke-17: titik temu kritis tempat modul V1 & peralatan M&E V3 harus siap bersamaan."],
        ["W26", "Minggu ke-26: batas toleransi serah terima (+2 minggu dari W24 via persetujuan)."],
        ["Float (Nol Float)", "Cadangan waktu geser. Nol float = jalur kritis (tidak boleh telat)."],
        ["BoD", "Basis of Design — dokumen patokan spesifikasi awal yang dibekukan pada W7."],
        ["PO", "Purchase Order — surat pemesanan resmi (PO M&E V3 terbit di W9)."],
        ["V1 / V3", "V1 = Kontraktor EPC (tapak, modul, instalasi); V3 = Pemasok peralatan M&E."],
        ["WBS", "Work Breakdown Structure — rincian paket kerja (buka tombol Pohon WBS & Dictionary)."]
      ],
      "hook": "Mengapa pekerjaan paralel tetap memiliki satu titik tunggu?",
      "bridge": "Ketika urutan pekerjaan sudah terlihat, kapan dan untuk apa uang harus tersedia?"
    },
    {
      "id": "budget",
      "title": "Uang harus mengikuti urutan pekerjaan.",
      "short": "Alur biaya, cadangan, dan pendanaan",
      "tag": "03 / GOLDEN PHASE · ALOKASI BIAYA & TCO",
      "source": "§3.1–3.4, §3.8–3.9",
      "duration": "75 detik · 4:45–6:00",
      "notes": [
        "Total investasi awal sebesar 4,704 juta dolar atau sekitar Rp77,62 miliar terbagi ke tiga pos: CAPEX langsung 3,860 juta dolar atau 82,1 persen untuk membangun fisik fasilitas, OPEX proyek selama 24 minggu sebesar 458 ribu dolar atau 9,7 persen, dan kontingensi 10 persen sebesar 386 ribu dolar sebagai dana cadangan.",
        "Di sebelah kanan terlihat delapan paket CAPEX langsung. Tiga paket terbesar — modul prefab, peralatan daya, dan pendinginan cair — menyerap 69,9 persen CAPEX langsung, sehingga kontrak dan progres vendornya wajib dikawal ketat.",
        "Soal waktu pencairan dana: puncak arus kas terjadi pada B5, yaitu blok 4-mingguan ke-5 dari W17 sampai W20, sebesar 1,4936 juta dolar atau 34,6 persen biaya proyek sebelum kontingensi. Jika dihitung sampai masa operasi 10 tahun, Total Cost of Ownership atau TCO proyek mencapai 9,184 juta dolar. Rincian TCO dan grafik arus kas B1–B6 bisa dibuka lewat tombol di bawah callout."
      ],
      "cue": "Hubungkan Top 3 CAPEX (69,9%) ke puncak kas B5 (W17–W20) dan TCO 10-Th (USD 9,184 jt). Klik 'Detail TCO & Arus Kas B1–B6' atau tekan Q bila ditanya.",
      "glossary": [
        ["CAPEX", "Capital Expenditure — belanja modal membangun aset fisik (USD 3.860 rb)."],
        ["OPEX Proyek", "Biaya operasional pelaksanaan proyek selama 24 minggu (tim internal, izin, HSE = USD 458 rb)."],
        ["Kontingensi 10%", "Dana cadangan risiko sebesar USD 386 rb (10% CAPEX langsung; cair lewat approval)."],
        ["TCO 10-Th", "Total Cost of Ownership 10 tahun = USD 9,184 jt (Investasi 4,704 jt + OPEX ops 4,3 jt + Reinv. 0,18 jt)."],
        ["B1–B6", "6 Blok periode @ 4 minggu (bukan bulan kalender): B1=W1–4 ... B5=W17–20 ... B6=W21–24."]
      ],
      "hook": "Anggaran total cukup belum berarti dana tersedia saat dibutuhkan.",
      "bridge": "Biaya membangun sudah dihitung. Apakah operasi fasilitas dapat mengembalikannya?"
    },
    {
      "id": "finance",
      "title": "Layak pada dasar. Bagaimana jika asumsi berubah?",
      "short": "Dari pendapatan ke keputusan investasi",
      "tag": "04 / SOLUTION & IMPACT · KELAYAKAN FINANSIAL",
      "source": "§3.5–3.7, §3.10",
      "duration": "60 detik · 6:00–7:00",
      "notes": [
        "Dengan kapasitas 500 kilowatt dan tarif 220 dolar per kilowatt per bulan, pendapatan penuh mencapai 1,32 juta dolar per tahun. Tahun pertama memakai utilisasi 80 persen, OPEX operasi 430 ribu dolar per tahun, serta reinvestasi tahun ke-6 sebesar 180 ribu dolar.",
        "Pada horizon 10 tahun dan tingkat diskonto 10 persen, proyek menghasilkan NPV dasar positif 423 ribu dolar, IRR 11,99 persen, ROI kumulatif 10 tahun sebesar 79,76 persen, dan simple payback 5,73 tahun — modal pulih pada tahun ke-6 seperti terlihat di grafik.",
        "Namun pada tabel uji sensitivitas di kanan, kelayakan ini tipis. Jika pendapatan turun 5 persen saja, NPV menyusut ke positif 29,5 ribu dolar. Jika pendapatan turun 5 persen bersamaan dengan kenaikan CAPEX 5 persen, NPV berbalik negatif minus 182,8 ribu dolar. Karena itu kontrak tenant dan harga vendor wajib divalidasi sebelum komitmen besar. Klik 'Rumus & Tabel Th 0–10' untuk menunjukkan perhitungan lengkap atau simulasi slider."
      ],
      "cue": "Bacakan 4 KPI (NPV, IRR, ROI, PBP) dan 3 baris skenario sensitivitas. Tekan Q (atau klik 'Rumus & Tabel Th 0–10') untuk demo rumus & slider.",
      "glossary": [
        ["T0–T10", "Tahun ke-0 (investasi awal −4.704 rb) sampai Tahun ke-10 operasi."],
        ["NPV (10%)", "Net Present Value pada diskonto 10%: +USD 423,1 rb (>0 berarti layak)."],
        ["IRR", "Internal Rate of Return = 11,99% (lebih tinggi dari diskonto 10%)."],
        ["ROI 10-Th", "Return on Investment kumulatif 10 tahun = (8.456 − 4.704) / 4.704 = 79,76%."],
        ["Payback (PBP)", "Simple Payback Period = 5 + 518/710 = 5,73 tahun (pulih di Tahun ke-6)."],
        ["Pass-through", "Biaya listrik ditagihkan langsung ke tenant (tidak membebani OPEX)."]
      ],
      "hook": "NPV positif harus dibaca bersama ketahanan terhadap perubahan.",
      "bridge": "Rencana yang layak masih membutuhkan orang yang tepat untuk menjalankannya."
    },
    {
      "id": "resources",
      "title": "Siapa mengubah rencana menjadi hasil?",
      "short": "Alur tanggung jawab tim dan vendor",
      "tag": "05 / SOLUTION & IMPACT · TIM, VENDOR & RACI",
      "source": "§4–4.4; §3.3",
      "duration": "45 detik · 7:00–7:45",
      "notes": [
        "Organisasi pelaksanaan memodelkan enam fungsi internal dengan total beban 107 minggu-orang atau 258 ribu dolar — ini peran proyek dalam skenario, berbeda dari empat mahasiswa penyusun di Kelompok 2. Di sampingnya ada empat vendor eksternal (V1 sampai V4) yang memegang 97,7 persen CAPEX langsung.",
        "Pada matriks RACI di sebelah kanan, kami menerapkan prinsip satu akuntabilitas akhir atau satu huruf A per paket kerja, meskipun pelaksana atau R boleh lebih dari satu. Sponsor memegang A untuk Charter dan Serah Terima, ME memegang A untuk desain, fabrikasi M&E, instalasi daya/pendingin, dan SAT/IST, CM untuk pondasi dan modul, serta NW untuk jaringan dan BMS.",
        "Dari sisi beban kerja, puncak keterisian tim terjadi di periode B3 (W9 sampai W12) sebesar 91,7 persen atau 22 dari 24 minggu-orang. Untuk struktur organisasi lengkap, resource levelling W18–W20, dan rencana komunikasi, bisa dibuka lewat tombol 'Org Chart, Levelling & Comm Plan'."
      ],
      "cue": "Tunjukkan puncak beban B3 (91,7%), 4 vendor (V1–V4), dan aturan 1 A per baris RACI. Tekan Q untuk Org Chart & Communication Plan.",
      "glossary": [
        ["PM / ME / CM", "Project Manager / Lead Engineer M&E / Construction Manager."],
        ["NW / PC / HSE", "Network & IT Engineer / Procurement & Contracts / HSE & Permit Compliance."],
        ["SP", "Sponsor Proyek — pemberi persetujuan akhir (A) pada Charter & Serah Terima."],
        ["V1–V4", "V1 EPC (1,69 jt), V2 Konsultan (230 rb), V3 M&E (1,72 jt), V4 Fiber (130 rb)."],
        ["R / A / C / I", "Responsible (pelaksana) / Accountable (1 penanggung jawab akhir) / Consulted / Informed."],
        ["B3 (W9–W12)", "Blok 4-mingguan ke-3; puncak beban tim internal 91,7% (22/24 minggu-orang)."],
        ["Minggu-orang", "Satuan beban kerja: 1 orang bekerja penuh selama 1 minggu."]
      ],
      "hook": "Satu hasil punya satu A, meskipun pelaksananya lebih dari satu.",
      "bridge": "Tim dan tanggung jawab sudah ditetapkan. Sekarang kita uji ketika jadwal terganggu."
    },
    {
      "id": "risks",
      "title": "W17: bagaimana jika peralatan belum tiba?",
      "short": "Skenario gangguan dan keputusan tim",
      "tag": "06 / SOLUTION & IMPACT · RISK MATRIX 5×5",
      "source": "§2.7; §5.1–5.7",
      "duration": "45 detik · 7:45–8:30",
      "notes": [
        "Kami memetakan 15 risiko ke dalam Risk Matrix 5x5 berdasarkan Probabilitas dikali Dampak. Terdapat dua risiko kritis bernilai di atas 17, enam risiko tinggi, dan tujuh risiko sedang — delapan risiko teratas menyumbang 67,4 persen total skor risiko.",
        "Dua prioritas utama dengan skor maksimal 20 dari 25 adalah R01 Keterlambatan M&E yang dimiliki ME dan R02 Izin & akses tapak yang dimiliki HSE. Mitigasi kuncinya adalah mengunci slot pabrik sejak W9, pemantauan mingguan, serta melarang pekerjaan tanpa izin lengkap.",
        "Pada simulasi skenario keterlambatan: jika peralatan M&E terlambat satu minggu melewati target W17, instalasi bergeser ke W19 dan serah terima mundur dari W24 ke W25 — menyisakan hanya satu minggu cadangan menuju batas toleransi W26. Seluruh 15 risiko beserta filter level tersedia di tombol 'Full 15-Risk Register'."
      ],
      "cue": "Sorot 2 risiko kritis R01 & R02 (skor 20/25) dan dampak simulasi W17 -> W19 -> W25. Tekan Q untuk Full 15-Risk Register.",
      "glossary": [
        ["P x I", "Probabilitas (1–5) dikali Impact/Dampak (1–5) = Skor Risiko Inheren (maks. 25)."],
        ["R01 / R02", "2 risiko kritis skor 20/25: R01 Keterlambatan M&E (ME) & R02 Izin/Akses Tapak (HSE)."],
        ["W17 -> W19 -> W25", "Simulasi: jika M&E telat 1 minggu di W17, instalasi mulai W19 & serah terima ke W25."],
        ["W26", "Batas toleransi jadwal (+2 minggu); di W25 sisa cadangan tinggal 1 minggu."],
        ["Skor 67,4%", "8 risiko teratas (2 kritis + 6 tinggi) mencakup 67,4% dari total skor risiko."]
      ],
      "hook": "Ini simulasi dari laporan, bukan kejadian aktual.",
      "bridge": "Jadwal yang dipulihkan tetap harus melewati bukti mutu sebelum serah terima."
    },
    {
      "id": "control",
      "title": "Selesai dipasang belum cukup untuk diserahkan.",
      "short": "Alur pembuktian mutu dan pengendalian",
      "tag": "07 / CLOSING · KENDALI MUTU & EVM W16",
      "source": "§5.7–5.9; §2.7",
      "duration": "30 detik · 8:30–9:00",
      "notes": [
        "Fasilitas tidak langsung diserahkan setelah terpasang, melainkan harus lolos empat gerbang mutu berurutan: FAT di pabrik sebelum kirim, SAT per sistem pada W21–W22, IST plus uji beban penuh 100 persen selama 4 jam pada W23, hingga penutupan punch list kritis dan serah terima pada W24.",
        "Untuk pengendalian selama pelaksanaan, kami menjalankan simulasi Earned Value Management atau EVM pada W16 atau Minggu ke-16 dengan anggaran dasar BAC 4.318 ribu dolar. Hasilnya PV 2.100 ribu, EV 1.950 ribu, dan AC 2.080 ribu dolar — menghasilkan SPI 0,929 (tertinggal USD 150 rb) dan CPI 0,938 (over budget USD 130 rb), dengan proyeksi EAC 4.606 ribu dolar.",
        "Karena SPI dan CPI di bawah ambang 0,95, tim memicu evaluasi dan Change Control di kanan: PM hanya berwenang menyetujui perubahan maksimal 25 ribu dolar tanpa menggeser W24 atau mutu; perubahan melewati W24/W26 wajib persetujuan Sponsor atau CCB. Klik 'Rumus EVM & Action Plan' untuk detail rumus dan tindakan korektif."
      ],
      "cue": "Jelaskan urutan FAT-SAT-IST-Serah Terima, bar PV/EV/AC di kartu EVM W16, dan batas wewenang PM <= USD 25 rb. Tekan Q untuk rumus EVM.",
      "glossary": [
        ["FAT / SAT / IST", "Factory Acceptance Test (pabrik) / Site Acceptance Test (per sistem) / Integrated System Test (beban penuh 4 jam)."],
        ["EVM (W16)", "Earned Value Management — evaluasi kinerja jadwal & biaya pada simulasi Minggu ke-16."],
        ["BAC", "Budget at Completion — baseline biaya sebelum kontingensi (USD 4.318 rb)."],
        ["PV / EV / AC", "Planned Value (2.100) / Earned Value (1.950) / Actual Cost (2.080) dalam ribu USD."],
        ["SPI & SV", "Schedule Performance Index (EV/PV = 0,929 < 1 telat); Schedule Variance (EV−PV = −150 rb)."],
        ["CPI & CV", "Cost Performance Index (EV/AC = 0,938 < 1 boros); Cost Variance (EV−AC = −130 rb)."],
        ["EAC", "Estimate at Completion (BAC/CPI = USD 4.606 rb, proyeksi +287,9 rb di atas BAC)."],
        ["CCB", "Change Control Board — dewan/Sponsor pemberi persetujuan bila perubahan geser W24/W26."]
      ],
      "hook": "Tanggal selesai mengikuti hasil uji dan penerimaan yang dipersyaratkan.",
      "bridge": "Dengan bukti tersebut, kita kembali ke keputusan awal: layak dilanjutkan atau belum?"
    },
    {
      "id": "conclusion",
      "title": "Keputusan kami: lanjut dengan prasyarat jelas.",
      "short": "Kesimpulan, keputusan, dan diskusi",
      "tag": "08 / CLOSING · KEPUTUSAN & NEXT STEP",
      "source": "§6; §1.2; §3.7",
      "duration": "30 detik · 9:00–9:30 (+0:30 Q&A)",
      "notes": [
        "Menjawab pertanyaan pembuka, proyek pilot 500 kilowatt dalam 24 minggu hanya berhasil bila definisi sistem, dua cabang pengadaan, arus kas B5, akuntabilitas RACI, dan gerbang mutu dikunci dalam satu baseline terpadu.",
        "Rekomendasi kami dari Kelompok 2 adalah Lanjut Bersyarat (Conditional GO), dengan empat prasyarat sebelum komitmen besar: tapak dan izin tersedia, daya kampus dan slot produksi V3 terkonfirmasi, antarmuka dibekukan pada W7, serta tarif dan biaya tervalidasi.",
        "Selama eksekusi ada tiga fokus utama: 01 Lindungi titik temu W17, 02 Buktikan kesiapan di W24 melalui SAT, IST 100 persen beban 4 jam, dan dokumen lengkap, serta 03 Evaluasi replikasi hanya setelah kinerja aktual pilot PAB-1 terbukti. Terima kasih, kami dari Kelompok 2 siap masuk ke sesi diskusi dan tanya jawab."
      ],
      "cue": "Tutup dengan tegas sebagai Kelompok 2 (W17, W24, Replikasi). Saat dosen bertanya, tekan Q untuk Bank Bukti Q&A atau G untuk lompat ke slide.",
      "glossary": [
        ["W7 / W17 / W24", "W7 = Freeze antarmuka; W17 = Titik temu Modul V1 & M&E V3; W24 = Target serah terima."],
        ["Conditional GO", "Lanjut bersyarat — proyek berjalan jika seluruh prasyarat awal divalidasi."],
        ["Q / G / L / B", "Pintasan saat Q&A: Q = Bank Bukti, G = Daftar 10 slide, L = Laser, B = Blackout layar."]
      ],
      "hook": "Lindungi W17. Buktikan kesiapan W24. Replikasi setelah evaluasi.",
      "bridge": "Terima kasih. Mari berdiskusi tentang asumsi dan keputusan proyek ini."
    }
  ],
  "wbs": [
    {
      "id": "1",
      "title": "Inisiasi",
      "weeks": "W1–W3",
      "owner": "PM + V2",
      "description": "Charter, organisasi, dan kesiapan konsultan.",
      "items": [
        [
          "1.1",
          "Project charter",
          "W1"
        ],
        [
          "1.2",
          "Kick-off dan rencana manajemen",
          "W2"
        ],
        [
          "1.3",
          "Kontrak dan mobilisasi V2",
          "W2–W3"
        ]
      ]
    },
    {
      "id": "2",
      "title": "Desain & izin",
      "weeks": "W4–W13",
      "owner": "ME + HSE + V2",
      "description": "Bekukan antarmuka dan pastikan izin setiap aktivitas.",
      "items": [
        [
          "2.1",
          "Survei tapak",
          "W4–W5"
        ],
        [
          "2.2",
          "BoD dan desain konseptual",
          "W6–W7"
        ],
        [
          "2.3",
          "Desain detail",
          "W8–W11"
        ],
        [
          "2.4",
          "Izin pekerjaan awal",
          "W6–W8"
        ],
        [
          "2.5",
          "Izin bangunan, emisi, interkoneksi",
          "W8–W13"
        ]
      ]
    },
    {
      "id": "3",
      "title": "Pengadaan",
      "weeks": "W6–W17",
      "owner": "PC + ME + V3 + V4",
      "description": "Kontrak serta pasokan peralatan dan fiber.",
      "items": [
        [
          "3.1",
          "Tender EPC",
          "W6–W7"
        ],
        [
          "3.2",
          "Evaluasi dan award V1",
          "W8–W9"
        ],
        [
          "3.3",
          "Kontrak dan PO M&E",
          "W8–W9"
        ],
        [
          "3.4",
          "Fabrikasi dan kirim M&E",
          "W10–W17"
        ],
        [
          "3.5",
          "Kontrak fiber",
          "W8"
        ],
        [
          "3.6",
          "Jalur fiber dan terminasi",
          "W12–W17"
        ]
      ]
    },
    {
      "id": "4",
      "title": "Konstruksi",
      "weeks": "W10–W17",
      "owner": "CM + V1",
      "description": "Tapak, pondasi, fabrikasi, dan pemasangan modul.",
      "items": [
        [
          "4.1",
          "Mobilisasi dan persiapan tapak",
          "W10–W11"
        ],
        [
          "4.2",
          "Pondasi dan utilitas sipil",
          "W12–W14"
        ],
        [
          "4.3",
          "Fabrikasi modul prefab",
          "W10–W15"
        ],
        [
          "4.4",
          "Kirim dan pasang modul",
          "W16–W17"
        ]
      ]
    },
    {
      "id": "5",
      "title": "Instalasi",
      "weeks": "W18–W20",
      "owner": "ME + NW + V1 + V3 + V4",
      "description": "Sistem daya dan pendingin dipasang paralel.",
      "items": [
        [
          "5.1",
          "Instalasi daya",
          "W18–W20"
        ],
        [
          "5.2",
          "Instalasi pendingin cair",
          "W18–W20"
        ],
        [
          "5.3",
          "Jaringan, keamanan, dan BMS",
          "W18–W19"
        ]
      ]
    },
    {
      "id": "6",
      "title": "Pengujian",
      "weeks": "W21–W23",
      "owner": "ME + CM + V2 + HSE",
      "description": "Bukti sistem bekerja sendiri dan terintegrasi.",
      "items": [
        [
          "6.1",
          "SAT per sistem",
          "W21–W22"
        ],
        [
          "6.2",
          "IST dan load bank",
          "W23"
        ],
        [
          "6.3",
          "Punch list dan inspeksi akhir",
          "W23"
        ]
      ]
    },
    {
      "id": "7",
      "title": "Serah terima",
      "weeks": "W24",
      "owner": "PM + Sponsor + V2",
      "description": "Dokumen, pelatihan, audit, dan penutupan.",
      "items": [
        [
          "7.1",
          "As-built, pelatihan, serah terima",
          "W24"
        ],
        [
          "7.2",
          "Audit dan lessons learned",
          "W24"
        ]
      ]
    }
  ],
  "gantt": [
    {
      "label": "Charter & konsultan",
      "start": 1,
      "end": 3,
      "critical": true,
      "detail": "1.1 dan 1.3 memiliki float 0. Kick-off 1.2 memiliki float 1 minggu."
    },
    {
      "label": "Survei & BoD",
      "start": 4,
      "end": 7,
      "critical": true,
      "detail": "Survei W4–W5, BoD W6–W7. Antarmuka harus dibekukan akhir W7."
    },
    {
      "label": "Desain detail & izin",
      "start": 6,
      "end": 13,
      "critical": false,
      "detail": "Desain detail W8–W11. Izin awal W6–W8; izin tambahan W8–W13. Izin pondasi wajib siap sebelum pekerjaan W12."
    },
    {
      "label": "Tender & kontrak",
      "start": 6,
      "end": 9,
      "critical": true,
      "detail": "Tender W6–W7; award EPC dan PO M&E W8–W9. Kontrak fiber W8."
    },
    {
      "label": "Fabrikasi M&E",
      "start": 10,
      "end": 17,
      "critical": true,
      "detail": "V3: 8 minggu fabrikasi dan pengiriman. Float 0. Siap akhir W17."
    },
    {
      "label": "Tapak & pondasi",
      "start": 10,
      "end": 14,
      "critical": false,
      "detail": "Tapak W10–W11; pondasi W12–W14. Float model 1 minggu, dengan izin pekerjaan harus tersedia."
    },
    {
      "label": "Fabrikasi & pasang modul",
      "start": 10,
      "end": 17,
      "critical": true,
      "detail": "V1: fabrikasi W10–W15; kirim dan pasang W16–W17. Float 0."
    },
    {
      "label": "Jalur fiber",
      "start": 12,
      "end": 17,
      "critical": false,
      "detail": "V4: jalur dan terminasi W12–W17. Float 1 minggu."
    },
    {
      "label": "Instalasi fasilitas",
      "start": 18,
      "end": 20,
      "critical": true,
      "detail": "Daya dan pendingin W18–W20, float 0; jaringan dan kontrol W18–W19, float 1."
    },
    {
      "label": "SAT, IST & inspeksi",
      "start": 21,
      "end": 23,
      "critical": true,
      "detail": "SAT W21–W22; IST dan inspeksi berjalan pada W23. Setiap aktivitas memiliki float 0."
    },
    {
      "label": "Serah terima",
      "start": 24,
      "end": 24,
      "critical": true,
      "detail": "As-built, pelatihan, serah terima, audit akhir, dan lessons learned W24."
    }
  ],
  "scenarios": [
    {
      "name": "Jadwal dasar",
      "installation": 18,
      "finish": 24,
      "desc": "Dua cabang siap akhir W17. Cadangan dua minggu masih tersedia."
    },
    {
      "name": "Izin pondasi awal W13",
      "installation": 18,
      "finish": 24,
      "desc": "Pondasi selesai W15; pemasangan modul W16–W17 masih terjaga."
    },
    {
      "name": "Izin pondasi awal W14",
      "installation": 19,
      "finish": 25,
      "desc": "Pondasi dan pemasangan modul bergeser; satu minggu cadangan terpakai."
    },
    {
      "name": "M&E terlambat 1 minggu",
      "installation": 19,
      "finish": 25,
      "desc": "Kedatangan M&E menentukan awal instalasi. Sisa cadangan satu minggu."
    },
    {
      "name": "Modul terlambat 2 minggu",
      "installation": 20,
      "finish": 26,
      "desc": "Cabang modul menggeser instalasi dua minggu. Cadangan habis."
    },
    {
      "name": "M&E +1 & modul +2 minggu",
      "installation": 20,
      "finish": 26,
      "desc": "Dua cabang berjalan paralel; keterlambatan terbesarlah yang menentukan."
    },
    {
      "name": "Modul +2 & IST +1 minggu",
      "installation": 20,
      "finish": 27,
      "desc": "Tambahan durasi IST terjadi setelah konvergensi. Lewat toleransi W26."
    }
  ],
  "capex": [
    [
      "Modul prefab",
      1100,
      "V1",
      "C3"
    ],
    [
      "Peralatan daya",
      900,
      "V3",
      "C4"
    ],
    [
      "Pendinginan cair",
      700,
      "V3",
      "C5"
    ],
    [
      "Tapak & pondasi",
      380,
      "V1",
      "C2"
    ],
    [
      "Instalasi & commissioning",
      250,
      "V1 + V2",
      "C8"
    ],
    [
      "Jaringan & fiber",
      220,
      "V4 + Owner",
      "C6"
    ],
    [
      "Keamanan & BMS",
      160,
      "V1 + V3",
      "C7"
    ],
    [
      "Desain & perizinan",
      150,
      "V2",
      "C1"
    ]
  ],
  "cash": [
    63.8,
    124.6,
    987.6,
    913.4,
    1493.6,
    735
  ],
  "roles": [
    [
      "PM",
      "Project Manager",
      24,
      72
    ],
    [
      "ME",
      "Lead Engineer M&E",
      22,
      57.2
    ],
    [
      "CM",
      "Construction Manager",
      18,
      43.2
    ],
    [
      "NW",
      "Network & IT Engineer",
      12,
      26.4
    ],
    [
      "PC",
      "Procurement & Contracts",
      14,
      25.2
    ],
    [
      "HSE",
      "HSE & Permit Compliance",
      17,
      34
    ]
  ],
  "vendors": [
    [
      "V1",
      "EPC",
      "1.690.000",
      "Tapak, modul, instalasi",
      "W10–W23"
    ],
    [
      "V2",
      "Konsultan",
      "230.000",
      "Desain, izin, commissioning",
      "W2–W24"
    ],
    [
      "V3",
      "Pemasok M&E",
      "1.720.000",
      "Daya dan pendinginan",
      "W8–W24"
    ],
    [
      "V4",
      "Fiber",
      "130.000",
      "Dua rute konektivitas",
      "W8–W19"
    ]
  ],
  "workload": [
    [
      4,
      4,
      4,
      4,
      4,
      4
    ],
    [
      2,
      4,
      4,
      4,
      4,
      4
    ],
    [
      0,
      2,
      4,
      4,
      4,
      4
    ],
    [
      0,
      1,
      2,
      3,
      4,
      2
    ],
    [
      2,
      4,
      4,
      1,
      1,
      2
    ],
    [
      1,
      3,
      4,
      3,
      3,
      3
    ]
  ],
  "risks": [
    [
      "R01",
      "Keterlambatan M&E",
      4,
      5,
      "ME",
      "Progres pabrik tertinggal >1 minggu.",
      "Konfirmasi slot W9, pantau pabrik mingguan, dan siapkan ekspedisi."
    ],
    [
      "R02",
      "Izin & akses tapak",
      4,
      5,
      "HSE",
      "Izin awal belum tersedia W8; izin pondasi belum siap awal W12.",
      "Pra-konsultasi, daftar izin per aktivitas, dan tahan pekerjaan tanpa izin."
    ],
    [
      "R03",
      "Kesiapan daya kampus",
      3,
      5,
      "PM",
      "Perkiraan energisasi melewati W20.",
      "Konfirmasi jadwal tie-in tertulis; eskalasi kepada sponsor."
    ],
    [
      "R04",
      "Desain tidak kompatibel",
      3,
      4,
      "ME",
      "Perbedaan debit, suhu, atau tegangan.",
      "Bekukan antarmuka W7; review shop drawing dan spesifikasi OEM."
    ],
    [
      "R05",
      "Kebocoran pendingin",
      3,
      4,
      "ME",
      "Tekanan turun atau alarm kebocoran.",
      "Pressure test, flushing, sensor, dan prosedur isolasi."
    ],
    [
      "R06",
      "Cuaca menghambat sipil",
      3,
      4,
      "CM",
      "Prakiraan cuaca mengganggu >3 hari.",
      "Proteksi area, drainase, dan pengaturan ulang kerja."
    ],
    [
      "R07",
      "Kecelakaan pengangkatan",
      2,
      5,
      "HSE",
      "Angin atau rigging tidak aman.",
      "Lift plan, toolbox meeting, dan zona larangan."
    ],
    [
      "R08",
      "Kegagalan vendor EPC",
      2,
      4,
      "PC",
      "Dua laporan progres di bawah rencana.",
      "Evaluasi kemampuan, jaminan pelaksanaan, dan hak step-in."
    ],
    [
      "R09",
      "Kegagalan IST",
      3,
      5,
      "ME",
      "SAT belum lulus akhir W22.",
      "Review test script sejak W18, pre-commissioning, dan rencana uji ulang."
    ],
    [
      "R10",
      "Dua fiber satu rute",
      2,
      4,
      "NW",
      "Ada titik kegagalan bersama.",
      "Audit peta jalur dan bukti physical diversity."
    ],
    [
      "R11",
      "Pendapatan menurun",
      2,
      4,
      "PM",
      "Proyeksi pendapatan turun >5%.",
      "Validasi tarif minimum dan kapasitas berbayar sebelum belanja besar."
    ],
    [
      "R12",
      "PUE tidak tercapai",
      2,
      4,
      "ME",
      "Daya fasilitas >625 kW pada kondisi desain.",
      "Simulasi beban dan verifikasi batas pengukuran."
    ],
    [
      "R13",
      "Keamanan jaringan",
      2,
      4,
      "NW",
      "Akses tidak sah atau temuan kritis.",
      "Segmentasi, MFA, log, dan uji konfigurasi."
    ],
    [
      "R14",
      "Biaya pengadaan naik",
      2,
      4,
      "PC",
      "Forecast biaya melewati baseline.",
      "Harga tetap, validitas penawaran, dan persetujuan perubahan."
    ],
    [
      "R15",
      "Pembatasan penggalian",
      2,
      4,
      "HSE",
      "Area belum mendapat clearance.",
      "Survei dan clearance tertulis sebelum mobilisasi."
    ]
  ],
  "charterMeta": {
    "sponsor": "DOE · SODI · Pemilik Investasi (Ekosistem PORTS 3.777 acre)",
    "leader": "SB Energy / Operasi Fasilitas · PM Integrasi PAB-1",
    "pm": "Project Manager (PM — Integrasi Baseline)",
    "stakeholders": "Tim internal (6 fungsi, 107 mgg-org), 4 vendor (V1–V4), Tenant AI (OpenAI/NVIDIA), AEP Ohio, Otoritas FAST-41"
  },
  "wbsDictionary": [
    {
      "id": "WBS 3.4",
      "name": "Fabrikasi & Kirim Peralatan M&E (V3)",
      "scope": "Switchgear, UPS N+1, PDU, genset 1.000 kVA, CDU, pompa N+1 & chiller kapasitas 500 kW IT.",
      "output": "Seluruh unit M&E lulus uji pabrik (FAT) dan tiba di tapak paling lambat akhir W17.",
      "responsible": "ME (Accountable) · V3 (Responsible) · PC",
      "acceptance": "Sertifikat FAT ditandatangani, bukti slot pengiriman, tanpa temuan kritis."
    },
    {
      "id": "WBS 5.1–5.3",
      "name": "Instalasi Fasilitas Terintegrasi (W18–W20)",
      "scope": "Integrasi daya, loop pendingin cair, dua rute fiber, keamanan fisik, dan BMS/DCIM pada modul prefab.",
      "output": "Empat sistem terpasang dan terkoneksi penuh siap memasuki fase pengujian tapak.",
      "responsible": "ME (Accountable) · V1, V3, V4 (Responsible) · CM",
      "acceptance": "Checklist pre-commissioning lengkap, physical diversity fiber terukur, clearance HSE aktif."
    },
    {
      "id": "WBS 6.1–6.2",
      "name": "SAT, IST & Uji Beban Penuh 100% (W21–W23)",
      "scope": "Pengujian per sistem (SAT), perpindahan daya N+1, serta Integrated System Test dengan load bank 500 kW selama 4 jam.",
      "output": "Berita acara kelulusan uji sistem, verifikasi PUE desain <= 1,25, dan penutupan punch list kritis.",
      "responsible": "ME (Accountable) · V2, V3 (Responsible) · HSE",
      "acceptance": "Nol kegagalan selama 4 jam beban penuh, seluruh temuan kritis tertutup sebelum W24."
    }
  ],
  "financialModel": {
    "i0": 4704,
    "fullRev": 1320,
    "opexOp": 430,
    "reinvestY6": 180,
    "discountRate": 0.1,
    "horizon": 10,
    "npv": 423.06,
    "irr": 11.99,
    "roi": 79.76,
    "payback": 5.73,
    "tco": {
      "capex": 3860,
      "opexProject": 458,
      "contingency": 386,
      "opexOps10y": 4300,
      "reinvestY6": 180,
      "total": 9184
    },
    "rows": [
      { "t": 0, "util": "—", "rev": 0, "opex": 0, "reinv": 0, "cf": -4704, "cum": -4704, "pv": -4704.0 },
      { "t": 1, "util": "80%", "rev": 1056, "opex": 430, "reinv": 0, "cf": 626, "cum": -4078, "pv": 569.09 },
      { "t": 2, "util": "100%", "rev": 1320, "opex": 430, "reinv": 0, "cf": 890, "cum": -3188, "pv": 735.54 },
      { "t": 3, "util": "100%", "rev": 1320, "opex": 430, "reinv": 0, "cf": 890, "cum": -2298, "pv": 668.67 },
      { "t": 4, "util": "100%", "rev": 1320, "opex": 430, "reinv": 0, "cf": 890, "cum": -1408, "pv": 607.88 },
      { "t": 5, "util": "100%", "rev": 1320, "opex": 430, "reinv": 0, "cf": 890, "cum": -518, "pv": 552.62 },
      { "t": 6, "util": "100%", "rev": 1320, "opex": 430, "reinv": 180, "cf": 710, "cum": 192, "pv": 400.78 },
      { "t": 7, "util": "100%", "rev": 1320, "opex": 430, "reinv": 0, "cf": 890, "cum": 1082, "pv": 456.71 },
      { "t": 8, "util": "100%", "rev": 1320, "opex": 430, "reinv": 0, "cf": 890, "cum": 1972, "pv": 415.19 },
      { "t": 9, "util": "100%", "rev": 1320, "opex": 430, "reinv": 0, "cf": 890, "cum": 2862, "pv": 377.45 },
      { "t": 10, "util": "100%", "rev": 1320, "opex": 430, "reinv": 0, "cf": 890, "cum": 3752, "pv": 343.13 }
    ]
  },
  "commPlan": {
    "internalChannels": 15,
    "totalChannels": 55,
    "matrix": [
      {
        "agenda": "Rapat Progres & Tracking Pabrik",
        "audience": "PM, ME, CM, PC, V1, V3",
        "channel": "Video call + Log progres slot",
        "freq": "Mingguan (W1–W24)",
        "owner": "PM"
      },
      {
        "agenda": "Review Antarmuka & BoD (Freeze W7)",
        "audience": "ME, NW, CM, V2, V3, V4",
        "channel": "Workshop desain & shop drawing",
        "freq": "2×/minggu (W4–W11)",
        "owner": "ME"
      },
      {
        "agenda": "Laporan Status Eksekutif & EVM",
        "audience": "Sponsor, Project Leader, PM",
        "channel": "Dashboard ringkas & memo",
        "freq": "Dua mingguan + Gate",
        "owner": "PM"
      },
      {
        "agenda": "Eskalasi Change Control (CCB)",
        "audience": "Sponsor, PM, PC, ME, HSE",
        "channel": "Change Request Form formal",
        "freq": "Ad-hoc (jika >USD 25 rb / geser W24)",
        "owner": "PM"
      },
      {
        "agenda": "Toolbox Meeting & Clearance HSE",
        "audience": "HSE, CM, tim lapangan V1–V4",
        "channel": "Briefing tapak & izin kerja",
        "freq": "Harian (W10–W23)",
        "owner": "HSE"
      }
    ]
  },
  "evmDetail": {
    "bac": 4318,
    "pv": 2100,
    "ev": 1950,
    "ac": 2080,
    "spi": 0.929,
    "cpi": 0.938,
    "sv": -150,
    "cv": -130,
    "eac": 4606,
    "vac": -288,
    "correctiveActions": [
      {
        "issue": "Progres fabrikasi / pengiriman M&E tertinggal (SPI 0,929 · SV −USD 150 rb)",
        "action": "Audit slot pabrik V3 mingguan, siapkan ekspedisi pengiriman, dan paralelkan pre-wiring tapak.",
        "pic": "ME & PC"
      },
      {
        "issue": "Biaya aktual melebihi nilai pekerjaan diterima (CPI 0,938 · CV −USD 130 rb)",
        "action": "Bekukan perubahan non-kritis, kendalikan lembur/klaim vendor lewat batas wewenang PM (<=USD 25 rb).",
        "pic": "PC & PM"
      },
      {
        "issue": "Risiko keterlambatan W17 menekan jendela instalasi & uji SAT/IST",
        "action": "Review test script SAT sejak W18 dan konfirmasi 2 field engineer V3 agar W18–W20 tetap paralel.",
        "pic": "ME & V2"
      }
    ]
  }
};
