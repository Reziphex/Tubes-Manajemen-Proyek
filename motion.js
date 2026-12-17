/* Animasi lokal dengan Web Animations API; tanpa dependensi atau koneksi internet. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let preference = 'on';
  try { preference = localStorage.getItem('pab1-motion') || 'on'; } catch (_) {}
  let active = [], cleanups = [], direction = 1, lastSlide = -1;
  const enabled = () => preference !== 'off' && !reduced.matches;
  const cancel = () => {
    active.forEach(animation => animation.cancel());
    active = [];
    cleanups.forEach(fn => fn());
    cleanups = [];
  };
  function countUp(el, delay = 160, duration = 680) {
    if (!el) return;
    const node = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.textContent));
    if (!node) return;
    const original = node.textContent;
    const match = original.match(/^([^0-9]*)(\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const hasComma = numStr.includes(',');
    const decimals = hasComma ? numStr.split(',')[1].length : (numStr.includes('.') && numStr.split('.')[1].length !== 3 ? numStr.split('.')[1].length : 0);
    const target = Number(numStr.replace(/\./g, '').replace(',', '.'));
    if (!Number.isFinite(target) || target === 0) return;
    const fmt = new Intl.NumberFormat('id-ID', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});
    const start = performance.now() + delay;
    let rafId = 0;
    const tick = now => {
      if (now < start) { rafId = requestAnimationFrame(tick); return; }
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = t >= 1 ? original : `${prefix}${fmt.format(target * eased)}${suffix}`;
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    node.textContent = `${prefix}${fmt.format(0)}${suffix}`;
    rafId = requestAnimationFrame(tick);
    cleanups.push(() => { cancelAnimationFrame(rafId); node.textContent = original; });
  }
  function animate(el, keyframes, options = {}) {
    if (!el || !el.animate) return;
    active.push(el.animate(keyframes, {duration:460, easing:'cubic-bezier(0.23, 1, 0.32, 1)',fill:'backwards',...options}));
  }
  function updateControls() {
    const on = enabled();
    document.body.classList.toggle('motion-on', on);
    document.body.classList.toggle('motion-off', !on);
    const button = document.querySelector('#motion-toggle');
    if (button) {
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', on ? 'Matikan animasi' : 'Aktifkan animasi');
      button.title = reduced.matches ? 'Animasi mengikuti pengaturan kurangi gerakan pada perangkat' : 'Animasi '+(on?'aktif':'nonaktif')+' (A)';
      button.disabled = reduced.matches;
      button.querySelector('.motion-state').textContent = on ? 'On' : 'Off';
    }
  }
  function set(on, persist = true) {
    preference = on ? 'on' : 'off';
    if (persist) try { localStorage.setItem('pab1-motion', preference); } catch (_) {}
    cancel();
    updateControls();
    if (enabled()) play(document.querySelector('#slide'), {replay:true});
  }
  function play(root, {detail = false, replay = false} = {}) {
    cancel();
    updateControls();
    if (!root || !enabled()) return;
    const slide = Number(document.querySelector('#current-number')?.textContent) || 1;
    if (slide !== lastSlide) direction = slide < lastSlide ? -1 : 1;
    lastSlide = slide;
    const scope = detail ? root.querySelector('.tab-content') || root : root;
    const floorLine = root.querySelector('.cover-art path[stroke="#df603a"][stroke-width="5"]');
    if (floorLine && !root.querySelector('.data-flow')) {
      const flow = floorLine.cloneNode();
      flow.setAttribute('class','data-flow');
      flow.setAttribute('aria-hidden','true');
      floorLine.after(flow);
    }
    const reveal = (el, delay = 0, distance = 14) => animate(el, [
      {opacity:0, transform:`translate3d(0,${distance}px,0)`},
      {opacity:1, transform:'translate3d(0,0,0)'}
    ], {delay});
    if (!detail) {
      animate(root, [
        {opacity:.78, transform:`translate3d(${direction*18}px,0,0)`},
        {opacity:1, transform:'translate3d(0,0,0)'}
      ], {duration:420});
      reveal(root.querySelector('.slide-top, .editorial-cover-bar'), 30, 8);
      reveal(root.querySelector('h2, .cover-title, .cover-monument'), 90, 18);
      reveal(root.querySelector('.lede'), 140, 10);
      reveal(root.querySelector('.cover-art'), 170, 20);
      root.querySelectorAll('.editorial-metrics-strip > span').forEach((el, i) => reveal(el, 260 + i * 45, 10));
      reveal(root.querySelector('.cover-bottom'), 340, 10);
      reveal(root.querySelector('.slide-foot'), 420, 8);
    } else reveal(scope, 0, 8);

    // Kartu dan poin muncul berurutan dengan ritme editorial yang tenang.
    const items = scope.querySelectorAll('.overview-item, .stat, .detail-list li, .gate, .wbs-button, .activity-row, .path-box, .convergence, .capex-item, .role-row, .vendor-card, .risk-detail, .why-step, .test-stage, .evm-metric, .change-item, .conclusion-action, .route-step, .system-node, .money-envelope, .finance-case, .handoff-flow > div, .incident-card, .acceptance-check, .closing-steps > div, .ppt-hero-card, .ppt-list-row, .ppt-sys-card, .ppt-panel, .ppt-milestones > div, .ppt-kpi-strip > div, .ppt-risk-card, .ppt-gate-card');
    [...items].forEach((el,i) => reveal(el, (detail?30:160)+Math.min(i*40,360), 12));
    scope.querySelectorAll('.big-num, .challenge-value').forEach((el,i) => {
      if (el.classList.contains('donut-label')) return;
      animate(el, [{opacity:.25,transform:'translateY(8px) scale(.96)'},{opacity:1,transform:'translateY(0) scale(1)'}],{delay:160+i*40,duration:520});
      countUp(el, 170 + i * 50, 680);
    });
    root.querySelectorAll('.gantt-bar, .mini-bar > i, .money-bar > i').forEach((el,i) => {
      el.style.transformOrigin = 'left center';
      animate(el, [{transform:'scaleX(0.02)'},{transform:'scaleX(1)'}], {delay:180+Math.min(i*32,340),duration:680});
    });
    scope.querySelectorAll('.chart-click rect, .chart-svg:not(.analysis-svg) > rect').forEach((el,i) => {
      el.style.transformBox = 'fill-box';
      el.style.transformOrigin = 'center bottom';
      animate(el, [{transform:'scaleY(.02)'},{transform:'scaleY(1)'}], {delay:180+Math.min(i*45,420),duration:720});
    });
    scope.querySelectorAll('.chart-svg polyline, .analysis-svg path').forEach((el,i) => {
      if (!el.getTotalLength) return;
      const length = el.getTotalLength();
      animate(el, [{strokeDasharray:`${length} ${length}`,strokeDashoffset:length},{strokeDasharray:`${length} ${length}`,strokeDashoffset:0}], {delay:260+i*50,duration:1100});
    });
    scope.querySelectorAll('.chart-svg circle').forEach((el,i) => animate(el,[{opacity:0},{opacity:1}],{delay:300+Math.min(i*50,640),duration:360}));
    scope.querySelectorAll('.heatmap-cell').forEach((el,i) => animate(el,[{opacity:.35,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{delay:120+i*14,duration:420}));
    const donut = scope.querySelector('.donut');
    animate(donut,[{clipPath:'circle(12% at 50% 50%)',opacity:.25},{clipPath:'circle(75% at 50% 50%)',opacity:1}],{delay:140,duration:820});
    if (replay) document.querySelector('#live-status').textContent='Animasi slide '+slide+' diputar ulang.';
  }
  function replay() { play(document.querySelector('#slide'),{replay:true}); }
  function pulse(el) {
    if (enabled() && el?.animate) el.animate([{transform:'scale(.97)',opacity:.65},{transform:'scale(1)',opacity:1}],{duration:400,easing:'ease-out'});
  }
  reduced.addEventListener('change', () => { cancel(); updateControls(); });
  window.addEventListener('storage', ev => {
    if (ev.key === 'pab1-motion') {preference = ev.newValue || 'on';cancel();updateControls();}
  });
  window.PABMotion = {play,replay,pulse,set,cancel,enabled,toggle:() => set(!enabled())};
  updateControls();
})();
