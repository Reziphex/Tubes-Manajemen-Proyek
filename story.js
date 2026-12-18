/* Alur presentasi PAB-1: 10 slide tunggal ala PPT, tanpa tab tersembunyi atau klik tambahan.
 * Seluruh data mengacu langsung pada Laporan_Tugas_Besar_PAB1_Gantt_Clean.docx. */
window.PABStory = {
  create(ctx) {
    const {D, state, icon, n, e, foot, callout} = ctx;
    const source = () => D.slides[state.index];
    const riskClass = score => score >= 17 ? 'critical' : score >= 10 ? 'high' : score >= 5 ? 'medium' : 'low';

    function frame(html) {
      const slide = source();
      const label = state.index === 9 ? 'KEY TAKEAWAY · KEPUTUSAN' : 'KEY TAKEAWAY';
      return `<p class="lede story-hook">${e(slide.hook)}</p><div class="slide-body ppt-body">${html}</div>${foot(`<span class="story-takeaway-badge">${label}</span> ${e(slide.bridge)}`, slide.source)}`;
    }

    /* SLIDE 2: OVERVIEW — 5 deliverable & 3 patokan utama */
    function overview() {
      const items = [
        ['01', 'Project Charter', 'Target 500 kW IT, 4 sistem fasilitas, batas lingkup & gate G1–G3'],
        ['02', 'WBS & Gantt 24 Minggu', '11 kelompok kerja, jalur kritis & titik temu akhir W17'],
        ['03', 'Anggaran & Kelayakan', 'Investasi USD 4,704 jt, puncak kas B5, NPV/IRR & sensitivitas'],
        ['04', 'Sumber Daya & RACI', '6 fungsi internal (107 minggu-orang), 4 vendor & matriks akuntabilitas'],
        ['05', 'Risk Matrix & Kendali', '15 risiko terukur, gerbang FAT–SAT–IST, EVM W16 & change control']
      ];
      return frame(`<div class="ppt-two-col ppt-overview">
        <div class="ppt-hero-card">
          <span class="eyebrow">PILOT MODULAR · KAWASAN PORTS–PIKE (OHIO)</span>
          <div class="big-num">500 <small>kW IT</small></div>
          <p>Blok pilot 4 rak × 125 kW sebagai uji disiplin terukur di kawasan PORTS (groundbreaking 2026 menuju ekosistem AI 10 GW · operasi awal 2028–2029).</p>
          <div class="ppt-kpi-pair">
            <div><strong>24 <small>minggu</small></strong><span>Baseline W24 · 18 Jun 2027</span></div>
            <div><strong>USD 4,704 <small>jt</small></strong><span>Investasi awal (≈ Rp77,62 M)</span></div>
          </div>
          <div class="ppt-exec-strip">
            <div><small>NPV (10%)</small><strong>+USD 423,1 rb</strong></div>
            <div><small>IRR / PBP</small><strong>11,99% · 5,73 th</strong></div>
            <div><small>KEPUTUSAN</small><strong class="exec-go">Conditional GO</strong></div>
          </div>
        </div>
        <div class="ppt-list">
          ${items.map(a => `<div class="ppt-list-row"><span class="ppt-num">${a[0]}</span><div><h3>${a[1]}</h3><p>${a[2]}</p></div></div>`).join('')}
        </div>
      </div>`);
    }

    /* SLIDE 3: CHARTER — Target, 4 sistem, batas lingkup & bukti penerimaan */
    function charter() {
      const systems = [
        ['Daya', 'ME + V3', 'Switchgear, UPS N+1, PDU, genset 1.000 kVA'],
        ['Pendingin Cair', 'ME + V3', 'CDU, loop pendingin, chiller, pompa N+1'],
        ['Dua Rute Fiber', 'NW + V4', 'Jalur & terminasi W12–W17, bukti physical diversity'],
        ['Pengawasan', 'NW / ME', 'BMS/DCIM, keamanan fisik & deteksi kebakaran']
      ];
      return frame(`<div class="ppt-two-col">
        <div>
          <div class="ppt-stat-grid">
            <div class="stat"><div class="kicker">KAPASITAS IT</div><div class="big-num">500 <small>kW</small></div><p>4 rak × 125 kW</p></div>
            <div class="stat"><div class="kicker">SERAH TERIMA</div><div class="big-num">W24</div><p>18 Jun 2027 · tol. W26</p></div>
            <div class="stat"><div class="kicker">INVESTASI AWAL</div><div class="big-num">4,704 <small>jt</small></div><p>USD, incl. kontingensi</p></div>
            <div class="stat"><div class="kicker">PUE DESAIN</div><div class="big-num">≤1,25</div><p>±625 kW daya fasilitas</p></div>
          </div>
          <div class="subtle-label" style="margin-top:16px">4 SISTEM FASILITAS TERINTEGRASI</div>
          <div class="ppt-sys-grid">
            ${systems.map(s => `<div class="ppt-sys-card"><strong>${s[0]}</strong><span class="mono">${s[1]}</span><p>${s[2]}</p></div>`).join('')}
          </div>
        </div>
        <div class="ppt-col-stack">
          <div class="ppt-panel">
            <span class="eyebrow">DEFINITION OF DONE / BUKTI PENERIMAAN</span>
            <ul class="ppt-bullets">
              <li><strong>100% beban 4 jam:</strong> uji integrasi (IST) &amp; load bank tanpa gangguan.</li>
              <li><strong>Redundansi N+1 terverifikasi:</strong> UPS, pompa/CDU, dan uji perpindahan daya.</li>
              <li><strong>Dokumen &amp; izin lengkap:</strong> as-built, manual, pelatihan &amp; punch list kritis ditutup.</li>
            </ul>
          </div>
          ${callout('<strong>Di luar lingkup:</strong> GPU/server, pembangkit listrik kampus, remediasi lahan, dan operasi setelah serah terima.')}
          <div class="gate-row">
            <div class="gate"><strong>G1 <span class="accent">/ W1</span></strong><p>Charter & asumsi disetujui</p></div>
            <div class="gate"><strong>G2 <span class="accent">/ W11</span></strong><p>Desain & antarmuka final</p></div>
            <div class="gate"><strong>G3 <span class="accent">/ W20</span></strong><p>Instalasi siap SAT</p></div>
          </div>
          <div class="ppt-charter-gov">
            <div><span class="kicker">SPONSOR</span><strong>${e(D.charterMeta.sponsor)}</strong></div>
            <div><span class="kicker">PROJECT LEADER &amp; PM</span><strong>${e(D.charterMeta.leader)} · PM Integrasi</strong></div>
            <div><span class="kicker">STAKEHOLDERS</span><strong>${e(D.charterMeta.stakeholders)}</strong></div>
          </div>
        </div>
      </div>`);
    }

    /* SLIDE 4: JADWAL & GANTT 24 MINGGU — Langsung tampil penuh dengan sorotan W17 */
    function schedule() {
      return frame(`<div class="ppt-schedule">
        <div class="ppt-gantt-top">
          <div class="legend">
            <span><i></i> Jalur kritis (nol float)</span>
            <span><i class="green"></i> Aktivitas dengan float</span>
          </div>
          <div class="ppt-gantt-actions">
            <div class="ppt-w17-badge">TITIK TEMU KRITIS: <strong>AKHIR W17</strong> (Modul V1 &amp; M&amp;E V3 wajib siap bersamaan)</div>
            <button class="qa-trigger-btn" data-qa-tab="wbs">Pohon WBS &amp; Dictionary ↗</button>
          </div>
        </div>
        <div class="gantt-scroll">
          <div class="gantt-table">
            <div class="gantt-w17-band" aria-hidden="true"></div>
            <div class="gantt-head"><span>KELOMPOK AKTIVITAS</span>${Array.from({length: 24}, (_, i) => `<span class="${i === 16 ? 'gantt-w17' : ''}">${i + 1}</span>`).join('')}</div>
            ${D.gantt.map((r, i) => `<div class="gantt-row"><span class="gantt-label">${r.label}</span><div class="gantt-bar ${r.critical ? 'critical' : ''} ${i === 10 ? 'last' : ''}" style="grid-column:${r.start + 1} / ${r.end + 2}" title="${e(r.label)} · W${r.start}–W${r.end}"></div></div>`).join('')}
          </div>
        </div>
        <div class="ppt-milestones">
          <div><span class="mono">W1–W9</span><strong>Charter, BoD &amp; PO</strong><p>Freeze antarmuka W7; award V1 &amp; PO M&amp;E V3 di W9.</p></div>
          <div class="highlight"><span class="mono">W10–W17</span><strong>Konvergensi W17</strong><p>Fabrikasi M&amp;E (8 mgg) dan modul prefab bertemu akhir W17.</p></div>
          <div><span class="mono">W18–W23</span><strong>Instalasi &amp; Uji</strong><p>Instalasi paralel W18–W20 → SAT W21–W22 → IST W23.</p></div>
          <div><span class="mono">W24 (Tol. W26)</span><strong>Serah Terima</strong><p>Baseline 18 Jun 2027; cadangan toleransi 2 minggu.</p></div>
        </div>
      </div>`);
    }

    /* SLIDE 5: ANGGARAN & ARUS KAS — Donut + CAPEX + Puncak Kas B5 sekaligus */
    function budget() {
      return frame(`<div class="budget-layout ppt-budget">
        <div>
          <div class="donut-area">
            <div class="donut" role="img" aria-label="CAPEX langsung 82,1%, kontingensi 8,2%, OPEX proyek 9,7%">
              <div class="donut-label"><small>TOTAL INVESTASI</small><strong>4,704</strong><small>JUTA USD</small></div>
            </div>
            <div class="budget-legend">
              ${[
                ['CAPEX langsung', 'USD 3.860 rb', '#2c3018', '82,1%'],
                ['OPEX proyek (24 mgg)', 'USD 458 rb', '#94a088', '9,7%'],
                ['Kontingensi (10%)', 'USD 386 rb', '#b9522a', '8,2%']
              ].map(a => `<div class="budget-part"><i style="background:${a[2]}"></i><span>${a[0]}<strong>${a[1]}</strong><span class="muted">${a[3]}</span></span></div>`).join('')}
            </div>
          </div>
          ${callout('<strong>≈ Rp77,62 miliar</strong> (kurs asumsi Rp16.500/USD).<br><strong>Puncak Arus Kas B5 (W17–W20): USD 1.493,6 rb</strong> (34,6% biaya proyek sebelum kontingensi).')}
          <div class="ppt-tco-strip">
            <div><span class="kicker">TCO 10-TAHUN (INCL. OPEX &amp; REINVESTASI)</span><strong>USD 9,184 jt <small>(USD 9.184 rb)</small></strong></div>
            <button class="qa-trigger-btn" data-qa-tab="tco">Detail TCO &amp; Arus Kas B1–B6 ↗</button>
          </div>
          <p class="chart-note">Jika CAPEX langsung naik +10% (+USD 386 rb), seluruh kontingensi habis; +15% memerlukan tambahan dana yang disetujui.</p>
        </div>
        <div>
          <div class="subtle-label">RINCIAN CAPEX LANGSUNG · USD RIBU (TOP 3 = 69,9%)</div>
          <div class="capex-list">
            ${D.capex.map(a => `<div class="capex-item"><span>${a[0]}</span><strong>${n(a[1])}</strong><span class="mini-bar"><i style="width:${a[1] / 1100 * 100}%"></i></span></div>`).join('')}
          </div>
          <p class="chart-note">Total sebelum kontingensi: USD 4.318 rb (CAPEX USD 3.860 rb + OPEX proyek USD 458 rb).</p>
        </div>
      </div>`);
    }

    /* SLIDE 6: KELAYAKAN FINANSIAL — KPI + Kurva 10 Tahun + Tabel 3 Skenario */
    function finance() {
      const CF = [-4704000, 626000, 890000, 890000, 890000, 890000, 710000, 890000, 890000, 890000, 890000];
      const cumulative = [];
      CF.reduce((a, v, i) => (cumulative[i] = (a + v) / 1000, a + v), 0);
      const x = i => 55 + i * 45, y = v => 24 + (4000 - v) / 9000 * 170;
      const points = cumulative.map((v, i) => `${x(i)},${y(v)}`).join(' ');
      const chart = `<svg class="chart-svg" viewBox="0 0 530 232" role="img" aria-label="Arus kas bersih kumulatif 10 tahun, pulih di tahun ke-6">
        ${[-4000, -2000, 0, 2000, 4000].map(v => `<line class="chart-grid" x1="51" y1="${y(v)}" x2="514" y2="${y(v)}"/><text x="42" y="${y(v) + 4}" text-anchor="end">${n(v)}</text>`).join('')}
        <line x1="51" y1="${y(0)}" x2="514" y2="${y(0)}" stroke="#9da492" stroke-dasharray="4 4"/>
        <polygon points="55,${y(0)} ${points} 505,${y(0)}" fill="#dce2d2" opacity=".55"/>
        <polyline points="${points}" stroke="#2c3018" stroke-width="2.8" fill="none"/>
        ${cumulative.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="${i === 6 ? 5.5 : 3}" fill="${i === 6 ? '#b9522a' : '#2c3018'}"/><text x="${x(i)}" y="218" text-anchor="middle">T${i}</text>`).join('')}
        <text x="${x(6)}" y="${y(cumulative[6]) - 14}" text-anchor="middle" style="fill:#b9522a;font-size:10px;font-weight:700">Pulih Th ke-6</text>
      </svg>`;

      const scenarios = [
        ['Dasar (Baseline)', 'Tarif USD 220 · CAPEX dasar', '+USD 423,1 rb', 'Layak bersyarat', 'pos'],
        ['Pendapatan −5%', 'CAPEX tetap · margin menipis', '+USD 29,5 rb', 'Sangat tipis', 'warn'],
        ['Pend. −5% & CAPEX +5%', 'Dua asumsi memburuk bersamaan', '−USD 182,8 rb', 'Evaluasi ulang', 'neg']
      ];

      return frame(`<div class="finance-layout">
        <div>
          <div class="finance-stats ppt-fin-stats4">
            <div><div class="kicker">NPV DASAR (10%)</div><div class="big-num accent">+423 <small>rb</small></div></div>
            <div><div class="kicker">IRR DASAR</div><div class="big-num">11,99<small>%</small></div></div>
            <div><div class="kicker">ROI 10-TH</div><div class="big-num">79,76<small>%</small></div></div>
            <div><div class="kicker">PAYBACK</div><div class="big-num">5,73 <small>th</small></div></div>
          </div>
          ${chart}
          <div class="finance-assumptions">Arus kas kumulatif sebelum diskonto (USD ribu · Th 0–10). Pendapatan penuh <strong>USD 1,32 jt/th</strong> (USD 220/kW/bln; Th 1 utilisasi 80%); OPEX operasi USD 430 rb/th; reinvestasi Th 6 USD 180 rb.</div>
        </div>
        <div class="ppt-col-stack">
          <div class="ppt-panel">
            <span class="eyebrow">UJI SENSITIVITAS NPV (10 TAHUN · DISKONTO 10%)</span>
            <table class="ppt-mini-table" style="margin-top:10px">
              <thead><tr><th>Skenario</th><th>NPV</th><th>Status</th></tr></thead>
              <tbody>
                ${scenarios.map(s => `<tr><td><strong>${s[0]}</strong><div class="muted" style="font-size:9.5px">${s[1]}</div></td><td class="mono ${s[4]}"><strong>${s[2]}</strong></td><td><span class="ppt-tag ${s[4]}">${s[3]}</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          ${callout('<strong>Implikasi keputusan:</strong> kelayakan sangat sensitif terhadap tarif/utilisasi dan kenaikan CAPEX. Validasi kontrak tenant sebelum komitmen belanja besar.', 'orange')}
          <div class="ppt-action-row">
            <p class="chart-note" style="margin-top:0">Model sebelum pajak, tanpa utang, inflasi, atau nilai sisa; listrik diteruskan ke tenant.</p>
            <button class="qa-trigger-btn" data-qa-tab="finance">Rumus &amp; Tabel Th 0–10 ↗</button>
          </div>
        </div>
      </div>`);
    }

    /* SLIDE 7: SUMBER DAYA, VENDOR & MATRIKS RACI — Tampil penuh sekaligus */
    function resources() {
      const raciRows = [
        ['Charter', 'R', 'C', 'C', 'C', 'C', 'C', 'A', '–', '–', '–', '–'],
        ['Desain detail', 'I', 'A', 'C', 'C', '–', 'C', 'I', 'C', 'R', 'C', 'C'],
        ['Fabrikasi M&E', 'I', 'A', 'C', '–', 'C', '–', 'I', '–', 'C', 'R', '–'],
        ['Pondasi & modul', 'I', 'C', 'A', '–', '–', 'C', 'I', 'R', 'C', 'C', '–'],
        ['Instalasi daya/pendingin', 'I', 'A', 'C', '–', '–', 'C', 'I', 'R', 'C', 'R', '–'],
        ['Jaringan & BMS', 'I', 'C', 'C', 'A', '–', 'C', 'I', 'R', 'C', 'R', 'R'],
        ['SAT / IST', 'I', 'A', 'C', 'C', '–', 'C', 'I', 'C', 'R', 'R', '–'],
        ['Serah terima', 'R', 'C', 'C', 'C', '–', 'C', 'A', 'C', 'R', 'R', '–']
      ];
      return frame(`<div class="ppt-resources-grid">
        <div class="ppt-col-stack">
          <div class="ppt-kpi-strip">
            <div><span class="kicker">TIM INTERNAL</span><strong>6 Fungsi</strong><small>107 minggu-orang · USD 258 rb</small></div>
            <div><span class="kicker">PUNCAK B3</span><strong class="accent">91,7%</strong><small>22/24 minggu-orang</small></div>
            <div><span class="kicker">KONTRAK VENDOR</span><strong>97,7%</strong><small>porsi CAPEX langsung</small></div>
          </div>
          <div class="subtle-label" style="margin-top:4px">4 MITRA EKSTERNAL UTAMA</div>
          <div class="vendor-list">
            ${D.vendors.map(v => `<div class="vendor-card"><span class="vendor-code">${v[0]}</span><div><strong>${v[1]}</strong><p>${v[3]} · ${v[4]}</p></div><span class="vendor-price">${v[2]}</span></div>`).join('')}
          </div>
        </div>
        <div>
          <div class="subtle-label">MATRIKS RACI PAKET KERJA UTAMA (1 AKUNTABEL / BARIS)</div>
          <div class="table-wrap">
            <table class="raci-table ppt-raci">
              <thead><tr><th>PAKET KERJA</th>${['PM', 'ME', 'CM', 'NW', 'PC', 'HSE', 'SP', 'V1', 'V2', 'V3', 'V4'].map(v => `<th class="center">${v}</th>`).join('')}</tr></thead>
              <tbody>${raciRows.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td class="center"><span class="raci-badge ${v === 'A' ? 'a' : v === 'R' ? 'r' : ''}">${v}</span></td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="raci-explainer">
            <span><strong>R</strong> Melaksanakan</span><span><strong>A</strong> Akuntabilitas akhir</span><span><strong>C</strong> Dikonsultasikan</span><span><strong>I</strong> Diinformasikan</span><span><strong>SP</strong> Sponsor (DOE/SODI)</span>
            <button class="qa-trigger-btn" data-qa-tab="realworld" style="margin-left:auto">RACI Dunia Nyata 2026 ↗</button>
            <button class="qa-trigger-btn" data-qa-tab="org">Org Chart &amp; Comm ↗</button>
          </div>
        </div>
      </div>`);
    }

    /* SLIDE 8: RISK MATRIX 5x5 & 2 RISIKO KRITIS — Langsung tampil penuh tanpa klik */
    function risks() {
      let cells = '';
      for (let p = 5; p >= 1; p--) {
        cells += `<div class="heatmap-axis">${p}</div>`;
        for (let i = 1; i <= 5; i++) {
          const hits = D.risks.filter(a => a[2] === p && a[3] === i);
          cells += `<div class="heatmap-cell ${riskClass(p * i)} ${hits.length > 3 ? 'crowded' : ''}" title="Probabilitas ${p}, Dampak ${i}">${hits.map(a => `<span class="risk-point ${a[2] * a[3] >= 17 ? 'selected' : ''}" title="${a[0]} · ${e(a[1])} (Skor ${a[2] * a[3]})">${a[0]}</span>`).join('')}</div>`;
        }
      }
      cells += '<div></div>' + [1, 2, 3, 4, 5].map(v => `<div class="heatmap-axis">${v}</div>`).join('');

      const topRisks = D.risks.slice(0, 2);
      return frame(`<div class="risk-layout">
        <div>
          <div class="subtle-label">RISK MATRIX 5×5 (15 RISIKO · SKOR INHEREN P × I)</div>
          <div class="heatmap-wrap">
            <div class="axis-label">PROBABILITAS (P)</div>
            <div class="heatmap">${cells}</div>
          </div>
          <div class="heatmap-footer">DAMPAK (I)</div>
          <div class="risk-counts">
            <span><strong>2</strong> kritis (≥17)</span>
            <span><strong>6</strong> tinggi (10–16)</span>
            <span><strong>7</strong> sedang (5–9)</span>
            <span>· 8 risiko teratas = <strong>67,4%</strong> skor</span>
            <button class="qa-trigger-btn" data-qa-tab="risks" style="margin-left:auto">Full 15-Risk Register ↗</button>
          </div>
        </div>
        <div class="ppt-col-stack">
          <div class="subtle-label">PRIORITAS UTAMA · 2 RISIKO KRITIS (SKOR 20/25)</div>
          ${topRisks.map(r => `<div class="ppt-risk-card">
            <div class="ppt-risk-head"><span class="pill orange">${r[0]} · SKOR ${r[2] * r[3]}/25</span><span class="mono">Pemilik: ${r[4]} · P${r[2]} × I${r[3]}</span></div>
            <h3>${r[1]}</h3>
            <p><strong>Pemicu:</strong> ${r[5]}</p>
            <p><strong>Mitigasi:</strong> ${r[6]}</p>
          </div>`).join('')}
          ${callout('<strong>Simulasi W17 &amp; Relevansi Nyata 2026:</strong> keterlambatan 1 mgg di W17 menggeser serah terima ke <strong>W25</strong> (sisa 1 mgg ke W26). Risiko teratas R01–R03 &amp; R15 mencerminkan bottleneck nyata PORTS (izin FAST-41, daya AEP Ohio, &amp; clearance lahan eks-DOE).', 'orange')}
        </div>
      </div>`);
    }

    /* SLIDE 9: PENGENDALIAN MUTU, EVM & CHANGE CONTROL — 1 tampilan lengkap */
    function control() {
      const gates = [
        ['PABRIK', 'FAT', 'Inspeksi pabrik & spesifikasi sebelum kirim'],
        ['W21–W22', 'SAT', 'Verifikasi per sistem: pressure test, flushing & kelistrikan'],
        ['W23', 'IST + Beban', 'Uji integrasi, N+1 & 100% beban selama 4 jam'],
        ['W24', 'Serah Terima', 'Punch list kritis ditutup, as-built, manual & pelatihan']
      ];
      return frame(`<div class="ppt-control">
        <div class="ppt-gate-flow">
          ${gates.map(g => `<div class="ppt-gate-card"><span class="eyebrow">${g[0]}</span><h3>${g[1]}</h3><p>${g[2]}</p></div>`).join('')}
        </div>
        <div class="ppt-two-col" style="margin-top:18px">
          <div class="ppt-panel">
            <div class="ppt-panel-head">
              <span class="eyebrow">SINYAL EVM · SIMULASI W16 (BAC USD 4.318 RB)</span>
              <button class="qa-trigger-btn" data-qa-tab="evm">Rumus EVM &amp; Action Plan ↗</button>
            </div>
            <div class="ppt-evm-row">
              <div><small>SPI (EV/PV)</small><strong class="accent">0,929</strong><span>SV −USD 150 rb</span></div>
              <div><small>CPI (EV/AC)</small><strong class="accent">0,938</strong><span>CV −USD 130 rb</span></div>
              <div><small>EAC PROYEKSI</small><strong>4.606 <small>rb</small></strong><span>+287,9 rb di atas BAC</span></div>
            </div>
            <div class="ppt-evm-bars" aria-label="Perbandingan PV 2100, EV 1950, dan AC 2080 ribu USD">
              ${[
                ['PV', 2100, '#94a088'],
                ['EV', 1950, '#424c28'],
                ['AC', 2080, '#b9522a']
              ].map(b => `<div class="ppt-evm-bar-row"><span class="mono">${b[0]}</span><div class="mini-bar"><i style="width:${(b[1] / 2100 * 100).toFixed(1)}%;background:${b[2]}"></i></div><strong class="mono">${n(b[1])}</strong></div>`).join('')}
            </div>
            <p class="chart-note">Ambang SPI/CPI &lt;0,95 memicu evaluasi jadwal &amp; pengendalian biaya.</p>
          </div>
          <div class="ppt-panel">
            <span class="eyebrow">ALUR CHANGE CONTROL (BASELINE PROTECTION)</span>
            <ol class="ppt-steps">
              <li><strong>Ajukan &amp; nilai 5 aspek:</strong> lingkup, jadwal, biaya, sumber daya &amp; risiko.</li>
              <li><strong>Batas wewenang PM:</strong> ≤USD 25 rb dalam anggaran tanpa geser jalur kritis atau mutu/K3.</li>
              <li><strong>Persetujuan Sponsor/CCB:</strong> wajib bila melewati baseline W24 atau toleransi W26 (mis. skenario W27).</li>
            </ol>
          </div>
        </div>
      </div>`);
    }

    /* SLIDE 10: KESIMPULAN & KEPUTUSAN AKHIR */
    function conclusion() {
      return frame(`<div class="closing-story">
        <div class="closing-verdict">
          <span class="eyebrow">REKOMENDASI KELOMPOK 2</span>
          <h3>Lanjut<br><span>bersyarat.</span></h3>
          <p>500 kW IT · 24 minggu<br>USD 4,704 juta investasi awal · NPV +USD 423 rb</p>
          <div class="closing-thanks">Terima kasih.<br><span>Kami siap berdiskusi.</span></div>
        </div>
        <div>
          <div class="closing-prerequisites">
            <span class="eyebrow">PRASYARAT SEBELUM KOMITMEN UTAMA</span>
            <p><strong>Tapak &amp; izin</strong> tersedia · <strong>daya kampus &amp; slot produksi V3</strong> terkonfirmasi · <strong>antarmuka</strong> dibekukan W7 · <strong>tarif &amp; biaya</strong> tervalidasi.</p>
          </div>
          <div class="closing-steps">
            <div><span>01</span><strong>Lindungi W17</strong><p>Modul V1 dan peralatan M&amp;E V3 wajib siap bersamaan.</p></div>
            <div><span>02</span><strong>Buktikan W24</strong><p>Lulus SAT, IST 100% beban 4 jam, izin &amp; dokumen lengkap.</p></div>
            <div><span>03</span><strong>Evaluasi Replikasi (Menuju 2028–2029)</strong><p>Gunakan data kinerja aktual &amp; lessons learned pilot PAB-1 untuk skala kampus AI PORTS.</p></div>
          </div>
          <div class="ppt-checklist-strip">
            <span>✓ Charter &amp; DoD</span>
            <span>✓ WBS &amp; Gantt 24 Mgg</span>
            <span>✓ TCO, NPV, IRR, ROI</span>
            <span>✓ 6 Peran, 4 Vendor, RACI</span>
            <span>✓ 15 Risiko &amp; EVM W16</span>
            <button class="qa-trigger-btn" data-qa-tab="finance" style="margin-left:auto">Buka Bank Bukti Q&amp;A (Q) ↗</button>
          </div>
          <p class="chart-note" style="margin-top:12px">Kelompok 2 · Bagus Suhariadi · Alonso Elmoriza Avatara · Prana Wildan Fauzan · Farhan Taufik Qurrohim · S1 Teknik Telekomunikasi · Telkom University Jakarta</p>
        </div>
      </div>`);
    }

    return {
      renderers: {overview, charter, schedule, budget, finance, resources, risks, control, conclusion},
      handleClick() { return false; },
      beforeRender() {},
      snapshot() { return {}; },
      restore() {}
    };
  }
};
