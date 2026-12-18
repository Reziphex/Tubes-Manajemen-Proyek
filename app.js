/* Presentasi tanpa dependensi, API, font eksternal, maupun proses build. */
(() => {
  'use strict';
  const D = window.PAB;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const e = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const n = (v, digits = 0) => new Intl.NumberFormat('id-ID', {minimumFractionDigits:digits,maximumFractionDigits:digits}).format(v);
  const paths = {
    grid:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6z',
    notes:'M5 3h14v18H5zM9 7h6M9 11h6M9 15h4',
    expand:'M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5',
    shrink:'M3 8h5V3M16 3v5h5M21 16h-5v5M8 21v-5H3',
    play:'m8 5 11 7-11 7Z',left:'m14 6-6 6 6 6M8 12h12',right:'m10 6 6 6-6 6M4 12h12',
    close:'m6 6 12 12M6 18 18 6',external:'M14 3h7v7M21 3 11 13M10 3H4v17h17v-7',
    keyboard:'M2 5h20v14H2zM6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h4M7 16h10',
    clock:'M12 8v4l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
    reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6',spark:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z',
    target:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    chart:'M3 3v18h18M7 16v-4M12 16V7M17 16v-7',people:'M16 21v-3a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v3M13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0M22 21v-3a4 4 0 0 0-3-3.87M16 2.13a4 4 0 0 1 0 7.75',
    shield:'m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6zM8 12l3 3 5-6',flag:'M4 22V3M4 3c5-4 11 5 16 0v11c-5 5-11-4-16 0',
    check:'m5 12 4 4L19 6',bolt:'m13 2-9 12h7l-1 8L21 9h-8z',server:'M4 3h16v8H4zM4 13h16v8H4zM8 7h.01M8 17h.01M12 7h4M12 17h4',
    water:'M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13M9 15a3 3 0 0 0 3 3',network:'M12 8V3M4 17v-5h16v5M12 12v5M1 17h6v5H1zM9 17h6v5H9zM17 17h6v5h-6zM9 1h6v6H9z',
    book:'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
    printer:'M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name] || paths.spark}"/></svg>`;
  function hydrate(root = document) { $$('[data-icon]', root).forEach(el => {el.innerHTML = icon(el.dataset.icon);}); }
  const initial = Math.min(D.slides.length - 1, Math.max(0, (parseInt(location.hash.slice(1),10) || 1) - 1));
  const presenter = new URLSearchParams(location.search).get('presenter') === '1';
  const state = {index:initial,tabs:{charter:'scope',schedule:'gantt',budget:'budget',resources:'team',risks:'heatmap',control:'quality'},wbs:2,scenario:0,critical:false,risk:'R01',revenue:0,capex:0,cash:4,cashShift:false,test:0,qaTab:'finance',qaRiskFilter:'all',blankMode:null,laser:false};
  let channel, presenterWindow, toastTimeout, timerStarted = null, elapsed = 0, lastRemoteId = '';
  try { channel = new BroadcastChannel('pab1-presentation-' + location.pathname); channel.onmessage = ev => receive(ev.data); } catch (_) { /* Catatan tetap dapat dibuka pada browser tanpa BroadcastChannel. */ }
  const tabs = (group, items) => `<div class="tabs" role="tablist" aria-label="Detail ${e(group)}">${items.map(([value,label]) => `<button class="tab ${state.tabs[group]===value?'active':''}" role="tab" aria-selected="${state.tabs[group]===value}" aria-controls="tab-${group}" id="tab-btn-${group}-${value}" data-tab-group="${group}" data-tab-name="${value}">${label}</button>`).join('')}</div>`;
  const pane = (group, html) => `<div class="tab-content" id="tab-${group}" role="tabpanel" aria-labelledby="tab-btn-${group}-${state.tabs[group]}">${html}</div>`;
  const callout = (html, tone='') => `<div class="callout ${tone}">${html}</div>`;
  const title = slide => `<div class="slide-top"><div class="slide-top-left"><span class="eyebrow">${e(slide.tag)}</span>${slide.badge ? `<span class="slide-badge ${slide.badge === 'GOLDEN SLIDE' ? 'golden' : 'exec'}">${e(slide.badge)}</span>` : ''}</div><span class="slide-watermark">PORTS–PIKE · PAB-1 · ${e(slide.duration)}</span></div><h2>${e(slide.title)}</h2>`;
  const foot = (text,source) => `<div class="slide-foot"><span class="takeaway">${text}</span><span class="source-label">Sumber: Laporan PAB-1 · ${e(source)}</span></div>`;
  function rack(x,y,idx) {
    return `<g transform="translate(${x} ${y})"><polygon points="0,0 42,-23 77,-4 35,19" fill="#5f7669"/><polygon points="35,19 77,-4 77,112 35,135" fill="#243e33"/><polygon points="0,0 35,19 35,135 0,116" fill="#152e27"/><path d="M4 9 30 23v94L4 103Z" fill="#263f34"/>${Array.from({length:8},(_,i)=>`<path d="m6 ${18+i*11} 22 12" stroke="#728879" stroke-width="2"/><circle cx="25" cy="${27+i*11}" r="1.7" fill="${idx%2?'#d9e9a8':'#ef996c'}"/>`).join('')}<path d="m42 24 28-15v92l-28 15Z" fill="#304e40"/><path d="M46 28v76M52 25v76M58 22v76M64 19v76" stroke="#516c59" stroke-width="1"/><path d="m4 2 33 18 35-19" fill="none" stroke="#9bab92" stroke-width="1.5"/></g>`;
  }
  function hallArt(){
    return `<svg viewBox="0 0 600 430" role="img" aria-labelledby="hall-art-title"><title id="hall-art-title">Ilustrasi konseptual data hall modular empat rak, sistem daya, dan pendinginan</title><defs><pattern id="floor-grid" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .55 -1 .55 300 80)"><path d="M30 0H0v30" fill="none" stroke="#d7ddcd" stroke-width="1"/></pattern><filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="12"/></filter></defs><ellipse cx="314" cy="335" rx="210" ry="44" fill="#20392a" opacity=".1" filter="url(#shadow)"/><path d="m50 248 246-136 255 139-246 139Z" fill="#e0e5d7"/><path d="m50 248 255 139v14L50 262Z" fill="#b4c2ac"/><path d="m305 387 246-136v14L305 401Z" fill="#94a98e"/><path d="m50 248 246-136 255 139-246 139Z" fill="url(#floor-grid)"/><path d="m92 246 204-113 213 116-204 112Z" fill="none" stroke="#f9fcf0" stroke-width="4"/><path d="M95 251 304 367 506 256" fill="none" stroke="#df603a" stroke-width="5"/>${rack(267,126,0)}${rack(213,156,1)}${rack(159,186,2)}${rack(105,216,3)}<g transform="translate(388 225)"><path d="m0 0 45-25 43 24-45 25Z" fill="#d9e3cb"/><path d="m0 0 43 24v56L0 57Z" fill="#a2bba0"/><path d="m43 24 45-25v56L43 80Z" fill="#708c72"/><path d="m9 14 25 14v33L9 47Z" fill="#c9d9bb"/><path d="m53 28 25-14v31L53 59Z" fill="#243d30"/><path d="m57 31 16-9M57 38l16-9M57 45l16-9" stroke="#b0c8a1" stroke-width="2"/><circle cx="21" cy="40" r="9" fill="none" stroke="#5e8467" stroke-width="2"/></g><path d="m342 181 44 24 1 22" fill="none" stroke="#df603a" stroke-width="4"/><path d="m323 193 43 24v27" fill="none" stroke="#89a7a0" stroke-width="4"/><path d="m303 110 31-17 67 37" fill="none" stroke="#a8b5a1" stroke-dasharray="4 5"/><text x="407" y="136" fill="#728171" font-family="monospace" font-size="10">N+1 READY</text><path d="M92 303v24l75 41" fill="none" stroke="#a8b5a1" stroke-dasharray="4 5"/><circle cx="93" cy="302" r="4" fill="#df603a"/><text x="166" y="381" fill="#728171" font-family="monospace" font-size="9">4 RAK × 125 kW</text></svg>`;
  }
  function cover(){
    return `<div class="editorial-cover-bar"><span class="cover-meta-left">Semester Ganjil 2026/2027</span><p class="cover-meta-brief">Rencana Proyek Pilot Data Hall Modular 500 kW IT · Kawasan PORTS–Pike Technology Campus, Piketon, Ohio (Groundbreaking 2026)</p><span class="cover-meta-right">Kelompok 2 · PAB-1</span></div><div class="editorial-hero"><h1 class="sr-only">PAB-1: PORTS–Pike Technology Campus, Pilot Data Hall 500 kW dalam 24 Minggu</h1><div class="cover-monument" aria-hidden="true">PAB–1</div><div class="cover-art editorial-art">${hallArt()}</div><div class="editorial-metrics-strip"><span><strong>500 kW IT</strong>Pilot 4 rak × 125 kW (Ekosistem 10 GW)</span><span><strong>24 Minggu</strong>Baseline W24 · 18 Jun 2027</span><span><strong>USD 4,704 Juta</strong>Investasi awal · ≈ Rp77,62 M</span><span><strong>PUE ≤ 1,25</strong>Target desain · Conditional GO</span></div></div><div class="cover-bottom"><div class="cover-team">${D.team.map(t=>`<div class="cover-person">${e(t.name)}<small>${t.nim}</small></div>`).join('')}</div><div class="cover-academic">S1 Teknik Telekomunikasi · Fakultas Teknik Elektro · Telkom University Jakarta<br>Dosen: Dr. I Ketut Agung Enriko, S.T., M.Sc. · <span>Pilot akademik berbasis proyek nyata PORTS (2026)</span></div></div>`;
  }
  function overview(){
    const items=[['Project charter','Tujuan, lingkup, dan bukti penerimaan',2],['WBS & Gantt chart','Pekerjaan, dependensi, dan jalur kritis',3],['Cost & financial analysis','Alokasi biaya, arus kas, dan kelayakan',4],['Resource plan & RACI','Kapasitas tim, vendor, dan akuntabilitas',6],['Risk management','Pemicu, mitigasi, dan pengendalian',7]];
    return `<p class="lede">Pilot data hall untuk menguji integrasi daya, pendinginan cair, dan konektivitas sebelum replikasi.</p><div class="slide-body"><div class="overview-layout"><div class="overview-summary"><div class="kicker">PILOT INFRASTRUKTUR AI</div><div class="big-num" style="margin-top:13px">500 <small>kW IT</small></div><p>Fasilitas siap menerima perangkat komputasi, dengan sistem yang diuji bersama.</p><div class="overview-metrics"><div><strong>24 <span style="font-size:13px">minggu</span></strong><small>BASELINE WAKTU</small></div><div><strong>4,704 <span style="font-size:12px">jt</span></strong><small>INVESTASI · USD</small></div></div></div><div class="overview-list">${items.map((a,i)=>`<button class="overview-item" data-goto="${a[2]}"><span class="num">0${i+1}</span><div><h3>${a[0]}</h3><p>${a[1]}</p></div>${icon('right')}</button>`).join('')}</div></div></div>${foot('Keputusan awal: layak bersyarat, dengan NPV dasar positif.','Ringkasan Eksekutif')}`;
  }
  function charter(){
    const acceptance=state.tabs.charter==='acceptance';
    return `<p class="lede">500 kW IT, selesai W24, dan lulus pengujian integrasi sebelum diserahterimakan.</p><div class="slide-body">${tabs('charter',[['scope','Target & lingkup'],['acceptance','Bukti penerimaan']])}${pane('charter',`<div class="target-layout"><div><div class="target-metrics"><div class="stat"><div class="kicker">KAPASITAS IT</div><div class="big-num">500 <small>kW</small></div><p>4 rak × 125 kW</p></div><div class="stat"><div class="kicker">SERAH TERIMA</div><div class="big-num">W24</div><p>18 Juni 2027 · ilustratif</p></div><div class="stat"><div class="kicker">BATAS INVESTASI</div><div class="big-num">4,704 <small>jt</small></div><p>USD, termasuk kontingensi</p></div><div class="stat"><div class="kicker">PUE DESAIN</div><div class="big-num">≤1,25</div><p>±625 kW daya fasilitas</p></div></div></div><div>${acceptance?`<ul class="detail-list"><li>${icon('check')}<div><strong>100% beban selama 4 jam</strong><p>IST dan load bank tanpa gangguan.</p></div></li><li>${icon('check')}<div><strong>Redundansi N+1 terverifikasi</strong><p>UPS serta pompa/CDU; uji perpindahan daya.</p></div></li><li>${icon('check')}<div><strong>Izin, dokumen, dan pelatihan lengkap</strong><p>As-built, manual, inspeksi akhir, dan punch list kritis ditutup.</p></div></li></ul>`:`<ul class="detail-list"><li>${icon('server')}<div><strong>Fasilitas lengkap</strong><p>Modul, sipil, daya, pendingin cair, dua rute fiber, BMS/DCIM, dan keamanan.</p></div></li><li>${icon('shield')}<div><strong>Tapak dan daya siap digunakan</strong><p>Izin bertahap serta slot fabrikasi delapan minggu harus dikonfirmasi.</p></div></li></ul><div class="callout row-gap">Di luar lingkup: GPU/server, pembangkit kampus, remediasi, dan operasi setelah serah terima.</div>`}<div class="gate-row"><div class="gate"><strong>G1 <span class="accent">/ W1</span></strong><p>Charter & asumsi diterima</p></div><div class="gate"><strong>G2 <span class="accent">/ W11</span></strong><p>Desain & antarmuka ditinjau</p></div><div class="gate"><strong>G3 <span class="accent">/ W20</span></strong><p>Instalasi aman untuk SAT</p></div></div></div></div>`)}</div>${foot('Nol LTI; izin wajib tersedia sebelum pekerjaan yang diaturnya.','Laporan §1')}`;
  }
  function gantt(){
    return `<div class="gantt-toolbar"><div class="legend"><span><i></i> Memuat aktivitas kritis</span><span><i class="green"></i> Memiliki float</span></div><label class="toggle"><input type="checkbox" id="critical-toggle" ${state.critical?'checked':''}> Sorot kelompok kritis</label></div><div class="gantt-scroll"><div class="gantt-table"><div class="gantt-head"><span>KELOMPOK AKTIVITAS</span>${Array.from({length:24},(_,i)=>`<span>${i+1}</span>`).join('')}</div>${D.gantt.map((r,i)=>`<div class="gantt-row"><span class="gantt-label">${r.label}</span><button class="gantt-bar ${r.critical?'critical':''} ${i===10?'last':''}" style="grid-column:${r.start+1} / ${r.end+2};${state.critical&&!r.critical?'opacity:.18':''}" data-gantt="${i}" title="${e(r.label)} · W${r.start}–W${r.end}" aria-label="${e(r.label)} W${r.start} sampai W${r.end}"></button></div>`).join('')}</div></div><div class="gantt-detail" id="gantt-detail">Klik batang untuk detail · <strong>Akhir W17:</strong> modul dan M&E siap · <strong>W24:</strong> serah terima.</div>`;
  }
  function wbs(){
    const w=D.wbs[state.wbs];
    return `<div class="wbs-layout"><div class="wbs-pick">${D.wbs.map((v,i)=>`<button class="wbs-button ${i===state.wbs?'active':''}" data-wbs="${i}"><span class="wbs-number">0${v.id}</span><span>${v.title}</span><small>${v.weeks}</small></button>`).join('')}</div><div class="wbs-detail"><div class="subtle-label">WBS ${w.id} · ${w.weeks} · ${e(w.owner)}</div><h3>${w.title}</h3><p>${w.description}</p>${w.items.map(a=>`<div class="activity-row"><span>${a[0]}</span><span>${a[1]}</span><small>${a[2]}</small></div>`).join('')}</div></div>`;
  }
  function critical(){
    const a=D.scenarios[state.scenario], diff=a.finish-24, remain=26-a.finish;
    return `<div class="critical-layout"><div class="critical-paths"><div class="path-box"><span class="path-index">A</span><div><strong>Peralatan M&E · V3</strong><p>BoD → PO W9 → fabrikasi & kirim W10–W17</p></div></div><div class="path-box"><span class="path-index">B</span><div><strong>Modul prefab · V1</strong><p>Award W9 → fabrikasi W10–W15 → pasang W16–W17</p></div></div><div class="convergence"><div><strong>Akhir W17</strong><p>Kedua cabang harus siap</p></div>${icon('target')}</div><div class="path-after">Instalasi W18–W20 · SAT W21–W22<br>IST & inspeksi W23 · serah terima W24</div></div><div class="scenario-panel"><label class="kicker" for="scenario-select">UJI SKENARIO JADWAL</label><select id="scenario-select">${D.scenarios.map((v,i)=>`<option value="${i}" ${i===state.scenario?'selected':''}>${v.name}</option>`).join('')}</select><div class="scenario-stats"><div><small>SERAH TERIMA</small><strong class="${remain<0?'accent':''}">W${a.finish}</strong><small>${diff?`+${diff} minggu dari baseline`:'Sesuai baseline'}</small></div><div><small>CADANGAN TERSISA</small><strong>${remain<0?'−'+Math.abs(remain):remain}</strong><small>${remain<0?'minggu melewati toleransi':'minggu menuju W26'}</small></div></div>${callout(a.desc,remain<0?'red':'')}<div class="chart-note">Instalasi mulai W${a.installation}. Hasil mengikuti jaringan WBS laporan.</div></div></div>`;
  }
  function schedule(){
    const t=state.tabs.schedule;
    return `<p class="lede">Baseline 18 Juni 2027. Toleransi dua minggu hingga 2 Juli 2027 melalui persetujuan.</p><div class="slide-body">${tabs('schedule',[['gantt','Gantt 24 minggu'],['wbs','WBS level 2'],['critical','Jalur kritis & simulasi']])}${pane('schedule',t==='gantt'?gantt():t==='wbs'?wbs():critical())}</div>${foot('Lindungi konvergensi W17 agar instalasi W18 tetap dimulai.','Laporan §2')}`;
  }
  function budgetBreakdown(){
    return `<div class="budget-layout"><div><div class="donut-area"><div class="donut" role="img" aria-label="CAPEX langsung 82,1 persen, kontingensi 8,2 persen, OPEX proyek 9,7 persen"><div class="donut-label"><small>TOTAL INVESTASI</small><strong>4,704</strong><small>JUTA USD</small></div></div><div class="budget-legend">${[['CAPEX langsung',3860000,'#1e302b','82,1%'],['Kontingensi',386000,'#df603a','8,2%'],['OPEX proyek',458000,'#a6b6a4','9,7%']].map((a,i)=>`<button class="budget-part" data-budget="${i}" title="Detail ${a[0]}"><i style="background:${a[2]}"></i><span>${a[0]}<strong>${n(a[1]/1000)} rb</strong><span class="muted">${a[3]}</span></span></button>`).join('')}</div></div>${callout('<strong>≈ Rp77,62 miliar</strong><br>Kurs asumsi Rp16.500/USD. Kontingensi dilepas melalui persetujuan.')}<div class="chart-note">OPEX proyek adalah biaya pelaksanaan selama 24 minggu.</div></div><div><div class="subtle-label">CAPEX LANGSUNG · USD RIBU</div><div class="capex-list">${D.capex.map((a,i)=>`<button class="capex-item" data-capex="${i}" aria-label="${a[0]}, USD ${n(a[1]*1000)}"><span>${a[0]}</span><strong>${n(a[1])}</strong><span class="mini-bar"><i style="width:${a[1]/1100*100}%"></i></span></button>`).join('')}</div><div class="chart-note"><span class="accent">●</span> Tiga paket terbesar = <strong>69,9%</strong> CAPEX langsung.</div></div></div>`;
  }
  function cashChart(){
    const vals=[...D.cash];if(state.cashShift){vals[4]+=108;vals[5]-=108;}
    const cumulative=[];vals.reduce((a,v,i)=>(cumulative[i]=a+v,a+v),0);
    const max=1800, base=245, barW=50;
    return `<svg class="chart-svg" viewBox="0 0 600 290" role="img" aria-label="Arus kas enam periode empat minggu. Puncak pada B5, USD ${n(vals[4])} ribu.">${[0,500,1000,1500].map(v=>`<line x1="42" y1="${base-v/max*205}" x2="588" y2="${base-v/max*205}" class="chart-grid"/><text x="30" y="${base-v/max*205+4}" text-anchor="end">${n(v)}</text>`).join('')}${vals.map((v,i)=>{const x=64+i*87,h=v/max*205;return `<g class="chart-click" tabindex="0" role="button" aria-label="B${i+1}, USD ${n(v)} ribu" data-cash="${i}"><rect x="${x}" y="${base-h}" width="${barW}" height="${h}" rx="4" fill="${i===state.cash?'#df603a':'#a5bba1'}"/><text x="${x+25}" y="${base-h-10}" text-anchor="middle" class="label-strong">${n(v,1)}</text><text x="${x+25}" y="268" text-anchor="middle">B${i+1}</text></g>`;}).join('')}</svg><div class="chart-note">Satuan USD ribu · B1–B6 masing-masing 4 minggu · kontingensi di luar grafik.</div><div class="cash-cumulative" style="display:none">${cumulative.join(',')}</div>`;
  }
  function cashflow(){
    const vals=[...D.cash];if(state.cashShift){vals[4]+=108;vals[5]-=108;}
    const i=state.cash, cum=vals.slice(0,i+1).reduce((a,v)=>a+v,0);
    return `<div class="chart-row"><div>${cashChart()}<label class="toggle row-gap"><input type="checkbox" id="cash-shift" ${state.cashShift?'checked':''}> Simulasi: 20% termin V3 dari B6 dipercepat ke B5</label></div><div class="cash-detail"><span class="pill orange">B${i+1} · W${i*4+1}–W${i*4+4}</span><div class="big-num">${n(vals[i],1)} <small>rb</small></div><p>USD yang dibutuhkan pada periode ini.<br>Kumulatif: <strong>USD ${n(cum,1)} ribu.</strong></p>${callout(i===4?`Puncak pendanaan. ${state.cashShift?'Naik USD 108 ribu akibat pergeseran termin.':'34,6% biaya proyek sebelum kontingensi.'}`:'Cocokkan ketersediaan dana dengan milestone pembayaran kontrak.')}<p class="chart-note" style="margin-top:16px">Total biaya sebelum cadangan tetap USD 4.318.000.</p></div></div>`;
  }
  function budget(){
    return `<p class="lede">Biaya fasilitas, biaya pelaksanaan, dan cadangan direkonsiliasi dalam satu investasi awal.</p><div class="slide-body">${tabs('budget',[['budget','Alokasi & paket CAPEX'],['cashflow','Arus kas & pendanaan']])}${pane('budget',state.tabs.budget==='budget'?budgetBreakdown():cashflow())}</div>${foot('Prioritas pengadaan: modul, peralatan daya, dan pendinginan.','Laporan §3.1–3.4')}`;
  }
  const CF=[-4704000,626000,890000,890000,890000,890000,710000,890000,890000,890000,890000];
  const baseNPV=CF.reduce((sum,v,i)=>sum+v/1.1**i,0);
  const pvRevenue=Array.from({length:10},(_,i)=>1320000*(i===0?.8:1)/1.1**(i+1)).reduce((a,v)=>a+v,0);
  function npv(){return baseNPV+state.revenue/100*pvRevenue-state.capex/100*4246000;}
  function investmentChart(){
    const cumulative=[];CF.reduce((a,v,i)=>(cumulative[i]=(a+v)/1000,a+v),0);
    const x=i=>55+i*45, y=v=>27+(4000-v)/9000*188;
    const points=cumulative.map((v,i)=>`${x(i)},${y(v)}`).join(' ');
    return `<svg class="chart-svg" viewBox="0 0 530 255" role="img" aria-label="Arus kas bersih kumulatif, dari minus USD 4,704 juta pada tahun nol, pulih pada tahun keenam, menjadi USD 3,752 juta pada tahun kesepuluh.">${[-4000,-2000,0,2000,4000].map(v=>`<line class="chart-grid" x1="51" y1="${y(v)}" x2="514" y2="${y(v)}"/><text x="42" y="${y(v)+4}" text-anchor="end">${n(v)}</text>`).join('')}<line x1="51" y1="${y(0)}" x2="514" y2="${y(0)}" stroke="#a9b69f" stroke-dasharray="4 4"/><polygon points="55,${y(0)} ${points} 505,${y(0)}" fill="#dfe7d7" opacity=".5"/><polyline points="${points}" stroke="#2d584a" stroke-width="3" fill="none"/>${cumulative.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${i===6?6:3}" fill="${i===6?'#df603a':'#2d584a'}"/><text x="${x(i)}" y="238" text-anchor="middle">${i}</text>`).join('')}<text x="${x(6)+9}" y="${y(cumulative[6])-13}" style="fill:#c04e2c;font-size:10px">Pulih pada tahun ke-6</text></svg><div class="chart-note">Arus kas kumulatif sebelum diskonto · USD ribu · tahun 0–10.</div>`;
  }
  function finance(){
    const value=npv();
    return `<p class="lede">Horizon 10 tahun, diskonto 10%. Keputusan bergantung pada tarif, kapasitas berbayar, dan CAPEX.</p><div class="slide-body"><div class="finance-layout"><div><div class="finance-stats"><div><div class="kicker">NPV DASAR · USD</div><div class="big-num accent">+423 <small>rb</small></div></div><div><div class="kicker">IRR DASAR</div><div class="big-num">11,99<small>%</small></div></div><div><div class="kicker">PAYBACK SEDERHANA</div><div class="big-num">5,73 <small>th</small></div></div></div>${investmentChart()}<div class="finance-assumptions"><strong>USD 220/kW/bulan</strong> · utilisasi 80% pada tahun 1, lalu 100%.<br>OPEX operasi USD 430 rb/tahun · reinvestasi USD 180 rb pada tahun 6.<br>Listrik diteruskan ke tenant; sebelum pajak, tanpa utang, inflasi, atau nilai sisa.</div></div><div class="sensitivity-panel"><div><span class="eyebrow" style="color:var(--green)">SIMULASI SENSITIVITAS</span><p class="chart-note">Geser asumsi untuk menguji batas kelayakan.</p></div><div><label class="slider-label" for="revenue-slider">Perubahan pendapatan <output id="revenue-output">${state.revenue>0?'+':''}${state.revenue}%</output></label><input type="range" id="revenue-slider" min="-10" max="10" value="${state.revenue}" step="1"><div class="range-limits"><span>−10%</span><span>+10%</span></div></div><div><label class="slider-label" for="capex-slider">Kenaikan CAPEX total <output id="capex-output">+${state.capex}%</output></label><input type="range" id="capex-slider" min="0" max="10" value="${state.capex}" step="1"><div class="range-limits"><span>0%</span><span>+10%</span></div></div><div class="preset-buttons"><button class="preset" data-preset="0,0">Reset dasar</button><button class="preset" data-preset="-5,5">Pend. −5% · CAPEX +5%</button></div><div class="npv-result ${value<0?'negative':'positive'}" id="npv-result" aria-live="polite"><span class="kicker">NPV SIMULASI · USD</span><div class="big-num" id="npv-value">${value>=0?'+':'−'}${n(Math.abs(value))}</div><span class="pill ${value<0?'red':''}" id="npv-status">${value<0?'NPV negatif · evaluasi ulang':'NPV positif · layak bersyarat'}</span></div><p class="sensitivity-note">Perubahan CAPEX diterapkan pada USD 4,246 juta. Biaya operasi dan reinvestasi tetap.</p></div></div></div>${foot('Pendapatan −5% dan CAPEX +5% → NPV sekitar −USD 183 ribu.','Laporan §3.5–3.10')}`;
  }
  function teamResources(){
    return `<div class="resources-layout"><div><div class="subtle-label">TIM PELAKSANA · 6 FUNGSI INTERNAL</div><div class="role-list">${D.roles.map(r=>`<div class="role-row"><span class="role-code">${r[0]}</span><span>${r[1]}</span><small>${r[2]} minggu-orang</small></div>`).join('')}</div><p class="chart-note">Total <strong>107 minggu-orang</strong> · USD 258.000 · masuk OPEX proyek.</p></div><div><div class="subtle-label">MITRA EKSTERNAL · NILAI KONTRAK USD</div><div class="vendor-list">${D.vendors.map(v=>`<div class="vendor-card"><span class="vendor-code">${v[0]}</span><div><strong>${v[1]}</strong><p>${v[3]} · ${v[4]}</p></div><span class="vendor-price">${v[2]}</span></div>`).join('')}</div>${callout('<strong>97,7% CAPEX langsung</strong> melalui kontrak eksternal. Batas lingkup dan antarmuka vendor harus jelas.')}<div class="chart-note">Enam personel proyek adalah asumsi organisasi pelaksanaan; empat mahasiswa adalah tim penyusun.</div></div></div>`;
  }
  function raci(){
    const rows=[['Charter','R','C','C','C','C','C','A','–','–','–','–'],['Desain detail','I','A','C','C','–','C','I','C','R','C','C'],['Fabrikasi M&E','I','A','C','–','C','–','I','–','C','R','–'],['Pondasi & modul','I','C','A','–','–','C','I','R','C','C','–'],['Instalasi daya / pendingin','I','A','C','–','–','C','I','R','C','R','–'],['Jaringan & BMS','I','C','C','A','–','C','I','R','C','R','R'],['SAT / IST','I','A','C','C','–','C','I','C','R','R','–'],['Serah terima','R','C','C','C','–','C','A','C','R','R','–']];
    return `<div class="table-wrap"><table class="raci-table"><caption class="sr-only">Ringkasan matriks RACI paket kerja proyek</caption><thead><tr><th>PAKET KERJA</th>${['PM','ME','CM','NW','PC','HSE','SP','V1','V2','V3','V4'].map(v=>`<th class="center">${v}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td class="center"><span class="raci-badge ${v==='A'?'a':v==='R'?'r':''}">${v}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="raci-explainer"><span><strong>R</strong> Melaksanakan</span><span><strong>A</strong> Akuntabilitas akhir</span><span><strong>C</strong> Dikonsultasikan</span><span><strong>I</strong> Diinformasikan</span></div><div class="table-note">SP = Sponsor. Ringkasan paket mengikuti matriks laporan; pembagian beberapa R harus dituangkan dalam kontrak. Setiap baris memiliki tepat satu A.</div>`;
  }
  function capacity(){
    return `<div class="capacity-layout"><div class="table-wrap"><table class="capacity-table"><caption class="sr-only">Keterisian kapasitas internal setiap periode empat minggu</caption><thead><tr><th>PERAN</th>${[1,2,3,4,5,6].map(v=>`<th class="center">B${v}</th>`).join('')}</tr></thead><tbody>${D.workload.map((row,i)=>`<tr><td>${D.roles[i][0]}</td>${row.map(v=>`<td class="capacity-cell" style="background:${['#f3f4ee','#e5ebdf','#cbdcc5','#91af91','#2d584a'][v]};color:${v===4?'white':'#2d584a'}">${v*25}%</td>`).join('')}</tr>`).join('')}<tr><td><strong>TOTAL</strong></td>${[9,18,22,19,20,19].map(v=>`<td class="center"><strong>${v}/24</strong></td>`).join('')}</tr></tbody></table><div class="chart-note">100% = 4 minggu-orang per periode. Kapasitas tim = 24 minggu-orang.</div></div><div><span class="pill orange">PUNCAK B3</span><div class="big-num" style="margin:15px 0">91,7<small>%</small></div><p class="short-text">Lima peran sudah penuh. Sisa kapasitas ada pada NW dan perlu dinilai kecocokan kompetensinya.</p><div class="callout row-gap">W18–W20: konfirmasi dua field service engineer V3 dan dukungan V2 untuk pekerjaan daya serta pendingin yang paralel.</div></div></div>`;
  }
  function resources(){
    const t=state.tabs.resources;
    return `<p class="lede">Sponsor memberi persetujuan. PM mengintegrasikan enam fungsi internal dan koordinasi empat vendor.</p><div class="slide-body">${tabs('resources',[['team','Tim & vendor'],['raci','Matriks RACI'],['capacity','Kapasitas personel']])}${pane('resources',t==='team'?teamResources():t==='raci'?raci():capacity())}</div>${foot('Setiap hasil memiliki satu A; kapasitas diperiksa per keahlian.','Laporan §4')}`;
  }
  const riskClass = score => score>=17?'critical':score>=10?'high':score>=5?'medium':'low';
  function heatmap(){
    const r=D.risks.find(v=>v[0]===state.risk),score=r[2]*r[3];
    let cells='';for(let p=5;p>=1;p--){cells+=`<div class="heatmap-axis">${p}</div>`;for(let i=1;i<=5;i++){const hits=D.risks.filter(a=>a[2]===p&&a[3]===i);cells+=`<div class="heatmap-cell ${riskClass(p*i)} ${hits.length>3?'crowded':''}" title="Probabilitas ${p}, dampak ${i}">${hits.map(a=>`<button class="risk-point ${state.risk===a[0]?'selected':''}" data-risk="${a[0]}" title="${a[0]} · ${e(a[1])}" aria-label="${a[0]} ${e(a[1])}, skor ${a[2]*a[3]}">${a[0]}</button>`).join('')}</div>`;}}
    cells+='<div></div>'+[1,2,3,4,5].map(v=>`<div class="heatmap-axis">${v}</div>`).join('');
    return `<div class="risk-layout"><div><div class="heatmap-wrap"><div class="axis-label">PROBABILITAS (P)</div><div class="heatmap">${cells}</div></div><div class="heatmap-footer">DAMPAK (I)</div><div class="risk-counts"><span><strong>2</strong> kritis</span><span><strong>6</strong> tinggi</span><span><strong>7</strong> sedang</span></div><p class="chart-note">Klik ID risiko. Skor inheren = P × I, sebelum mitigasi.</p></div><div class="risk-detail"><span class="pill ${score>=17?'orange':''}">${r[0]} · SKOR ${score}/25</span><h3>${r[1]}</h3><div class="risk-meta">PEMILIK ${r[4]} · P ${r[2]} × I ${r[3]}</div><h4>Pemicu</h4><p>${r[5]}</p><h4>Respons</h4><p>${r[6]}</p></div></div>`;
  }
  function fishbone(){
    const groups=[{x:120,top:true,title:'MATERIAL / PASOKAN',lines:['R01 · M&E lewat W17','R08 · vendor EPC gagal']},{x:340,top:true,title:'METODE / DESAIN',lines:['R04 · antarmuka berbeda','R09 · SAT / IST gagal']},{x:560,top:true,title:'LINGKUNGAN / IZIN',lines:['R02 · izin belum siap','R06, R15 · cuaca / tapak']},{x:170,top:false,title:'PERSONEL / KERJA',lines:['R07 · lifting tidak aman','Konflik ME · W18–W20']},{x:410,top:false,title:'PERALATAN / DAYA',lines:['R03 · daya belum siap','R05 · pendingin bocor']},{x:640,top:false,title:'PENGUKURAN / UJI',lines:['R10 · bukti rute fiber','R12 · PUE meleset']}];
    return `<svg class="chart-svg analysis-svg" viewBox="0 0 900 315" role="img" aria-label="Fishbone perencanaan penyebab keterlambatan PAB-1: pasokan, metode, izin, personel, peralatan, dan pengukuran"><path d="M45 155H745" stroke="#2d584a" stroke-width="3"/>${groups.map(a=>{const endpoint=a.top?72:242,connect=a.x+70,ty=a.top?30:278;return `<path d="M${a.x} ${endpoint} ${connect} 155" stroke="#9aaa96" stroke-width="2"/><text x="${a.x-42}" y="${ty}" style="font-size:11px;font-weight:bold;fill:#2d584a">${a.title}</text>${a.lines.map((v,i)=>`<text class="fish-label" x="${a.x-42}" y="${a.top?50+i*16:297+i*16}">${v}</text>`).join('')}`;}).join('')}<path d="m738 147 13 8-13 8" fill="none" stroke="#2d584a" stroke-width="2"/><rect x="755" y="113" width="140" height="83" rx="8" fill="#f9e8de"/><text x="825" y="143" text-anchor="middle" style="fill:#b64f2d;font-weight:600">SERAH TERIMA</text><text x="825" y="164" text-anchor="middle" style="fill:#b64f2d;font-weight:600">MELEWATI W24</text><text x="825" y="183" text-anchor="middle" style="font-size:9px">Dampak yang dicegah</text></svg><div class="callout row-gap">Prioritas: lindungi kesiapan akhir W17, izin sebelum pekerjaan, dan kelulusan SAT akhir W22.</div><p class="chart-note">Pengelompokan visual merangkum risk register dan analisis jadwal; bukan hasil investigasi kejadian aktual.</p>`;
  }
  function pareto(){
    const risks=[...D.risks].sort((a,b)=>b[2]*b[3]-a[2]*a[3]||a[0].localeCompare(b[0]));let cumulative=0;
    const points=risks.map((r,i)=>{cumulative+=r[2]*r[3];return `${55+i*47+15},${230-cumulative/172*190}`;}).join(' ');
    return `<div class="two-col" style="grid-template-columns:1.8fr .7fr;align-items:center"><div><svg class="chart-svg" viewBox="0 0 800 285" role="img" aria-label="Pareto 15 risiko. Delapan risiko kritis dan tinggi mencakup 67,4 persen total skor 172.">${[0,10,20].map(v=>`<line class="chart-grid" x1="42" y1="${230-v/25*190}" x2="770" y2="${230-v/25*190}"/><text x="30" y="${234-v/25*190}" text-anchor="end">${v}</text>`).join('')}<line x1="42" y1="78" x2="770" y2="78" stroke="#c3a26e" stroke-dasharray="5 5"/><text x="770" y="68" text-anchor="end">80% kumulatif</text>${risks.map((r,i)=>`<rect x="${55+i*47}" y="${230-r[2]*r[3]/25*190}" width="30" height="${r[2]*r[3]/25*190}" rx="3" fill="${i<2?'#df603a':i<8?'#819c7d':'#c9d5bf'}"/><text x="${70+i*47}" y="251" text-anchor="middle" style="font-size:10px">${r[0]}</text><text x="${70+i*47}" y="${222-r[2]*r[3]/25*190}" text-anchor="middle">${r[2]*r[3]}</text>`).join('')}<polyline points="${points}" fill="none" stroke="#2d584a" stroke-width="2.5"/>${points.split(' ').map(v=>{const [x,y]=v.split(',');return `<circle cx="${x}" cy="${y}" r="3" fill="#2d584a"/>`;}).join('')}<text x="770" y="28" text-anchor="end">100%</text><text x="42" y="278">Batang: skor P × I · Garis: porsi kumulatif</text></svg></div><div><div class="kicker">8 RISIKO PRIORITAS</div><div class="big-num accent" style="margin:14px 0">67,4<small>%</small></div><p class="short-text">Dua kritis dan enam tinggi dari total 172 poin skor.</p><div class="callout row-gap">Ambang 80% baru terlewati pada urutan ke-11: <strong>81,4%</strong>.</div><p class="chart-note">Skor adalah prioritas penilaian, bukan probabilitas kerugian yang dapat dijumlahkan.</p></div></div>`;
  }
  function whys(){
    return `<div class="two-col"><div><span class="pill orange">R01 · PERALATAN DATANG LEWAT W17</span><div class="why-list">${['Slot produksi awal terlewat.','Gambar kerja vendor belum disetujui.','Spesifikasi dan antarmuka belum tervalidasi.','Validasi teknis belum menjadi syarat keputusan sebelum PO.','Pelepasan pengadaan belum mensyaratkan bukti kesiapan teknis dan reservasi slot.'].map(v=>`<div class="why-step">${v}</div>`).join('')}</div></div><div><div class="kicker">HIPOTESIS YANG PERLU DIUJI</div><h3 style="font-size:26px;margin:16px 0">Buktikan akar sebab sebelum mengubah proses.</h3><p class="short-text">ME dan PC memeriksa log persetujuan gambar, tanggal PO, serta bukti slot produksi V3.</p>${callout('<strong>Jika terkonfirmasi:</strong> jadikan gambar siap dan slot terpesan sebagai syarat keputusan pengadaan.')}<p class="chart-note">R02 ditelusuri dengan pendekatan serupa: daftar izin → dokumen lengkap → bukti izin per aktivitas WBS.</p></div></div>`;
  }
  function risks(){
    const t=state.tabs.risks;
    return `<p class="lede">15 risiko dengan pemilik dan pemicu yang jelas. R01 serta R02 menjadi prioritas pertama.</p><div class="slide-body">${tabs('risks',[['heatmap','Risk Matrix'],['fishbone','Fishbone'],['pareto','Pareto'],['whys','5 Whys']])}${pane('risks',t==='heatmap'?heatmap():t==='fishbone'?fishbone():t==='pareto'?pareto():whys())}</div>${foot('Izin dan keselamatan ditangani segera, tanpa menunggu ambang skor.','Laporan §5.1–5.7')}`;
  }
  function quality(){
    const tests=[['SEBELUM KIRIM','FAT','Inspeksi di pabrik','Bukti inspeksi pabrik, spesifikasi, dan kesiapan sebelum pengiriman M&E / modul.'],['W21–W22','SAT','Verifikasi per sistem','Pressure test dan flushing, pemeriksaan kelistrikan, serta hasil SAT tiap sistem diterima.'],['W23','IST','Uji integrasi & beban','Uji perpindahan daya, skenario kegagalan, redundansi, serta 100% beban selama empat jam.'],['W24','Handover','Penerimaan lengkap','Punch list kritis ditutup; as-built, manual, pelatihan, dan berita acara serah terima lengkap.']];
    return `<div class="test-stages">${tests.map((t,i)=>`<button class="test-stage ${i===state.test?'active':''}" data-test="${i}"><span class="eyebrow">${t[0]}</span><h3>${t[1]}</h3><p>${t[2]}</p></button>`).join('')}</div><div class="test-detail">${callout(`<strong>${tests[state.test][1]}:</strong> ${tests[state.test][3]}`)}</div><div class="bow-summary"><div><strong>Pencegahan</strong>Spesifikasi valid · gambar siap · slot V3 terkonfirmasi.</div><div class="event"><strong>BOW TIE · PERISTIWA UTAMA</strong>M&E tiba setelah W17</div><div><strong>Pembatasan dampak</strong>Pemulihan pabrik · ekspedisi · penataan ulang kerja yang aman.</div></div>`;
  }
  function evm(){
    return `<div class="evm-layout"><div><span class="pill orange">SIMULASI W16 · BUKAN PROGRES AKTUAL</span><div style="margin-top:25px">${[['PV · Nilai rencana',2100,'#adc0a4'],['EV · Nilai pekerjaan diterima',1950,'#2d584a'],['AC · Biaya aktual simulasi',2080,'#df603a']].map(a=>`<div style="margin-bottom:20px"><div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:8px"><span>${a[0]}</span><strong class="mono">${n(a[1])} rb</strong></div><div class="mini-bar" style="height:16px"><i style="width:${a[1]/2100*100}%;background:${a[2]}"></i></div></div>`).join('')}</div><p class="chart-note">USD ribu · BAC USD 4.318 rb, sebelum kontingensi.<br>SPI = EV/PV · CPI = EV/AC · EAC = BAC/CPI.</p>${callout('SPI & CPI <0,95 → evaluasi progres, sisa durasi, biaya, dan rencana koreksi.','orange')}</div><div><div class="evm-metrics"><div class="evm-metric"><span class="kicker">SPI</span><div class="big-num accent">0,929</div><p>Nilai pekerjaan di bawah rencana.</p></div><div class="evm-metric"><span class="kicker">CPI</span><div class="big-num accent">0,938</div><p>Biaya lebih besar dari nilai pekerjaan.</p></div><div class="evm-metric"><span class="kicker">EAC · USD</span><div class="big-num">4.606 <small>rb</small></div><p>Jika efisiensi biaya berlanjut.</p></div><div class="evm-metric"><span class="kicker">DI ATAS BAC · USD</span><div class="big-num">287,9 <small>rb</small></div><p>Selisih ke total investasi: USD 98,1 rb.</p></div></div><p class="chart-note">Tanggal selesai dihitung ulang dari jaringan jadwal. Penggunaan cadangan memerlukan persetujuan.</p></div></div>`;
  }
  function change(){
    const impacts=[['Lingkup','Periksa ulang deliverable dan kriteria uji yang terdampak.'],['Jadwal','Modul +2 minggu, IST +1 minggu → serah terima W27.'],['Biaya','Minta estimasi percepatan, uji ulang, dan tambahan durasi.'],['Sumber daya','Konfirmasi kembali slot tim V1, V2, dan field engineer V3.'],['Risiko','Perbarui register, pemicu, respons, dan pemilik risiko.']];
    return `<div class="change-banner"><div><span class="eyebrow" style="color:#c1ceba">CONTOH CHANGE REQUEST · BELUM DISETUJUI</span><p>Modul terlambat 2 minggu + IST bertambah 1 minggu.</p></div><strong>W24 <span style="font-size:18px">→</span> W27</strong></div><div class="change-grid">${impacts.map((a,i)=>`<div class="change-item"><span class="num">0${i+1}</span><h3>${a[0]}</h3><p>${a[1]}</p></div>`).join('')}</div><div class="callout row-gap"><strong>Ajukan → analisis → keputusan sponsor → perbarui seluruh baseline.</strong><br>PM dapat menyetujui ≤USD 25 rb hanya dalam anggaran, tanpa pergeseran jalur kritis atau penurunan keselamatan dan mutu.</div><p class="chart-note">Biaya pemulihan belum tersedia pada laporan; perlu estimasi sebelum keputusan. Skenario W27 melampaui toleransi W26.</p>`;
  }
  function control(){
    const t=state.tabs.control;
    return `<p class="lede">Pengujian memberi bukti penerimaan. EVM dan change control membantu menentukan tindakan.</p><div class="slide-body">${tabs('control',[['quality','Mutu & bow tie'],['evm','Simulasi EVM'],['change','Change request']])}${pane('control',t==='quality'?quality():t==='evm'?evm():change())}</div>${foot('Perubahan jadwal, biaya, atau penerimaan harus dinilai bersama.','Laporan §5.7–5.9')}`;
  }
  function conclusion(){
    const actions=[['Pastikan tapak, izin, dan daya','Clearance tertulis serta jadwal energisasi kampus.','HSE / PM'],['Kunci slot dan antarmuka','Bukti produksi delapan minggu; freeze antarmuka W7.','PC / ME'],['Validasi pendapatan dan biaya','Kapasitas berbayar, tarif, serta OPEX operasi.','PM / PC'],['Sepakati bukti penerimaan','Redundansi, prosedur uji, dan commissioning.','ME / V2']];
    return `<p class="lede">Replikasi dipertimbangkan setelah hasil uji, data kinerja, dan lessons learned pilot diterima.</p><div class="slide-body"><div class="conclusion-layout"><div class="decision-block"><span class="pill orange">REKOMENDASI KEPUTUSAN</span><div class="big-num">Layak<br><span class="accent">bersyarat.</span></div><p>Jaga konvergensi <strong>W17</strong>.<br>Buktikan kesiapan sebelum <strong>W24</strong>.</p><div class="hairline"></div><h3>Terima kasih.</h3><p style="margin-top:7px">Kami siap berdiskusi.</p></div><div class="conclusion-actions">${actions.map((a,i)=>`<div class="conclusion-action"><span class="num">0${i+1}</span><div><strong>${a[0]}</strong><p>${a[1]}</p></div><small>${a[2]}</small></div>`).join('')}<div class="chart-note" style="margin-top:20px">Disusun oleh Bagus, Alonso, Prana, dan Farhan.<br>Teknik Telekomunikasi · Telkom University Jakarta</div></div></div></div>${foot('Baseline akademik memerlukan validasi sebelum digunakan untuk pelaksanaan.','Laporan §6')}`;
  }
  const story=window.PABStory.create({D,state,icon,n,e,tabs,pane,foot,callout,npv,
    refresh:quiet=>renderSlide(false,{quiet}),sync,
    detail:{gantt,wbs,critical,budgetBreakdown,cashflow,finance,teamResources,raci,capacity,heatmap,fishbone,pareto,whys,quality,evm,change}
  });
  const renderers = story.renderers;
  function renderSlide(animate=true,{quiet=false}={}){
    const s=D.slides[state.index],root=$('#slide');
    story.beforeRender(state.index);
    window.PABMotion?.cancel();
    root.className='slide story-slide story-slide-'+s.id+(s.id==='cover'?' cover':'');
    root.innerHTML=s.id==='cover'?cover():title(s)+renderers[s.id]();
    root.setAttribute('aria-label',`Slide ${state.index+1} dari ${D.slides.length}: ${s.short}`);
    root.scrollTop=0;
    document.title=`${String(state.index+1).padStart(2,'0')} · ${s.short} · PAB-1`;
    $('#current-number').textContent=String(state.index+1).padStart(2,'0');$('#total-number').textContent=String(D.slides.length).padStart(2,'0');
    const chapter=D.chapters.find(c=>state.index>=c.start&&state.index<=c.end);
    $('#chapter-label').textContent=String(D.chapters.indexOf(chapter)).padStart(2,'0')+' / '+chapter.label.toUpperCase();
    $$('.chapter-link').forEach(b=>{const selected=Number(b.dataset.chapter)===D.chapters.indexOf(chapter);b.classList.toggle('active',selected);if(selected)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    $$('.progress-step').forEach((b,i)=>{b.classList.toggle('active',i===state.index);b.classList.toggle('seen',i<state.index);if(i===state.index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    $('#prev-btn').disabled=state.index===0;$('#next-btn').disabled=state.index===D.slides.length-1;
    const speaker=state.index<3?D.team[0]:state.index<5?D.team[1]:state.index<7?D.team[2]:D.team[3];
    const pill=$('#speaker-pill');
    if(pill)pill.textContent=speaker.name.split(' ')[0]+' · '+speaker.slides;
    $('#speaker-assignment').innerHTML=`<strong>${e(speaker.name)}</strong> · Kelompok 2 (usulan)<br>Slide ${state.index+1}/${D.slides.length} · ${s.duration}`;
    $('#speaker-script').innerHTML=s.notes.map(p=>`<p>${e(p)}</p>`).join('');$('#speaker-cue').textContent=s.cue;
    if($('#speaker-glossary')){$('#speaker-glossary').innerHTML=(s.glossary&&s.glossary.length)?`<div class="notes-glossary-title">KAMUS ISTILAH SLIDE INI</div><div class="notes-glossary-list">${s.glossary.map(([term,desc])=>`<div class="notes-glossary-item"><strong>${e(term)}</strong><span>${e(desc)}</span></div>`).join('')}</div>`:'';}
    $('#next-title').textContent=state.index<D.slides.length-1?D.slides[state.index+1].short:'Selesai: diskusi dan tanya jawab';
    $('#live-status').textContent=`Slide ${state.index+1}: ${s.short}`;
    history.replaceState(null,'','#'+(state.index+1));
    if(!quiet)window.PABMotion?.play(root,{detail:!animate});
  }
  function go(index,broadcast=true){
    state.index=Math.min(D.slides.length-1,Math.max(0,index));renderSlide();
    if(broadcast)send({type:'state',index:state.index,tabs:state.tabs,scenario:state.scenario,revenue:state.revenue,capex:state.capex,story:story.snapshot()});
  }
  function send(data){const msg={...data,id:Date.now()+':'+Math.random(),presenter};if(channel)channel.postMessage(msg);else try{localStorage.setItem('pab1-sync-'+location.pathname,JSON.stringify(msg));}catch(_){} }
  function receive(msg){
    if(!msg||msg.id===lastRemoteId)return;lastRemoteId=msg.id;
    if(msg.type==='motion-replay'){window.PABMotion?.replay();return;}
    if(msg.type==='motion-setting'){window.PABMotion?.set(msg.enabled,false);return;}
    if(msg.type==='hello'&&!presenter)send({type:'state',index:state.index,tabs:state.tabs,scenario:state.scenario,revenue:state.revenue,capex:state.capex,story:story.snapshot()});
    if(msg.type==='state'&&Number.isInteger(msg.index)){if(msg.tabs)Object.assign(state.tabs,msg.tabs);if(Number.isFinite(msg.revenue))state.revenue=msg.revenue;if(Number.isFinite(msg.capex))state.capex=msg.capex;if(Number.isInteger(msg.scenario))state.scenario=msg.scenario;if(msg.story)story.restore(msg.story);go(msg.index,false);}
  }
  function sync(){send({type:'state',index:state.index,tabs:state.tabs,scenario:state.scenario,revenue:state.revenue,capex:state.capex,story:story.snapshot()});}
  window.addEventListener('storage',ev=>{if(ev.key==='pab1-sync-'+location.pathname&&ev.newValue){try{receive(JSON.parse(ev.newValue));}catch(_){}}});
  function toast(message){clearTimeout(toastTimeout);$('#toast').textContent=message;$('#toast').hidden=false;toastTimeout=setTimeout(()=>{$('#toast').hidden=true;},4200);}
  function fitStage(){
    const vp=$('#stage-viewport'),sc=$('#stage-scaler');
    if(!vp||!sc)return;
    if(window.innerWidth<=760||document.body.classList.contains('export-mode')){
      sc.style.removeProperty('--stage-scale');
      sc.style.width='';sc.style.height='';
      return;
    }
    const vw=vp.clientWidth,vh=vp.clientHeight;
    if(!vw||!vh)return;
    const scale=Math.max(0.25,Math.min(vw/1440,vh/810));
    sc.style.setProperty('--stage-scale',scale.toFixed(4));
    sc.style.width=Math.floor(1440*scale)+'px';
    sc.style.height=Math.floor(810*scale)+'px';
  }
  function showNotes(open=!document.body.classList.contains('with-notes')){if(presenter)open=true;$('#notes-panel').hidden=!open;document.body.classList.toggle('with-notes',open);$('#notes-btn').setAttribute('aria-pressed',String(open));requestAnimationFrame(fitStage);}
  function showOverview(){
    $('#overview-grid').innerHTML=D.slides.map((s,i)=>`<button class="overview-card ${i===state.index?'active':''}" data-goto="${i}"><span class="eyebrow">SLIDE ${String(i+1).padStart(2,'0')}</span><strong>${e(s.short)}</strong><small>${i===0?'NAMA PROYEK':i===1?'OVERVIEW':e(s.tag)}</small></button>`).join('');$('#overview-dialog').showModal();
  }
  function showInfo(kind){
    if(kind==='help'){
      $('#info-title').textContent='Kendalikan presentasi.';
      $('#info-content').innerHTML=`<table class="shortcut-table"><tbody>${[['← / Page Up','Slide sebelumnya'],['→ / Spasi / Page Down','Slide berikutnya'],['Home / End','Slide pertama / terakhir'],['Q','Buka Bank Bukti Q&A Dosen (rumus, TCO, WBS, RACI, EVM)'],['N','Buka atau tutup catatan pembicara'],['P','Buka jendela presenter terpisah'],['G','Daftar sepuluh slide'],['L','Aktifkan atau matikan Laser Pointer'],['B / W','Layar gelap (Blackout) / terang (Whiteout) sementara'],['F','Masuk atau keluar layar penuh'],['A','Aktifkan atau matikan animasi'],['R','Ulangi animasi pada slide ini'],['Esc','Tutup dialog, layar kosong, laser, catatan, atau presentasi']].map(a=>`<tr><td><kbd>${a[0]}</kbd></td><td>${a[1]}</td></tr>`).join('')}</tbody></table><h3>Export PDF (Backup Offline Aman)</h3><p>Klik tombol <strong>Export PDF</strong> di kanan atas (atau tekan <kbd>Ctrl+P</kbd>), pilih tujuan <strong>Save as PDF</strong>, orientasi <strong>Landscape</strong>, lalu aktifkan <strong>Background graphics</strong>. Kesepuluh slide dicetak rapi 16:9 tanpa panel navigasi.</p><h3>Dua layar saat presentasi</h3><p>Buka jendela presenter dengan <kbd>P</kbd>. Letakkan jendela presenter di laptop dan jendela utama pada proyektor. Navigasi slide disinkronkan di browser yang sama. Timer dimulai lewat tombol jam.</p><h3>Animasi saat membawakan materi</h3><p>Teks dan kartu muncul berurutan, batang grafik tumbuh, dan garis grafik tergambar saat slide dibuka. Tekan <kbd>R</kbd> untuk mengulang penjelasan visual. Tombol Animasi atau <kbd>A</kbd> mematikan gerakan.</p>`;
    }else{
      $('#info-title').textContent='Sumber, asumsi & istilah.';
      $('#info-content').innerHTML=`<p>Presentasi <strong>Kelompok 2</strong> ini memiliki <strong>10 slide</strong> utama yang dilengkapi panel <strong>Bank Bukti Q&amp;A (Q)</strong> untuk pendalaman rumus, WBS Dictionary, TCO, Org Chart, Communication Plan, 15 Risiko, dan EVM.</p><h3>Bahan yang digunakan</h3><p><strong>Laporan_Tugas_Besar_PAB1_Gantt_Clean.docx</strong>: sumber utama angka, WBS, jadwal, biaya, organisasi, risiko, dan naskah. Nomor bagian sumber tercantum pada setiap slide.</p><p><strong>8a. Contoh Tubes Manpro.pptx.pdf</strong> &amp; materi kuliah (HR, Komunikasi, Risiko): panduan deliverable tugas besar dan kelengkapan analisis.</p><h3>Asumsi studi</h3><p>PORTS di Pike County, Ohio adalah konteks studi akademik. Sponsor, tenant, V1–V4, biaya, spesifikasi, tarif, dan tanggal adalah parameter skenario. Baseline serah terima: W24 (18 Juni 2027); batas toleransi: W26 (2 Juli 2027). Kurs Rp16.500/USD merupakan asumsi pelaporan. Model finansial: sebelum pajak, tanpa utang, inflasi, atau nilai sisa.</p><p>EVM W16, pergeseran pembayaran, sensitivitas investasi, dan keterlambatan jadwal adalah <strong>simulasi</strong>. Pembagian pembicara di catatan merupakan usulan.</p><h3>Glosarium singkat</h3><table><tbody>${[['W1–W24 / W26','Week / Minggu ke-1 s.d. ke-24 (baseline serah terima W24; toleransi maks. W26).'],['B1–B6','Enam blok periode, masing-masing 4 minggu (B5 = W17–W20 puncak arus kas).'],['G1–G3','Stage-Gate persetujuan: G1/W1 Charter, G2/W11 Desain, G3/W20 Siap SAT.'],['V1–V4','4 Vendor: V1 EPC, V2 Konsultan, V3 M&E, V4 Fiber.'],['BoD & PO','Basis of Design (dibekukan W7) & Purchase Order (PO M&E terbit W9).'],['PUE & N+1','Daya fasilitas ÷ daya IT (<=1,25) & 1 unit redundan aktif.'],['FAT / SAT / IST','Uji pabrik / uji per sistem di tapak / uji integrasi beban 100% 4 jam.'],['CDU & BMS','Coolant Distribution Unit (pendingin cair) & Building Management System.'],['TCO','Total Cost of Ownership 10 tahun (USD 9,184 jt incl. OPEX ops & reinvestasi).'],['NPV / IRR / ROI / PBP','Nilai kini bersih (+USD 423,1 rb) / Imbal hasil (11,99%) / ROI 10-th (79,76%) / Payback (5,73 th).'],['RACI','Responsible (pelaksana) / Accountable (1 penanggung jawab akhir) / Consulted / Informed.'],['PV / EV / AC','Planned Value (2.100) / Earned Value (1.950) / Actual Cost (2.080) simulasi W16.'],['SPI / CPI / SV / CV / EAC','Indeks jadwal (0,929) / Indeks biaya (0,938) / Varians jadwal & biaya / Proyeksi total biaya (4.606 rb).']].map(a=>`<tr><td><strong>${a[0]}</strong></td><td>${a[1]}</td></tr>`).join('')}</tbody></table><h3>Menjalankan dan mengunggah</h3><p>Semua aset tersedia lokal. Tidak ada API berbayar, pelacak, atau koneksi eksternal yang dibutuhkan saat presentasi. Buka index.html atau jalankan server localhost.</p>`;
    }$('#info-dialog').showModal();
  }
  async function toggleFullscreen(){
    try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else toast('Gunakan mode presentasi atau layar penuh dari menu browser.');}catch(_){toast('Layar penuh dibatasi browser ini. Mode presentasi tetap dapat digunakan.');}
  }
  function openPresenter(){
    if(presenter){toast('Jendela ini sudah dalam mode presenter.');return;}
    const url=new URL(location.href);url.searchParams.set('presenter','1');url.hash=String(state.index+1);
    presenterWindow=window.open(url.href,'pab1-presenter','popup,width=1280,height=850');
    if(!presenterWindow)toast('Izinkan pop-up untuk membuka jendela presenter.');else{send({type:'state',index:state.index,tabs:state.tabs});toast('Jendela presenter dibuka. Pindahkan ke layar laptop.');}
  }
  function timerTick(){const seconds=Math.floor((elapsed+(timerStarted?Date.now()-timerStarted:0))/1000),time=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');$('#timer').textContent=time;$('#timer-state').textContent=timerStarted?'Jeda':(elapsed?'Lanjut':'Mulai');const btn=$('#timer-btn');btn.classList.toggle('running',!!timerStarted);btn.classList.toggle('timer-warn',seconds>=510&&seconds<570);btn.classList.toggle('timer-over',seconds>=570);btn.setAttribute('aria-label',(timerStarted?'Jeda':'Mulai')+' timer '+time+' dari 10:00');}
  function toggleTimer(){if(timerStarted){elapsed+=Date.now()-timerStarted;timerStarted=null;}else timerStarted=Date.now();timerTick();}
  function updateNPV(){
    const value=npv();
    if($('#revenue-output'))$('#revenue-output').value=(state.revenue>0?'+':'')+state.revenue+'%';
    if($('#capex-output'))$('#capex-output').value='+'+state.capex+'%';
    if($('#npv-value'))$('#npv-value').textContent=(value<0?'−':'+')+n(Math.abs(value));
    if($('#npv-result'))$('#npv-result').className='npv-result '+(value<0?'negative':'positive');
    if($('#npv-status')){$('#npv-status').textContent=value<0?'NPV negatif · evaluasi ulang':'NPV positif · layak bersyarat';$('#npv-status').className='pill '+(value<0?'red':'');}
    if($('#qa-rev-output'))$('#qa-rev-output').value=(state.revenue>0?'+':'')+state.revenue+'%';
    if($('#qa-capex-output'))$('#qa-capex-output').value='+'+state.capex+'%';
    if($('#qa-npv-value'))$('#qa-npv-value').textContent=(value<0?'−':'+')+'USD '+n(Math.round(Math.abs(value)/1000),1)+' rb';
    if($('#qa-npv-box'))$('#qa-npv-box').className='qa-sim-result '+(value<0?'neg':'pos');
    if($('#qa-npv-status'))$('#qa-npv-status').textContent=value<0?'Evaluasi ulang (NPV < 0)':'Layak bersyarat (NPV > 0)';
  }
  const qaDefaultTab=idx=>({3:'wbs',4:'tco',5:'finance',6:'org',7:'risks',8:'evm'}[idx]||'finance');
  function renderQA(){
    const qaList=[['pace','Pace 10 Menit & Checklist'],['realworld','Konteks Nyata 2026 (PORTS)'],['finance','Rumus & Tabel Finansial'],['wbs','WBS & Dictionary'],['tco','TCO & Arus Kas B1–B6'],['org','Org Chart, Levelling & Comm'],['risks','Full 15-Risk Register'],['evm','Rumus EVM & Action Plan']];
    $('#qa-tabs').innerHTML=qaList.map(([k,label])=>`<button class="qa-tab ${state.qaTab===k?'active':''}" role="tab" aria-selected="${state.qaTab===k}" data-qa-switch="${k}">${label}</button>`).join('');
    const fm=D.financialModel, evmD=D.evmDetail;
    let body='';
    if(state.qaTab==='realworld'){
      const rwRaci=[
        ['Remediasi & clearance lahan eks-nuklir','A','C','I','I','I','I','I','R'],
        ['Transfer & reindustrialisasi lahan (>350 ac)','A','R','C','I','I','C','C','I'],
        ['Perizinan federal (FAST-41) & tapak','A','C','R','I','I','C','C','C'],
        ['Konstruksi kampus AI modular (hingga 10 GW)','C','C','A/R','C','C','C','I','I'],
        ['Arsitektur komputasi & anchor tenant','I','I','C','A/R','R','I','I','I'],
        ['Upgrade transmisi listrik (USD 4,2 M)','I','I','C','I','I','A/R','I','I'],
        ['Kampus daya nuklir SMR 1,2 GW (Oklo–Meta)','C','C','I','I','I','C','A/R','I'],
        ['Rekrutmen lokal (PORTS Career Center)','I','A/R','C','C','I','C','C','C']
      ];
      body=`<div class="qa-grid-2">
        <div>
          <div class="subtle-label">PROGRES DUNIA NYATA 2026 · PORTS–PIKE TECHNOLOGY CAMPUS (PIKETON, OHIO)</div>
          <table class="qa-table">
            <thead><tr><th>Periode</th><th>Milestone Nyata</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td class="mono">Berjalan</td><td><strong>Remediasi &amp; Transfer Lahan (DOE → SODI):</strong> &gt;350 acre (~10% dari 3.777 acre) bersih &amp; ditransfer; pembongkaran X-326/330/333 &amp; OSWDF paralel.</td><td><span class="ppt-tag pos">Aktif</span></td></tr>
              <tr><td class="mono">Jan 2026</td><td><strong>Oklo Inc. &amp; Meta (SMR 1,2 GW):</strong> Oklo beli ~206 acre via SODI untuk kampus daya nuklir canggih 1,2 GW pemasok data center Meta.</td><td><span class="ppt-tag pos">Dibeli</span></td></tr>
              <tr><td class="mono">20 Mar 2026</td><td><strong>Groundbreaking PORTS Campus:</strong> SoftBank/SB Energy + OpenAI + NVIDIA + DOE; rencana AI data center 10 GW + pembangkit gas 9,2 GW (USD 33,3 M) + transmisi AEP Ohio (USD 4,2 M).</td><td><span class="ppt-tag warn">Konstruksi</span></td></tr>
              <tr><td class="mono">2026</td><td><strong>FAST-41 Federal Permitting:</strong> Masuk percepatan izin federal infrastruktur komputasi canggih (Permitting Council).</td><td><span class="ppt-tag warn">Perizinan</span></td></tr>
              <tr><td class="mono">20 Mei 2026</td><td><strong>PORTS Recruitment &amp; Career Center:</strong> Resmi dibuka di OSU Endeavor Center (WBA1 &amp; SODI) untuk kebutuhan hingga &gt;10.000 pekerja/hari.</td><td><span class="ppt-tag pos">Beroperasi</span></td></tr>
              <tr class="qa-total-row"><td class="mono"><strong>2028–2029</strong></td><td><strong>Target Operasi Tahap Awal (Phase 1):</strong> Kapasitas data center AI mulai online bertahap.</td><td><strong>Target</strong></td></tr>
            </tbody>
          </table>
          <div class="callout row-gap"><strong>Kaitan ke PAB-1:</strong> Proyek nyata berskala mega (10 GW, operasi 2028–2029); <strong>PAB-1 (500 kW IT, 24 mgg, USD 4,704 jt)</strong> adalah blok pilot modular akademik untuk menguji disiplin manajemen proyek sebelum replikasi skala penuh.</div>
        </div>
        <div>
          <div class="subtle-label">MATRIKS RACI EKOSISTEM DUNIA NYATA PORTS–PIKE (2026)</div>
          <div class="table-wrap">
            <table class="qa-table">
              <thead><tr><th>Paket Kerja Nyata</th><th class="center">DOE</th><th class="center">SODI</th><th class="center">SB Eng</th><th class="center">OpenAI</th><th class="center">NVIDIA</th><th class="center">AEP</th><th class="center">Oklo</th><th class="center">Cleanup</th></tr></thead>
              <tbody>${rwRaci.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td class="center"><span class="raci-badge ${v.includes('A')?'a':v==='R'?'r':''}">${v}</span></td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
          <p class="chart-note">Sumber terverifikasi 2026: U.S. DOE (energy.gov), Permitting Council (permitting.gov), SODI (sodidevelopment.org), NVIDIA, OpenAI, Oklo, &amp; AP News.</p>
        </div>
      </div>`;
    }else if(state.qaTab==='pace'){
      body=`<div class="qa-grid-2">
        <div>
          <div class="subtle-label">TIMELINE PRESENTASI 10 MENIT (DISIPLIN PACE DOSEN)</div>
          <table class="qa-table">
            <thead><tr><th>Waktu</th><th>Fase</th><th>Slide</th><th>Pembicara</th><th>Fokus Utama</th></tr></thead>
            <tbody>
              <tr><td class="mono">0:00–0:30</td><td><strong>Opening</strong> (0,5 mnt)</td><td class="mono">01</td><td>Bagus</td><td>Salam, hook 500 kW / 24 mgg, agenda</td></tr>
              <tr><td class="mono">0:30–2:00</td><td><strong>Background &amp; Exec Summary</strong> (1,5 mnt)</td><td class="mono">02</td><td>Bagus</td><td>Executive Summary, 5 deliverable, Conditional GO</td></tr>
              <tr><td class="mono">2:00–6:00</td><td><strong>Golden Slide &amp; Inti</strong> (4,0 mnt)</td><td class="mono">03–05</td><td>Bagus, Alonso</td><td>4 sistem + DoD (Golden Slide), Gantt W17, CAPEX &amp; B5</td></tr>
              <tr><td class="mono">6:00–8:30</td><td><strong>Solution &amp; Impact</strong> (2,5 mnt)</td><td class="mono">06–08</td><td>Prana, Farhan</td><td>NPV/IRR/Sensitivitas, RACI &amp; Vendor, Risk Matrix 5×5</td></tr>
              <tr><td class="mono">8:30–9:30</td><td><strong>Closing</strong> (1,0 mnt)</td><td class="mono">09–10</td><td>Farhan</td><td>FAT–SAT–IST &amp; EVM W16, prasyarat, rekomendasi</td></tr>
              <tr class="qa-total-row"><td class="mono"><strong>9:30–10:00</strong></td><td><strong>Q&amp;A Buffer</strong> (0,5 mnt)</td><td class="mono">Q</td><td>Semua</td><td>Antisipasi pertanyaan dosen via Bank Bukti (Q)</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <div class="subtle-label">CHECKLIST PRESENTASI FINAL (6 POIN WAJIB)</div>
          <div class="qa-dict-list">
            ${[
              ['✓ 01 · Executive Summary tersedia', 'Slide 02 langsung merangkum 500 kW IT, 24 mgg, USD 4,704 jt, NPV +423,1 rb, IRR 11,99%, dan Conditional GO.'],
              ['✓ 02 · Golden Slide jelas', 'Slide 03 diberi label GOLDEN SLIDE (4 sistem terintegrasi, DoD, batas lingkup & gate G1–G3) dengan porsi waktu inti 4,0 menit bersama Slide 04–05.'],
              ['✓ 03 · Slide mudah dibaca', 'Kanvas 16:9 auto-scale tanpa scroll, tipografi proyektor kontras tinggi, dan Key Takeaway di setiap slide.'],
              ['✓ 04 · Presenter sudah latihan', 'Catatan per pembicara (Bagus 01–03, Alonso 04–05, Prana 06–07, Farhan 08–10) + Kamus Istilah tersedia di panel Catatan (N).'],
              ['✓ 05 · Durasi sesuai (10:00)', 'Timer target 00:00 / 10:00 di bar bawah berubah kuning di 8:30 (waktunya Closing) dan merah di 9:30 (buffer Q&A).'],
              ['✓ 06 · Siap menjawab pertanyaan', 'Tekan Q kapan saja untuk membuka rumus NPV/IRR/ROI/PBP, WBS Dictionary, TCO, Org Chart, 15 Risiko, dan EVM W16.']
            ].map(c=>`<div class="qa-dict-card"><div class="qa-dict-id">${c[0]}</div><p style="margin-top:4px;font-size:11.5px;color:var(--muted)">${c[1]}</p></div>`).join('')}
          </div>
        </div>
      </div>`;
    }else if(state.qaTab==='finance'){
      const simVal=npv();
      body=`<div class="qa-grid-2">
        <div>
          <div class="qa-formula-grid">
            <div class="qa-formula-card"><span class="eyebrow">A. NET PRESENT VALUE (NPV)</span><div class="qa-eq">NPV = −I₀ + Σ CFₜ / (1 + r)ᵗ</div><p>−4.704 + 5.127,06 = <strong class="pos">+USD 423,1 rb</strong> (r = 10%, 10 th)</p></div>
            <div class="qa-formula-card"><span class="eyebrow">B. INTERNAL RATE OF RETURN (IRR)</span><div class="qa-eq">0 = −I₀ + Σ CFₜ / (1 + IRR)ᵗ</div><p>Diselesaikan numerik → <strong>IRR = 11,99%</strong> (&gt; diskonto 10%)</p></div>
            <div class="qa-formula-card"><span class="eyebrow">C. RETURN ON INVESTMENT (ROI 10-TH)</span><div class="qa-eq">ROI = (ΣCF − I₀) / I₀ × 100%</div><p>(8.456 − 4.704) / 4.704 × 100% = <strong>79,76%</strong></p></div>
            <div class="qa-formula-card"><span class="eyebrow">D. SIMPLE PAYBACK PERIOD (PBP)</span><div class="qa-eq">PBP = Th sebelum pulih + |Cum| / CF₆</div><p>5 + (518 / 710) = <strong>5,73 tahun</strong> (≈ 5 th 9 bln)</p></div>
          </div>
          <div class="qa-sim-panel">
            <div class="qa-sim-head"><span class="eyebrow">SIMULASI SENSITIVITAS INTERAKTIF</span><div class="preset-buttons"><button class="preset" data-qa-preset="0,0">Reset dasar</button><button class="preset" data-qa-preset="-5,0">Pend. −5%</button><button class="preset" data-qa-preset="-5,5">Pend. −5% &amp; CAPEX +5%</button></div></div>
            <div class="qa-sim-sliders">
              <label>Perubahan pendapatan <output id="qa-rev-output">${state.revenue>0?'+':''}${state.revenue}%</output><input type="range" id="qa-rev-slider" min="-10" max="10" step="1" value="${state.revenue}"></label>
              <label>Kenaikan CAPEX total <output id="qa-capex-output">+${state.capex}%</output><input type="range" id="qa-capex-slider" min="0" max="10" step="1" value="${state.capex}"></label>
            </div>
            <div id="qa-npv-box" class="qa-sim-result ${simVal<0?'neg':'pos'}"><span>NPV Simulasi</span><strong id="qa-npv-value">${simVal<0?'−':'+'}USD ${n(Math.round(Math.abs(simVal)/1000),1)} rb</strong><small id="qa-npv-status">${simVal<0?'Evaluasi ulang (NPV < 0)':'Layak bersyarat (NPV > 0)'}</small></div>
          </div>
        </div>
        <div class="table-wrap">
          <div class="subtle-label">PROYEKSI ARUS KAS TAHUN 0–10 (USD RIBU · DISKONTO 10%)</div>
          <table class="qa-table">
            <thead><tr><th>Th</th><th>Util.</th><th>Pend.</th><th>OPEX/Reinv</th><th>Net CF</th><th>Cum CF</th><th>PV @10%</th></tr></thead>
            <tbody>
              ${fm.rows.map(r=>`<tr><td class="mono">${r.t}</td><td>${r.util}</td><td class="mono">${n(r.rev)}</td><td class="mono">${r.t===0?'—':n(r.opex+r.reinv)}</td><td class="mono ${r.cf<0?'neg':'pos'}">${r.cf>=0?'+':''}${n(r.cf)}</td><td class="mono ${r.cum<0?'neg':'pos'}">${r.cum>=0?'+':''}${n(r.cum)}</td><td class="mono">${n(r.pv,2)}</td></tr>`).join('')}
              <tr class="qa-total-row"><td colspan="4"><strong>Total t = 1..10 (I₀ = −4.704)</strong></td><td class="mono"><strong>+8.456</strong></td><td class="mono"><strong>+3.752</strong></td><td class="mono"><strong>+5.127,06</strong></td></tr>
            </tbody>
          </table>
          <p class="chart-note">Tarif USD 220/kW/bln × 500 kW × 12 = USD 1.320 rb/th. Tahun 1 utilisasi 80%; Tahun 6 ada reinvestasi USD 180 rb.</p>
        </div>
      </div>`;
    }else if(state.qaTab==='wbs'){
      body=`<div class="qa-grid-2">
        <div>
          <div class="subtle-label">STRUKTUR WBS LEVEL 1–2 (7 KELOMPOK UTAMA · 24 MINGGU)</div>
          <div class="qa-wbs-tree">
            ${D.wbs.map(w=>`<div class="qa-wbs-node"><div class="qa-wbs-head"><strong>0${w.id}. ${e(w.title)}</strong><span class="mono">${w.weeks} · ${e(w.owner)}</span></div><p>${e(w.description)}</p><div class="qa-wbs-chips">${w.items.map(it=>`<span>${it[0]} ${e(it[1])} (${it[2]})</span>`).join('')}</div></div>`).join('')}
          </div>
        </div>
        <div>
          <div class="subtle-label">WBS DICTIONARY — CONTOH WORK PACKAGE KRITIS (FORMAT 8A)</div>
          <div class="qa-dict-list">
            ${D.wbsDictionary.map(d=>`<div class="qa-dict-card"><div class="qa-dict-id">${e(d.id)} · ${e(d.name)}</div><dl><dt>Scope</dt><dd>${e(d.scope)}</dd><dt>Output</dt><dd>${e(d.output)}</dd><dt>Responsible</dt><dd>${e(d.responsible)}</dd><dt>Acceptance</dt><dd>${e(d.acceptance)}</dd></dl></div>`).join('')}
          </div>
        </div>
      </div>`;
    }else if(state.qaTab==='tco'){
      const tco=fm.tco, maxCash=1600, base=185;
      body=`<div class="qa-grid-2">
        <div>
          <div class="subtle-label">TOTAL COST OF OWNERSHIP (TCO) — HORIZON 10 TAHUN</div>
          <table class="qa-table">
            <thead><tr><th>Komponen Biaya</th><th>Nilai (USD rb)</th><th>Porsi TCO</th><th>Keterangan</th></tr></thead>
            <tbody>
              <tr><td>CAPEX Langsung (8 paket)</td><td class="mono">${n(tco.capex)}</td><td class="mono">${n(tco.capex/tco.total*100,1)}%</td><td>Modul, daya, pendingin, sipil, fiber, BMS</td></tr>
              <tr><td>OPEX Proyek (24 minggu)</td><td class="mono">${n(tco.opexProject)}</td><td class="mono">${n(tco.opexProject/tco.total*100,1)}%</td><td>6 peran internal, izin, asuransi, HSE</td></tr>
              <tr><td>Contingency Reserve (10%)</td><td class="mono">${n(tco.contingency)}</td><td class="mono">${n(tco.contingency/tco.total*100,1)}%</td><td>Cadangan risiko CAPEX (wajib approval)</td></tr>
              <tr><td>OPEX Operasional (10 th)</td><td class="mono">${n(tco.opexOps10y)}</td><td class="mono">${n(tco.opexOps10y/tco.total*100,1)}%</td><td>10 × USD 430 rb/th (listrik pass-through)</td></tr>
              <tr><td>Reinvestasi Tahun ke-6</td><td class="mono">${n(tco.reinvestY6)}</td><td class="mono">${n(tco.reinvestY6/tco.total*100,1)}%</td><td>Refresh komponen siklus tengah</td></tr>
              <tr class="qa-total-row"><td><strong>TOTAL TCO 10 TAHUN</strong></td><td class="mono"><strong>${n(tco.total)}</strong></td><td class="mono"><strong>100%</strong></td><td><strong>USD 9,184 juta (Investasi awal 4,704 jt)</strong></td></tr>
            </tbody>
          </table>
          <div class="callout row-gap"><strong>Sensitivitas Cadangan:</strong> Kenaikan CAPEX langsung +10% (+USD 386 rb) menghabiskan seluruh kontingensi; +15% memerlukan tambahan dana USD 193 rb.</div>
        </div>
        <div>
          <div class="subtle-label">ARUS KAS KONSTRUKSI B1–B6 (USD RIBU · PER 4 MINGGU)</div>
          <svg class="chart-svg" viewBox="0 0 540 230" role="img" aria-label="Arus kas konstruksi B1 sampai B6 dengan puncak di B5">
            ${[0,500,1000,1500].map(v=>`<line class="chart-grid" x1="48" y1="${base-v/maxCash*155}" x2="524" y2="${base-v/maxCash*155}"/><text x="38" y="${base-v/maxCash*155+4}" text-anchor="end">${n(v)}</text>`).join('')}
            ${D.cash.map((v,i)=>{const x=66+i*76,h=v/maxCash*155;return `<rect x="${x}" y="${base-h}" width="44" height="${h}" rx="3" fill="${i===4?'#b9522a':'#94a088'}"/><text x="${x+22}" y="${base-h-7}" text-anchor="middle" class="label-strong">${n(v,1)}</text><text x="${x+22}" y="206" text-anchor="middle">B${i+1}</text><text x="${x+22}" y="220" text-anchor="middle" style="font-size:8px">W${i*4+1}–${i*4+4}</text>`;}).join('')}
          </svg>
          <p class="chart-note">Puncak pendanaan terjadi pada <strong>B5 (W17–W20): USD 1.493,6 rb</strong> (34,6% biaya proyek sebelum kontingensi) saat modul &amp; M&amp;E tiba bersamaan.</p>
        </div>
      </div>`;
    }else if(state.qaTab==='org'){
      const comm=D.commPlan;
      body=`<div class="qa-grid-2">
        <div>
          <div class="subtle-label">STRUKTUR ORGANISASI &amp; RESOURCE LOADING (PUNCAK B3: 91,7%)</div>
          <div class="qa-org-box">
            <div class="qa-org-top"><strong>Sponsor Proyek</strong><span>Persetujuan charter, dana kontingensi, &amp; serah terima</span></div>
            <div class="qa-org-mid"><strong>Project Manager (PM · 24 mgg-org)</strong><span>Single point of integration · 6 peran internal &amp; 4 vendor</span></div>
            <div class="qa-org-grid">
              ${D.roles.slice(1).map(r=>`<div><strong>${r[0]}</strong><small>${e(r[1])}</small><span>${r[2]} mgg-org</span></div>`).join('')}
            </div>
          </div>
          <div class="table-wrap" style="margin-top:14px">
            <table class="qa-table">
              <thead><tr><th>Peran</th><th class="center">B1</th><th class="center">B2</th><th class="center">B3</th><th class="center">B4</th><th class="center">B5</th><th class="center">B6</th></tr></thead>
              <tbody>
                ${D.workload.map((row,i)=>`<tr><td><strong>${D.roles[i][0]}</strong></td>${row.map(v=>`<td class="center mono" style="background:${['#f5f6f1','#e6ecdf','#cddcc6','#9bb597','#2c3018'][v]};color:${v===4?'#fff':'#1e2210'}">${v*25}%</td>`).join('')}</tr>`).join('')}
                <tr class="qa-total-row"><td><strong>TOTAL</strong></td>${[9,18,22,19,20,19].map(v=>`<td class="center mono"><strong>${v}/24</strong></td>`).join('')}</tr>
              </tbody>
            </table>
          </div>
          <p class="chart-note"><strong>Resource Levelling W18–W20:</strong> ME penuh 100% menangani daya &amp; pendingin paralel; konfirmasi 2 field engineer V3 + dukungan V2.</p>
        </div>
        <div>
          <div class="subtle-label">COMMUNICATION MANAGEMENT PLAN (BAB 9)</div>
          <div class="callout"><strong>Jalur Komunikasi:</strong> n(n−1)/2 · Tim inti 6 fungsi = <strong>${comm.internalChannels} jalur</strong>; dengan 4 vendor + Sponsor (11 pihak) = <strong>${comm.totalChannels} jalur</strong> → seluruh perubahan baseline terpusat di PM.</div>
          <div class="table-wrap" style="margin-top:12px">
            <table class="qa-table">
              <thead><tr><th>Agenda</th><th>Audiens</th><th>Kanal</th><th>Frekuensi</th><th>PIC</th></tr></thead>
              <tbody>${comm.matrix.map(m=>`<tr><td><strong>${e(m.agenda)}</strong></td><td>${e(m.audience)}</td><td>${e(m.channel)}</td><td>${e(m.freq)}</td><td class="mono">${e(m.owner)}</td></tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      </div>`;
    }else if(state.qaTab==='risks'){
      const filter=state.qaRiskFilter;
      const levelOf=s=>s>=17?'critical':s>=10?'high':'medium';
      const labelOf=s=>s>=17?'Kritis':s>=10?'Tinggi':'Sedang';
      const rows=D.risks.filter(r=>filter==='all'||levelOf(r[2]*r[3])===filter);
      body=`<div class="qa-risk-toolbar">
        ${[['all','Semua (15)'],['critical','Kritis >=17 (2)'],['high','Tinggi 10–16 (6)'],['medium','Sedang 5–9 (7)']].map(([k,lbl])=>`<button class="preset ${filter===k?'active':''}" data-qa-risk-filter="${k}">${lbl}</button>`).join('')}
      </div>
      <div class="table-wrap" style="margin-top:12px">
        <table class="qa-table">
          <thead><tr><th>ID</th><th>Risiko</th><th class="center">P</th><th class="center">I</th><th class="center">Skor</th><th>Level</th><th>Owner</th><th>Pemicu</th><th>Rencana Mitigasi</th></tr></thead>
          <tbody>${rows.map(r=>{const sc=r[2]*r[3],lvl=levelOf(sc);return `<tr><td class="mono"><strong>${r[0]}</strong></td><td><strong>${e(r[1])}</strong></td><td class="center mono">${r[2]}</td><td class="center mono">${r[3]}</td><td class="center mono"><strong>${sc}</strong></td><td><span class="ppt-tag ${lvl==='critical'?'neg':lvl==='high'?'warn':'pos'}">${labelOf(sc)}</span></td><td class="mono">${r[4]}</td><td>${e(r[5])}</td><td>${e(r[6])}</td></tr>`;}).join('')}</tbody>
        </table>
      </div>`;
    }else if(state.qaTab==='evm'){
      body=`<div class="qa-grid-2">
        <div>
          <div class="qa-formula-grid">
            <div class="qa-formula-card"><span class="eyebrow">SPI = EV / PV</span><div class="qa-eq">1.950 / 2.100 = <strong class="neg">0,929</strong></div><p>SV = EV − PV = <strong>−USD 150 rb</strong> (tertinggal)</p></div>
            <div class="qa-formula-card"><span class="eyebrow">CPI = EV / AC</span><div class="qa-eq">1.950 / 2.080 = <strong class="neg">0,938</strong></div><p>CV = EV − AC = <strong>−USD 130 rb</strong> (over budget)</p></div>
            <div class="qa-formula-card"><span class="eyebrow">EAC = BAC / CPI</span><div class="qa-eq">4.318 / 0,9375 = <strong>USD 4.606 rb</strong></div><p>VAC = BAC − EAC = <strong>−USD 288 rb</strong></p></div>
            <div class="qa-formula-card"><span class="eyebrow">BATAS CHANGE CONTROL</span><div class="qa-eq">Wewenang PM ≤ <strong>USD 25 rb</strong></div><p>Tanpa geser W24/mutu; geser W26/W27 wajib <strong>Sponsor/CCB</strong></p></div>
          </div>
          <div class="qa-evm-chart-box">
            <div class="subtle-label">PERBANDINGAN PV, EV &amp; AC PADA W16 (USD RIBU · BAC 4.318)</div>
            ${[['PV (Planned Value)',evmD.pv,'#94a088'],['EV (Earned Value)',evmD.ev,'#424c28'],['AC (Actual Cost)',evmD.ac,'#b9522a']].map(b=>`<div class="qa-evm-row"><span>${b[0]}</span><div class="mini-bar"><i style="width:${b[1]/2100*100}%;background:${b[2]}"></i></div><strong class="mono">${n(b[1])}</strong></div>`).join('')}
          </div>
        </div>
        <div>
          <div class="subtle-label">CORRECTIVE ACTION PLAN (ATURAN AMBANG &lt; 0,95)</div>
          <table class="qa-table">
            <thead><tr><th>Temuan / Issue</th><th>Tindakan Korektif</th><th>PIC</th></tr></thead>
            <tbody>${evmD.correctiveActions.map(c=>`<tr><td><strong>${e(c.issue)}</strong></td><td>${e(c.action)}</td><td class="mono">${e(c.pic)}</td></tr>`).join('')}</tbody>
          </table>
          <div class="callout orange row-gap"><strong>Catatan Akademik:</strong> Simulasi W16 menunjukkan kapan tim harus mengaktifkan evaluasi jadwal &amp; biaya sebelum memasuki gerbang kritis W17 dan commissioning W21–W23.</div>
        </div>
      </div>`;
    }
    $('#qa-content').innerHTML=body;
  }
  function showQA(tab){
    state.qaTab=tab||qaDefaultTab(state.index);
    renderQA();
    const dlg=$('#qa-dialog');
    if(!dlg.open)dlg.showModal();
  }
  function toggleBlank(mode){
    state.blankMode=state.blankMode===mode?null:mode;
    const el=$('#screen-blank');
    el.hidden=!state.blankMode;
    el.className='screen-blank'+(state.blankMode?' '+state.blankMode:'');
  }
  function toggleLaser(force){
    state.laser=force!==undefined?force:!state.laser;
    document.body.classList.toggle('laser-active',state.laser);
    const dot=$('#laser-dot');
    if(!state.laser)dot.hidden=true;
    toast(state.laser?'Laser pointer aktif · gerakkan kursor · tekan L / Esc untuk mematikan':'Laser pointer dimatikan');
  }
  function preparePrintDeck(){
    const host=$('#print-deck');
    if(!host)return;
    const saved=state.index;
    host.innerHTML=D.slides.map((s,i)=>{
      state.index=i;
      const inner=s.id==='cover'?cover():title(s)+renderers[s.id]();
      return `<article class="print-slide slide story-slide story-slide-${s.id}${s.id==='cover'?' cover':''}" data-print-slide="${i+1}">${inner}</article>`;
    }).join('');
    state.index=saved;
  }
  function exportPDF(){
    preparePrintDeck();
    window.print();
  }
  function toggleMotion(){window.PABMotion?.toggle();send({type:'motion-setting',enabled:window.PABMotion?.enabled()});}
  function replayMotion(){window.PABMotion?.replay();send({type:'motion-replay'});}
  $('#chapter-nav').innerHTML=D.chapters.map((c,i)=>`<button class="chapter-link" data-chapter="${i}">${icon(c.icon)}<span>${c.label}</span><span class="chapter-range">${c.range}</span></button>`).join('');
  $('#progress-track').innerHTML=D.slides.map((s,i)=>`<button class="progress-step" data-goto="${i}" title="${i+1}. ${e(s.short)}" aria-label="Slide ${i+1}: ${e(s.short)}"></button>`).join('');
  hydrate();renderSlide(true);fitStage();
  if(window.ResizeObserver&&$('#stage-viewport'))new ResizeObserver(fitStage).observe($('#stage-viewport'));
  window.addEventListener('resize',fitStage);
  if(presenter){document.body.classList.add('presenter-mode');showNotes(true);send({type:'hello'});}
  $('#prev-btn').addEventListener('click',()=>go(state.index-1));$('#next-btn').addEventListener('click',()=>go(state.index+1));
  $('#qa-btn')?.addEventListener('click',()=>showQA());$('#print-btn')?.addEventListener('click',exportPDF);
  $('#overview-btn').addEventListener('click',showOverview);$('#notes-btn').addEventListener('click',()=>showNotes());$('#close-notes').addEventListener('click',()=>showNotes(false));
  $('#fullscreen-btn').addEventListener('click',toggleFullscreen);$('#present-btn').addEventListener('click',()=>{showNotes(false);document.body.classList.add('presenting');requestAnimationFrame(fitStage);window.PABMotion?.replay();toast('Mode presentasi · ← → slide · L laser · Q bukti · Esc keluar');});
  $('#motion-toggle').addEventListener('click',toggleMotion);
  $('#exit-present').addEventListener('click',()=>{document.body.classList.remove('presenting');requestAnimationFrame(fitStage);});$('#presenter-window-btn').addEventListener('click',openPresenter);
  $('#help-btn').addEventListener('click',()=>showInfo('help'));$('#source-btn').addEventListener('click',()=>showInfo('source'));
  $('#timer-btn').addEventListener('click',toggleTimer);$('#reset-timer').addEventListener('click',()=>{elapsed=0;timerStarted=null;timerTick();});setInterval(timerTick,500);
  $$('[data-close-dialog]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
  $$('dialog').forEach(d=>d.addEventListener('click',ev=>{if(ev.target===d){const r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)d.close();}}));
  document.addEventListener('click',ev=>{
    if(story.handleClick(ev.target))return;
    const b=ev.target.closest('[data-goto],[data-chapter],[data-tab-group],[data-wbs],[data-gantt],[data-risk],[data-cash],[data-capex],[data-budget],[data-preset],[data-test],[data-qa-tab],[data-qa-switch],[data-qa-preset],[data-qa-risk-filter]');if(!b)return;
    if(b.dataset.qaTab){showQA(b.dataset.qaTab);return;}
    if(b.dataset.qaSwitch){state.qaTab=b.dataset.qaSwitch;renderQA();return;}
    if(b.dataset.qaPreset){[state.revenue,state.capex]=b.dataset.qaPreset.split(',').map(Number);if($('#qa-rev-slider'))$('#qa-rev-slider').value=state.revenue;if($('#qa-capex-slider'))$('#qa-capex-slider').value=state.capex;updateNPV();sync();return;}
    if(b.dataset.qaRiskFilter){state.qaRiskFilter=b.dataset.qaRiskFilter;renderQA();return;}
    if(b.dataset.goto!==undefined){go(Number(b.dataset.goto));const dialog=b.closest('dialog');if(dialog)dialog.close();}
    else if(b.dataset.chapter!==undefined)go(D.chapters[Number(b.dataset.chapter)].start);
    else if(b.dataset.tabGroup){state.tabs[b.dataset.tabGroup]=b.dataset.tabName;renderSlide(false);sync();$('#tab-btn-'+b.dataset.tabGroup+'-'+b.dataset.tabName)?.focus({preventScroll:true});}
    else if(b.dataset.wbs!==undefined){state.wbs=Number(b.dataset.wbs);renderSlide(false);}
    else if(b.dataset.gantt!==undefined){const r=D.gantt[Number(b.dataset.gantt)];$('#gantt-detail').innerHTML=`<strong>${e(r.label)} · W${r.start}–W${r.end}</strong> — ${e(r.detail)}`;$$('.gantt-bar').forEach(x=>x.classList.toggle('selected',x===b));}
    else if(b.dataset.risk){state.risk=b.dataset.risk;renderSlide(false);}
    else if(b.dataset.cash!==undefined){state.cash=Number(b.dataset.cash);renderSlide(false);}
    else if(b.dataset.capex!==undefined){const a=D.capex[Number(b.dataset.capex)];toast(`${a[3]} · ${a[0]}: USD ${n(a[1]*1000)} · ${a[2]} · ${n(a[1]/3860*100,1)}% CAPEX langsung`);}
    else if(b.dataset.budget!==undefined){toast(['CAPEX langsung USD 3.860.000: delapan paket fasilitas.','Kontingensi USD 386.000 = 10% CAPEX langsung. Penggunaan memerlukan persetujuan perubahan.','OPEX proyek USD 458.000 mencakup personel, asuransi, izin, HSE, lisensi, dan perjalanan.'][Number(b.dataset.budget)]);}
    else if(b.dataset.preset){[state.revenue,state.capex]=b.dataset.preset.split(',').map(Number);$('#revenue-slider').value=state.revenue;$('#capex-slider').value=state.capex;updateNPV();window.PABMotion?.pulse($('#npv-result'));sync();}
    else if(b.dataset.test!==undefined){state.test=Number(b.dataset.test);renderSlide(false);}
  });
  document.addEventListener('change',ev=>{
    if(ev.target.id==='scenario-select'){state.scenario=Number(ev.target.value);renderSlide(false);sync();}
    if(ev.target.id==='critical-toggle'){state.critical=ev.target.checked;renderSlide(false);}
    if(ev.target.id==='cash-shift'){state.cashShift=ev.target.checked;renderSlide(false);}
  });
  document.addEventListener('input',ev=>{
    if(ev.target.id==='revenue-slider'||ev.target.id==='capex-slider'||ev.target.id==='qa-rev-slider'||ev.target.id==='qa-capex-slider'){
      if(ev.target.id==='revenue-slider'||ev.target.id==='qa-rev-slider')state.revenue=Number(ev.target.value);else state.capex=Number(ev.target.value);
      updateNPV();
    }
  });
  document.addEventListener('change',ev=>{if(ev.target.id==='revenue-slider'||ev.target.id==='capex-slider'||ev.target.id==='qa-rev-slider'||ev.target.id==='qa-capex-slider')sync();});
  document.addEventListener('mousemove',ev=>{if(!state.laser)return;const dot=$('#laser-dot');if(!dot)return;dot.hidden=false;dot.style.left=ev.clientX+'px';dot.style.top=ev.clientY+'px';});
  $('#screen-blank')?.addEventListener('click',()=>toggleBlank(state.blankMode));
  window.addEventListener('beforeprint',preparePrintDeck);
  document.addEventListener('keydown',ev=>{
    const tag=ev.target.tagName,isForm=['INPUT','TEXTAREA','SELECT'].includes(tag),dialog=$('dialog[open]');
    if(isForm)return;
    if((ev.key==='Enter'||ev.key===' ')&&ev.target.matches('[data-cash]')){ev.preventDefault();ev.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));return;}
    if(dialog){if((ev.key==='q'||ev.key==='Q')&&dialog.id==='qa-dialog'){ev.preventDefault();dialog.close();}return;}
    if((ev.key===' '||ev.key==='Enter')&&tag==='BUTTON')return;
    if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
    switch(ev.key){
      case 'ArrowRight':case 'PageDown':case ' ':ev.preventDefault();go(state.index+1);break;
      case 'ArrowLeft':case 'PageUp':ev.preventDefault();go(state.index-1);break;
      case 'Home':ev.preventDefault();go(0);break;case 'End':ev.preventDefault();go(D.slides.length-1);break;
      case 'q':case 'Q':showQA();break;
      case 'l':case 'L':toggleLaser();break;
      case 'b':case 'B':toggleBlank('black');break;
      case 'w':case 'W':toggleBlank('white');break;
      case 'n':case 'N':showNotes();break;case 'p':case 'P':openPresenter();break;case 'g':case 'G':showOverview();break;case 'f':case 'F':toggleFullscreen();break;
      case 'a':case 'A':toggleMotion();break;case 'r':case 'R':replayMotion();break;
      case 'Escape':if(state.blankMode)toggleBlank(state.blankMode);else if(state.laser)toggleLaser(false);else if(document.body.classList.contains('with-notes')&&!presenter)showNotes(false);else{document.body.classList.remove('presenting');requestAnimationFrame(fitStage);}break;
    }
  });
  window.addEventListener('hashchange',()=>{if(!/^#[0-9]+$/.test(location.hash))return;const index=(parseInt(location.hash.slice(1),10)||1)-1;if(index!==state.index)go(index);});
})();
