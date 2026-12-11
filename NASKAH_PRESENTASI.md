# Naskah Presentasi PAB-1 — Kelompok 2

Sepuluh slide dengan alur kebutuhan, solusi, perjalanan, gangguan, bukti, dan keputusan. Seluruh angka dan skenario mengacu pada laporan studi kasus akademik PAB-1.

**Anggota Kelompok 2 (Usulan Pembagian):**
- **Bagus Suhariadi** (101072400087) — Slide 01–03 (Pembuka, overview & charter)
- **Alonso Elmoriza Avatara** (101072400017) — Slide 04–05 (Jadwal & anggaran)
- **Prana Wildan Fauzan** (101072400095) — Slide 06–07 (Kelayakan & sumber daya)
- **Farhan Taufik Qurrohim** (101072400111) — Slide 08–10 (Risiko, pengendalian & kesimpulan)

## Slide 1 — PAB-1: proyek dan tantangannya

Pembicara: **Bagus Suhariadi** · 45 detik

**Pertanyaan pembuka:** Bagaimana menyiapkan pilot 500 kW dalam 24 minggu?

Selamat pagi/siang. Kami dari Kelompok 2 — Bagus, Alonso, Prana, dan Farhan — akan mempresentasikan rencana proyek terintegrasi PAB-1 di PORTS–Pike Technology Campus.

Bayangkan empat rak komputasi dengan total daya IT 500 kilowatt. Rak tersebut baru dapat beroperasi apabila daya, pendingin cair, konektivitas fiber, dan sistem pengawasan siap bersama. Pertanyaannya: bagaimana menyatukan semuanya dalam 24 minggu atau sampai W24 (Minggu ke-24, 18 Juni 2027)?

Presentasi ini mengalir dari penetapan ruang lingkup sampai pengujian mutu, pengendalian risiko, dan keputusan akhir. Seluruh angka mengikuti laporan studi kasus akademik kami.

**Cue presentasi:** Perkenalkan Kelompok 2, tunjuk angka 500 kW IT, 24 Minggu (W24 = Minggu ke-24), USD 4,704 Juta, dan PUE <= 1,25 sebagai patokan utama.

**Kamus istilah slide ini:**
- PAB-1: Nama proyek pilot data hall modular 500 kW IT di PORTS–Pike Technology Campus.
- W / W24: W = Week (Minggu ke-). W24 = Minggu ke-24, target baseline serah terima (18 Jun 2027).
- kW IT: Daya listrik murni untuk perangkat IT (4 rak x 125 kW = 500 kW IT).
- PUE <= 1,25: Power Usage Effectiveness = Total daya fasilitas / Daya IT (maks. ±625 kW fasilitas).
- N+1: Redundansi: 1 unit cadangan aktif di atas kebutuhan minimum.

**Penghubung:** Kita mulai dari persoalan yang harus diselesaikan.

Sumber: Ringkasan Eksekutif

## Slide 2 — Overview: dari kebutuhan ke keputusan

Pembicara: **Bagus Suhariadi** · 60 detik

**Pertanyaan pembuka:** Yang harus selesai bersama: fasilitas, pendanaan, orang, dan bukti uji.

Secara ringkas, proyek ini membangun pilot data hall modular 4 rak x 125 kilowatt yang siap menerima perangkat komputasi dengan seluruh sistem teruji bersama.

Di kartu kiri terlihat ringkasan eksekutifnya: durasi 24 minggu, investasi awal 4,704 juta dolar atau sekitar Rp77,62 miliar, NPV positif 423,1 ribu dolar, IRR 11,99 persen, balik modal 5,73 tahun, dengan rekomendasi awal Conditional GO atau lanjut bersyarat.

Lima deliverable tugas besar terhubung dari atas ke bawah pada daftar di kanan: 01 Project Charter (apa & lingkup), 02 WBS & Gantt 24 minggu (kapan), 03 Anggaran & Kelayakan (berapa & layakkah), 04 Sumber Daya & RACI (siapa), dan 05 Risk Matrix & Kendali (risiko & bukti uji).

**Cue presentasi:** Sorot strip Executive Review di kartu gelap (NPV, IRR, PBP, Conditional GO), lalu urutkan 01–05 di kanan. Tekan G untuk daftar slide.

**Kamus istilah slide ini:**
- W17 / W24: W17 = Minggu ke-17 (titik temu kritis); W24 = Minggu ke-24 (serah terima baseline).
- B5: Blok periode 4 mingguan ke-5 (W17–W20), saat puncak arus kas konstruksi terjadi.
- NPV / IRR / PBP: Net Present Value (+USD 423,1 rb) / Internal Rate of Return (11,99%) / Payback Period (5,73 th).
- Conditional GO: Keputusan lanjut bersyarat: layak dijalankan jika prasyarat izin, daya, & kontrak terpenuhi.
- RACI & EVM: RACI = matriks peran; EVM = Earned Value Management (pengendalian jadwal & biaya).

**Penghubung:** Pertama, tentukan fasilitas seperti apa yang benar-benar kita serahkan.

Sumber: Ringkasan Eksekutif; panduan tugas besar

## Slide 3 — Solusi: sistem dan hasil yang diserahkan

Pembicara: **Bagus Suhariadi** · 90 detik

**Pertanyaan pembuka:** Satu sistem belum siap, fasilitas belum siap diterima.

Project Charter menetapkan target 500 kW IT, selesai pada W24 atau Minggu ke-24 (toleransi maksimal W26 / Minggu ke-26), investasi awal 4,704 juta dolar, dan target PUE desain maksimal 1,25.

Di bawahnya ada empat sistem fasilitas yang wajib terintegrasi: Daya (switchgear, UPS N+1, PDU, genset 1.000 kVA), Pendingin Cair (CDU, loop pendingin, chiller, pompa N+1), Dua Rute Fiber dengan bukti jalur terpisah fisik, serta Pengawasan (BMS/DCIM, keamanan fisik, dan deteksi kebakaran). GPU dan server berada di luar lingkup.

Di sisi kanan, Definition of Done atau bukti penerimaan mensyaratkan uji beban 100 persen selama 4 jam pada IST, redundansi N+1 terverifikasi, serta izin dan dokumen as-built lengkap. Pelaksanaannya dikawal tiga gerbang persetujuan: G1 di W1, G2 di W11, dan G3 di W20, di bawah otorisasi Sponsor, Project Leader, dan PM.

**Cue presentasi:** Jelaskan 4 sistem terintegrasi, Definition of Done, batas luar lingkup, Gate G1–G3, dan blok otorisasi Sponsor/Leader/PM.

**Kamus istilah slide ini:**
- W1 / W11 / W20: W = Week (Minggu ke-). W1 = kick-off, W11 = desain final, W20 = instalasi selesai.
- W24 / Tol. W26: W24 = target serah terima (18 Jun 2027); W26 = batas toleransi maks. +2 minggu (2 Jul 2027).
- G1 / G2 / G3: Stage-Gate (gerbang keputusan formal) untuk persetujuan Charter, Desain, dan kesiapan SAT.
- ME / NW: Lead Engineer M&E (mekanikal-elektrikal) / Network & IT Engineer.
- V3 / V4: V3 = Pemasok M&E (daya & pendingin); V4 = Vendor Fiber (dua rute konektivitas).
- CDU / BMS / DCIM: Coolant Distribution Unit / Building Management System / Data Center Infra Management.
- DoD: Definition of Done — syarat bukti agar fasilitas sah diterima.

**Penghubung:** Setelah hasilnya jelas, kita susun urutan agar semua sistem siap tepat waktu.

Sumber: §1.1–1.4

## Slide 4 — Perjalanan 24 minggu dan jalur kritis

Pembicara: **Alonso Elmoriza Avatara** · 100 detik

**Pertanyaan pembuka:** Mengapa pekerjaan paralel tetap memiliki satu titik tunggu?

Gantt chart ini memetakan 11 kelompok aktivitas dari W1 atau Minggu ke-1 sampai W24 atau Minggu ke-24. Batang berwarna terakota menandai jalur kritis dengan nol float — artinya jika terlambat satu minggu, tanggal serah terima langsung bergeser satu minggu.

Pada W1 sampai W9 kita menyelesaikan Charter, survei, pembekuan Basis of Design (BoD) dan antarmuka di W7, lalu penerbitan PO M&E dan award kontrak di W9. Setelah itu dua cabang kritis berjalan paralel dari W10 sampai akhir W17: fabrikasi peralatan M&E oleh V3 selama delapan minggu, serta fabrikasi dan pemasangan modul prefab oleh V1.

Keduanya wajib bertemu di titik konvergensi akhir W17. Baru sesudah itu instalasi fasilitas berjalan di W18–W20, SAT di W21–W22, IST di W23, dan serah terima di W24 (18 Juni 2027) dengan cadangan toleransi dua minggu hingga W26.

**Cue presentasi:** Sorot jalur kritis terakota dan titik temu akhir W17. Jika dosen tanya rincian WBS, klik 'Pohon WBS & Dictionary' atau tekan Q.

**Kamus istilah slide ini:**
- W1–W24: Week (Minggu ke-1 sampai Minggu ke-24); durasi baseline 24 minggu.
- W17: Minggu ke-17: titik temu kritis tempat modul V1 & peralatan M&E V3 harus siap bersamaan.
- W26: Minggu ke-26: batas toleransi serah terima (+2 minggu dari W24 via persetujuan).
- Float (Nol Float): Cadangan waktu geser. Nol float = jalur kritis (tidak boleh telat).
- BoD: Basis of Design — dokumen patokan spesifikasi awal yang dibekukan pada W7.
- PO: Purchase Order — surat pemesanan resmi (PO M&E V3 terbit di W9).
- V1 / V3: V1 = Kontraktor EPC (tapak, modul, instalasi); V3 = Pemasok peralatan M&E.
- WBS: Work Breakdown Structure — rincian paket kerja (buka tombol Pohon WBS & Dictionary).

**Penghubung:** Ketika urutan pekerjaan sudah terlihat, kapan dan untuk apa uang harus tersedia?

Sumber: §2.1–2.7

## Slide 5 — Alur biaya, cadangan, dan pendanaan

Pembicara: **Alonso Elmoriza Avatara** · 90 detik

**Pertanyaan pembuka:** Anggaran total cukup belum berarti dana tersedia saat dibutuhkan.

Total investasi awal sebesar 4,704 juta dolar atau sekitar Rp77,62 miliar terbagi ke tiga pos: CAPEX langsung 3,860 juta dolar atau 82,1 persen untuk membangun fisik fasilitas, OPEX proyek selama 24 minggu sebesar 458 ribu dolar atau 9,7 persen, dan kontingensi 10 persen sebesar 386 ribu dolar sebagai dana cadangan.

Di sebelah kanan terlihat delapan paket CAPEX langsung. Tiga paket terbesar — modul prefab, peralatan daya, dan pendinginan cair — menyerap 69,9 persen CAPEX langsung, sehingga kontrak dan progres vendornya wajib dikawal ketat.

Soal waktu pencairan dana: puncak arus kas terjadi pada B5, yaitu blok 4-mingguan ke-5 dari W17 sampai W20, sebesar 1,4936 juta dolar atau 34,6 persen biaya proyek sebelum kontingensi. Jika dihitung sampai masa operasi 10 tahun, Total Cost of Ownership atau TCO proyek mencapai 9,184 juta dolar. Rincian TCO dan grafik arus kas B1–B6 bisa dibuka lewat tombol di bawah callout.

**Cue presentasi:** Hubungkan Top 3 CAPEX (69,9%) ke puncak kas B5 (W17–W20) dan TCO 10-Th (USD 9,184 jt). Klik 'Detail TCO & Arus Kas B1–B6' atau tekan Q bila ditanya.

**Kamus istilah slide ini:**
- CAPEX: Capital Expenditure — belanja modal membangun aset fisik (USD 3.860 rb).
- OPEX Proyek: Biaya operasional pelaksanaan proyek selama 24 minggu (tim internal, izin, HSE = USD 458 rb).
- Kontingensi 10%: Dana cadangan risiko sebesar USD 386 rb (10% CAPEX langsung; cair lewat approval).
- TCO 10-Th: Total Cost of Ownership 10 tahun = USD 9,184 jt (Investasi 4,704 jt + OPEX ops 4,3 jt + Reinv. 0,18 jt).
- B1–B6: 6 Blok periode @ 4 minggu (bukan bulan kalender): B1=W1–4 ... B5=W17–20 ... B6=W21–24.

**Penghubung:** Biaya membangun sudah dihitung. Apakah operasi fasilitas dapat mengembalikannya?

Sumber: §3.1–3.4, §3.8–3.9

## Slide 6 — Dari pendapatan ke keputusan investasi

Pembicara: **Prana Wildan Fauzan** · 100 detik

**Pertanyaan pembuka:** NPV positif harus dibaca bersama ketahanan terhadap perubahan.

Dengan kapasitas 500 kilowatt dan tarif 220 dolar per kilowatt per bulan, pendapatan penuh mencapai 1,32 juta dolar per tahun. Tahun pertama memakai utilisasi 80 persen, OPEX operasi 430 ribu dolar per tahun, serta reinvestasi tahun ke-6 sebesar 180 ribu dolar.

Pada horizon 10 tahun dan tingkat diskonto 10 persen, proyek menghasilkan NPV dasar positif 423 ribu dolar, IRR 11,99 persen, ROI kumulatif 10 tahun sebesar 79,76 persen, dan simple payback 5,73 tahun — modal pulih pada tahun ke-6 seperti terlihat di grafik.

Namun pada tabel uji sensitivitas di kanan, kelayakan ini tipis. Jika pendapatan turun 5 persen saja, NPV menyusut ke positif 29,5 ribu dolar. Jika pendapatan turun 5 persen bersamaan dengan kenaikan CAPEX 5 persen, NPV berbalik negatif minus 182,8 ribu dolar. Karena itu kontrak tenant dan harga vendor wajib divalidasi sebelum komitmen besar. Klik 'Rumus & Tabel Th 0–10' untuk menunjukkan perhitungan lengkap atau simulasi slider.

**Cue presentasi:** Bacakan 4 KPI (NPV, IRR, ROI, PBP) dan 3 baris skenario sensitivitas. Tekan Q (atau klik 'Rumus & Tabel Th 0–10') untuk demo rumus & slider.

**Kamus istilah slide ini:**
- T0–T10: Tahun ke-0 (investasi awal −4.704 rb) sampai Tahun ke-10 operasi.
- NPV (10%): Net Present Value pada diskonto 10%: +USD 423,1 rb (>0 berarti layak).
- IRR: Internal Rate of Return = 11,99% (lebih tinggi dari diskonto 10%).
- ROI 10-Th: Return on Investment kumulatif 10 tahun = (8.456 − 4.704) / 4.704 = 79,76%.
- Payback (PBP): Simple Payback Period = 5 + 518/710 = 5,73 tahun (pulih di Tahun ke-6).
- Pass-through: Biaya listrik ditagihkan langsung ke tenant (tidak membebani OPEX).

**Penghubung:** Rencana yang layak masih membutuhkan orang yang tepat untuk menjalankannya.

Sumber: §3.5–3.7, §3.10

## Slide 7 — Alur tanggung jawab tim dan vendor

Pembicara: **Prana Wildan Fauzan** · 90 detik

**Pertanyaan pembuka:** Satu hasil punya satu A, meskipun pelaksananya lebih dari satu.

Organisasi pelaksanaan memodelkan enam fungsi internal dengan total beban 107 minggu-orang atau 258 ribu dolar — ini peran proyek dalam skenario, berbeda dari empat mahasiswa penyusun di Kelompok 2. Di sampingnya ada empat vendor eksternal (V1 sampai V4) yang memegang 97,7 persen CAPEX langsung.

Pada matriks RACI di sebelah kanan, kami menerapkan prinsip satu akuntabilitas akhir atau satu huruf A per paket kerja, meskipun pelaksana atau R boleh lebih dari satu. Sponsor memegang A untuk Charter dan Serah Terima, ME memegang A untuk desain, fabrikasi M&E, instalasi daya/pendingin, dan SAT/IST, CM untuk pondasi dan modul, serta NW untuk jaringan dan BMS.

Dari sisi beban kerja, puncak keterisian tim terjadi di periode B3 (W9 sampai W12) sebesar 91,7 persen atau 22 dari 24 minggu-orang. Untuk struktur organisasi lengkap, resource levelling W18–W20, dan rencana komunikasi, bisa dibuka lewat tombol 'Org Chart, Levelling & Comm Plan'.

**Cue presentasi:** Tunjukkan puncak beban B3 (91,7%), 4 vendor (V1–V4), dan aturan 1 A per baris RACI. Tekan Q untuk Org Chart & Communication Plan.

**Kamus istilah slide ini:**
- PM / ME / CM: Project Manager / Lead Engineer M&E / Construction Manager.
- NW / PC / HSE: Network & IT Engineer / Procurement & Contracts / HSE & Permit Compliance.
- SP: Sponsor Proyek — pemberi persetujuan akhir (A) pada Charter & Serah Terima.
- V1–V4: V1 EPC (1,69 jt), V2 Konsultan (230 rb), V3 M&E (1,72 jt), V4 Fiber (130 rb).
- R / A / C / I: Responsible (pelaksana) / Accountable (1 penanggung jawab akhir) / Consulted / Informed.
- B3 (W9–W12): Blok 4-mingguan ke-3; puncak beban tim internal 91,7% (22/24 minggu-orang).
- Minggu-orang: Satuan beban kerja: 1 orang bekerja penuh selama 1 minggu.

**Penghubung:** Tim dan tanggung jawab sudah ditetapkan. Sekarang kita uji ketika jadwal terganggu.

Sumber: §4–4.4; §3.3

## Slide 8 — Skenario gangguan dan keputusan tim

Pembicara: **Farhan Taufik Qurrohim** · 100 detik

**Pertanyaan pembuka:** Ini simulasi dari laporan, bukan kejadian aktual.

Kami memetakan 15 risiko ke dalam Risk Matrix 5x5 berdasarkan Probabilitas dikali Dampak. Terdapat dua risiko kritis bernilai di atas 17, enam risiko tinggi, dan tujuh risiko sedang — delapan risiko teratas menyumbang 67,4 persen total skor risiko.

Dua prioritas utama dengan skor maksimal 20 dari 25 adalah R01 Keterlambatan M&E yang dimiliki ME dan R02 Izin & akses tapak yang dimiliki HSE. Mitigasi kuncinya adalah mengunci slot pabrik sejak W9, pemantauan mingguan, serta melarang pekerjaan tanpa izin lengkap.

Pada simulasi skenario keterlambatan: jika peralatan M&E terlambat satu minggu melewati target W17, instalasi bergeser ke W19 dan serah terima mundur dari W24 ke W25 — menyisakan hanya satu minggu cadangan menuju batas toleransi W26. Seluruh 15 risiko beserta filter level tersedia di tombol 'Full 15-Risk Register'.

**Cue presentasi:** Sorot 2 risiko kritis R01 & R02 (skor 20/25) dan dampak simulasi W17 -> W19 -> W25. Tekan Q untuk Full 15-Risk Register.

**Kamus istilah slide ini:**
- P x I: Probabilitas (1–5) dikali Impact/Dampak (1–5) = Skor Risiko Inheren (maks. 25).
- R01 / R02: 2 risiko kritis skor 20/25: R01 Keterlambatan M&E (ME) & R02 Izin/Akses Tapak (HSE).
- W17 -> W19 -> W25: Simulasi: jika M&E telat 1 minggu di W17, instalasi mulai W19 & serah terima ke W25.
- W26: Batas toleransi jadwal (+2 minggu); di W25 sisa cadangan tinggal 1 minggu.
- Skor 67,4%: 8 risiko teratas (2 kritis + 6 tinggi) mencakup 67,4% dari total skor risiko.

**Penghubung:** Jadwal yang dipulihkan tetap harus melewati bukti mutu sebelum serah terima.

Sumber: §2.7; §5.1–5.7

## Slide 9 — Alur pembuktian mutu dan pengendalian

Pembicara: **Farhan Taufik Qurrohim** · 100 detik

**Pertanyaan pembuka:** Tanggal selesai mengikuti hasil uji dan penerimaan yang dipersyaratkan.

Fasilitas tidak langsung diserahkan setelah terpasang, melainkan harus lolos empat gerbang mutu berurutan: FAT di pabrik sebelum kirim, SAT per sistem pada W21–W22, IST plus uji beban penuh 100 persen selama 4 jam pada W23, hingga penutupan punch list kritis dan serah terima pada W24.

Untuk pengendalian selama pelaksanaan, kami menjalankan simulasi Earned Value Management atau EVM pada W16 atau Minggu ke-16 dengan anggaran dasar BAC 4.318 ribu dolar. Hasilnya PV 2.100 ribu, EV 1.950 ribu, dan AC 2.080 ribu dolar — menghasilkan SPI 0,929 (tertinggal USD 150 rb) dan CPI 0,938 (over budget USD 130 rb), dengan proyeksi EAC 4.606 ribu dolar.

Karena SPI dan CPI di bawah ambang 0,95, tim memicu evaluasi dan Change Control di kanan: PM hanya berwenang menyetujui perubahan maksimal 25 ribu dolar tanpa menggeser W24 atau mutu; perubahan melewati W24/W26 wajib persetujuan Sponsor atau CCB. Klik 'Rumus EVM & Action Plan' untuk detail rumus dan tindakan korektif.

**Cue presentasi:** Jelaskan urutan FAT-SAT-IST-Serah Terima, bar PV/EV/AC di kartu EVM W16, dan batas wewenang PM <= USD 25 rb. Tekan Q untuk rumus EVM.

**Kamus istilah slide ini:**
- FAT / SAT / IST: Factory Acceptance Test (pabrik) / Site Acceptance Test (per sistem) / Integrated System Test (beban penuh 4 jam).
- EVM (W16): Earned Value Management — evaluasi kinerja jadwal & biaya pada simulasi Minggu ke-16.
- BAC: Budget at Completion — baseline biaya sebelum kontingensi (USD 4.318 rb).
- PV / EV / AC: Planned Value (2.100) / Earned Value (1.950) / Actual Cost (2.080) dalam ribu USD.
- SPI & SV: Schedule Performance Index (EV/PV = 0,929 < 1 telat); Schedule Variance (EV−PV = −150 rb).
- CPI & CV: Cost Performance Index (EV/AC = 0,938 < 1 boros); Cost Variance (EV−AC = −130 rb).
- EAC: Estimate at Completion (BAC/CPI = USD 4.606 rb, proyeksi +287,9 rb di atas BAC).
- CCB: Change Control Board — dewan/Sponsor pemberi persetujuan bila perubahan geser W24/W26.

**Penghubung:** Dengan bukti tersebut, kita kembali ke keputusan awal: layak dilanjutkan atau belum?

Sumber: §5.7–5.9; §2.7

## Slide 10 — Kesimpulan, keputusan, dan diskusi

Pembicara: **Farhan Taufik Qurrohim** · 60 detik

**Pertanyaan pembuka:** Lindungi W17. Buktikan kesiapan W24. Replikasi setelah evaluasi.

Menjawab pertanyaan pembuka, proyek pilot 500 kilowatt dalam 24 minggu hanya berhasil bila definisi sistem, dua cabang pengadaan, arus kas B5, akuntabilitas RACI, dan gerbang mutu dikunci dalam satu baseline terpadu.

Rekomendasi kami dari Kelompok 2 adalah Lanjut Bersyarat (Conditional GO), dengan empat prasyarat sebelum komitmen besar: tapak dan izin tersedia, daya kampus dan slot produksi V3 terkonfirmasi, antarmuka dibekukan pada W7, serta tarif dan biaya tervalidasi.

Selama eksekusi ada tiga fokus utama: 01 Lindungi titik temu W17, 02 Buktikan kesiapan di W24 melalui SAT, IST 100 persen beban 4 jam, dan dokumen lengkap, serta 03 Evaluasi replikasi hanya setelah kinerja aktual pilot PAB-1 terbukti. Terima kasih, kami dari Kelompok 2 siap masuk ke sesi diskusi dan tanya jawab.

**Cue presentasi:** Tutup dengan tegas sebagai Kelompok 2 (W17, W24, Replikasi). Saat dosen bertanya, tekan Q untuk Bank Bukti Q&A atau G untuk lompat ke slide.

**Kamus istilah slide ini:**
- W7 / W17 / W24: W7 = Freeze antarmuka; W17 = Titik temu Modul V1 & M&E V3; W24 = Target serah terima.
- Conditional GO: Lanjut bersyarat — proyek berjalan jika seluruh prasyarat awal divalidasi.
- Q / G / L / B: Pintasan saat Q&A: Q = Bank Bukti, G = Daftar 10 slide, L = Laser, B = Blackout layar.

**Penghubung:** Terima kasih. Mari berdiskusi tentang asumsi dan keputusan proyek ini.

Sumber: §6; §1.2; §3.7
