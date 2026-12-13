/* ClimateWeb project page. Every number below is transcribed from the camera-ready paper; table numbers are noted. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function svg(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs.hasOwnProperty(k)) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function text(parent, x, y, str, attrs) {
    var a = attrs || {}; a.x = x; a.y = y;
    var t = svg('text', a, parent); t.textContent = str; return t;
  }
  function fmt(v, d) { return v.toFixed(d).replace('-', '−'); }
  function signed(v, d) { return (v > 0 ? '+' : '') + fmt(v, d); }

  /* ---------- Top bar ---------- */
  var bar = document.querySelector('.topbar');
  var onScroll = function () { bar.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Current section in the nav */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.topnav a'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
        var a = byId[e.target.id]; if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal, .stack, .cbar, .hbars, .imp__table, .ei__scale, .funnel__list').forEach(function (n) { revealIO.observe(n); });
  }

  /* ---------- Authored / received explainer ---------- */
  var arFig = document.querySelector('.ar__fig');
  var arText = document.querySelector('[data-ar-text]');
  var AR_COPY = {
    both: 'The <b>authored</b> profile averages attributes over the tweets a user wrote. The <b>received</b> profile averages the same attributes over tweets that mention or reply-mention them. The gap between the two is the absolute difference of the distributions.',
    authored: '<b>Authored</b>: tweets the user wrote, reached through <code>tweeted</code> edges. Their sentiment, emotion, rhetorical style, topic and visual attributes are averaged into one profile.',
    received: '<b>Received</b>: tweets that mention or reply-mention the user, reached through <code>mentions</code> edges. The same attributes, averaged over what was directed at them.'
  };
  document.querySelectorAll('[data-ar]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = btn.getAttribute('data-ar');
      document.querySelectorAll('[data-ar]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      if (arFig) arFig.setAttribute('data-view', v);
      var ut = document.querySelector('.usertypes'); if (ut) ut.setAttribute('data-view', v);
      if (arText) arText.innerHTML = AR_COPY[v];
    });
  });

  /* ---------- Confidence threshold (Table 14) ---------- */
  var CONF = [
    { t: 'All', kept: 100, n: 800, acc: 62.1 },
    { t: '≥ 0.3', kept: 98.2, n: 786, acc: 62.7 },
    { t: '≥ 0.5', kept: 79.1, n: 646, acc: 68.3 },
    { t: '≥ 0.7', kept: 56.4, n: 450, acc: 76.9 },
    { t: '≥ 0.8', kept: 44.5, n: 354, acc: 81.1 },
    { t: '≥ 0.9', kept: 29.5, n: 213, acc: 85.9 }
  ];
  var confWrap = document.querySelector('[data-conf-buttons]');
  if (confWrap) {
    var cov = document.querySelector('[data-conf-cov]'), covV = document.querySelector('[data-conf-cov-v]');
    var acc = document.querySelector('[data-conf-acc]'), accV = document.querySelector('[data-conf-acc-v]');
    var note = document.querySelector('[data-conf-note]');
    var setConf = function (i) {
      var c = CONF[i];
      confWrap.querySelectorAll('button').forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); });
      cov.style.width = c.kept + '%'; covV.textContent = c.kept.toFixed(1) + '%';
      acc.style.width = c.acc + '%'; accV.textContent = c.acc.toFixed(1) + '%';
      note.textContent = i === 0
        ? 'All 800 human-labeled test users. Labels for every active user, at the lowest accuracy.'
        : c.n + ' of the 800 human-labeled test users pass this threshold.';
    };
    CONF.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'seg__btn'; b.textContent = c.t;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { setConf(i); });
      confWrap.appendChild(b);
    });
    setConf(3);
  }

  /* ---------- Polarization dot plot (Table 24) ---------- */
  var POL = [
    { d: 'Emotion',            c: [0.21, -0.25, 0.63, 0.697], u: [-0.07, -0.54, 0.40, 0.837] },
    { d: 'Rhetorical style',   c: [0.50,  0.03, 0.76, 0.052], u: [-0.19, -0.54, 0.21, 0.697] },
    { d: 'Topic',              c: [0.53, -0.08, 0.78, 0.044], u: [ 0.07, -0.42, 0.44, 0.837] },
    { d: 'Visual type',        c: [0.56, -0.08, 0.81, 0.044], u: [ 0.10, -0.33, 0.47, 0.837] },
    { d: 'Visual consequence', c: [0.55, -0.11, 0.78, 0.044], u: [ 0.01, -0.41, 0.39, 0.981] }
  ];
  var polHost = document.querySelector('[data-chart="pol"]');
  function drawPol() {
    var cw = polHost.clientWidth || 600, narrow = cw < 520;
    polHost.innerHTML = '';
    // Wide: labels in a left column. Narrow: drawn at true pixel size, label above each row.
    var W = narrow ? cw : 600, rowH = narrow ? 92 : 68, top = 14, H = top + POL.length * rowH + 50;
    var L = narrow ? 10 : 150, R = W - (narrow ? 54 : 80), x0 = -0.6, x1 = 0.9;
    var X = function (v) { return L + (v - x0) / (x1 - x0) * (R - L); };
    var s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-labelledby': 'pol-t pol-d', class: 'pol' + (narrow ? ' pol--narrow' : '') }, polHost);
    svg('title', { id: 'pol-t' }, s).textContent = 'Correlation between E–I index and authored–received gap';
    svg('desc', { id: 'pol-d' }, s).textContent = POL.map(function (p) {
      return p.d + ': cluster r ' + signed(p.c[0], 2) + ' (95% CI ' + signed(p.c[1], 2) + ' to ' + signed(p.c[2], 2) + ', q ' + p.c[3].toFixed(3) + '), user r ' + signed(p.u[0], 2) + ' (q ' + p.u[3].toFixed(3) + ').';
    }).join(' ');
    var ticks = narrow ? [-0.5, 0, 0.5] : [-0.5, -0.25, 0, 0.25, 0.5, 0.75];
    ticks.forEach(function (v) {
      svg('line', { x1: X(v), x2: X(v), y1: top, y2: H - 44, class: v === 0 ? 'pol__zero' : 'pol__grid' }, s);
      text(s, X(v), H - 26, v === 0 ? '0' : signed(v, 2).replace(/0$/, '').replace(/\.$/, ''), { class: 'ax', 'text-anchor': 'middle' });
    });
    text(s, (L + R) / 2, H - 4, 'Pearson r with the E–I index', { class: 'ax ax--title', 'text-anchor': 'middle' });
    text(s, W - 2, top + 2, 'q', { class: 'ax ax--q', 'text-anchor': 'end' });
    POL.forEach(function (p, i) {
      var rt = top + i * rowH;
      if (i) svg('line', { x1: 0, x2: W, y1: rt, y2: rt, class: 'pol__sep' }, s);
      var offs = narrow ? [['c', 44], ['u', 66]] : [['c', rowH / 2 - 9], ['u', rowH / 2 + 13]];
      text(s, 0, narrow ? rt + 18 : rt + rowH / 2 + 5, p.d, { class: 'pol__dim' });
      offs.forEach(function (lv) {
        var v = p[lv[0]], y = rt + lv[1], sig = v[3] < 0.05;
        var g = svg('g', { class: 'pol__pt pol__pt--' + lv[0] + (sig ? ' is-sig' : '') }, s);
        svg('line', { x1: X(v[1]), x2: X(v[2]), y1: y, y2: y, class: 'pol__ci' }, g);
        svg('line', { x1: X(v[1]), x2: X(v[1]), y1: y - 4, y2: y + 4, class: 'pol__ci' }, g);
        svg('line', { x1: X(v[2]), x2: X(v[2]), y1: y - 4, y2: y + 4, class: 'pol__ci' }, g);
        svg('circle', { cx: X(v[0]), cy: y, r: lv[0] === 'c' ? 7.5 : 6, class: 'pol__dot' }, g);
        text(s, X(v[0]), lv[0] === 'u' ? y + 19 : y - 12, signed(v[0], 2), { class: 'pol__r' + (lv[0] === 'u' ? ' pol__r--u' : ''), 'text-anchor': 'middle' });
        text(s, W - 2, y + 4, v[3].toFixed(3), { class: 'pol__q' + (sig ? ' is-sig' : ''), 'text-anchor': 'end' });
      });
    });
  }

  /* ---------- Engagement benchmark (Table 27, Figure 4) ---------- */
  var BUDGETS = [1000, 5000, 10000, 20000, 30000, 50000];
  var BUDGET_LABEL = ['1k', '5k', '10k', '20k', '30k', '50k'];
  var AUTOGLUON = { rmsle: 1.274, mae: 32.04 };
  var TRAIN_ROWS = 1474989;
  var MODELS = [
    { id: 'tabfm',  name: 'TabFM',     fam: 'fm',   shape: 'circle',   rmsle: [1.302, 1.263, 1.260, 1.260, 1.272, 1.289], mae: [32.43, 32.02, 31.90, 31.93, 32.04, 32.44] },
    { id: 'tabpfn', name: 'TabPFN v3', fam: 'fm',   shape: 'square',   rmsle: [1.308, 1.277, 1.277, 1.274, 1.270, 1.265], mae: [32.36, 31.95, 31.99, 31.97, 31.97, 31.95] },
    { id: 'cat',    name: 'CatBoost',  fam: 'tree', shape: 'triangle', rmsle: [1.360, 1.302, 1.285, 1.274, 1.269, 1.262], mae: [32.96, 32.36, 32.22, 32.13, 32.04, 31.97] },
    { id: 'lgbm',   name: 'LightGBM',  fam: 'tree', shape: 'diamond',  rmsle: [1.424, 1.343, 1.316, 1.289, 1.281, 1.268], mae: [33.72, 32.89, 32.73, 32.43, 32.25, 32.09] }
  ];
  var engHost = document.querySelector('[data-chart="eng"]');
  var engBtns = document.querySelector('[data-eng-buttons]');
  var engOut = document.querySelector('[data-eng-readout]');
  var committed = 1, shown = -1, buttons = [], eng = null;

  function marker(g, shape, cx, cy, r) {
    if (shape === 'circle') return svg('circle', { cx: cx, cy: cy, r: r }, g);
    if (shape === 'square') return svg('rect', { x: cx - r * .88, y: cy - r * .88, width: r * 1.76, height: r * 1.76, rx: 1.5 }, g);
    if (shape === 'triangle') return svg('path', { d: 'M' + cx + ' ' + (cy - r * 1.15) + 'L' + (cx + r * 1.05) + ' ' + (cy + r * .75) + 'L' + (cx - r * 1.05) + ' ' + (cy + r * .75) + 'Z' }, g);
    return svg('path', { d: 'M' + cx + ' ' + (cy - r * 1.2) + 'L' + (cx + r * 1.05) + ' ' + cy + 'L' + cx + ' ' + (cy + r * 1.2) + 'L' + (cx - r * 1.05) + ' ' + cy + 'Z' }, g);
  }

  function drawEng() {
    var cw = engHost.clientWidth || 600, narrow = cw < 520;
    engHost.innerHTML = '';
    var EW = narrow ? cw : 600, EH = narrow ? 300 : 380, ml = 42, mr = narrow ? 14 : 84, mt = 18, mb = 40;
    var lx0 = Math.log10(820), lx1 = Math.log10(56000), y0 = 1.25, y1 = 1.43;
    var EX = function (n) { return ml + (Math.log10(n) - lx0) / (lx1 - lx0) * (EW - ml - mr); };
    var EY = function (v) { return mt + (y1 - v) / (y1 - y0) * (EH - mt - mb); };
    var es = svg('svg', { viewBox: '0 0 ' + EW + ' ' + EH, role: 'img', 'aria-labelledby': 'eng-t eng-d', class: 'eng' }, engHost);
    svg('title', { id: 'eng-t' }, es).textContent = 'Test RMSLE by number of labeled examples';
    svg('desc', { id: 'eng-d' }, es).textContent = MODELS.map(function (m) {
      return m.name + ': ' + m.rmsle.map(function (v, i) { return BUDGET_LABEL[i] + ' ' + v.toFixed(3); }).join(', ') + '.';
    }).join(' ') + ' AutoGluon ensemble on all training rows: 1.274.';
    [1.25, 1.30, 1.35, 1.40].forEach(function (v) {
      svg('line', { x1: ml, x2: EW - mr, y1: EY(v), y2: EY(v), class: 'eng__grid' }, es);
      text(es, ml - 8, EY(v) + 4, v.toFixed(2), { class: 'ax', 'text-anchor': 'end' });
    });
    BUDGETS.forEach(function (b, i) { text(es, EX(b), EH - mb + 20, BUDGET_LABEL[i], { class: 'ax', 'text-anchor': 'middle' }); });
    text(es, (ml + EW - mr) / 2, EH - 4, 'labeled examples (log scale)', { class: 'ax ax--title', 'text-anchor': 'middle' });
    var colRect = svg('rect', { y: mt - 6, height: EH - mt - mb + 12, width: 34, rx: 10 }, svg('g', { class: 'eng__col' }, es));
    svg('line', { x1: ml, x2: EW - mr, y1: EY(AUTOGLUON.rmsle), y2: EY(AUTOGLUON.rmsle), class: 'eng__ref' }, es);
    text(es, ml + 6, EY(AUTOGLUON.rmsle) + (narrow ? -6 : 15), narrow ? 'AutoGluon' : 'AutoGluon, full data: 1.274', { class: 'eng__reflabel', 'text-anchor': 'start' });
    var seriesG = {};
    MODELS.forEach(function (m) {
      var g = svg('g', { class: 'eng__s eng__s--' + m.id + ' eng__s--' + m.fam }, es);
      svg('path', { d: m.rmsle.map(function (v, i) { return (i ? 'L' : 'M') + EX(BUDGETS[i]).toFixed(1) + ' ' + EY(v).toFixed(1); }).join(''), class: 'eng__line' }, g);
      m.rmsle.forEach(function (v, i) { marker(g, m.shape, EX(BUDGETS[i]), EY(v), narrow ? 4.8 : 5.5).setAttribute('class', 'eng__mk'); });
      seriesG[m.id] = g;
    });
    if (!narrow) {
      var last = BUDGETS.length - 1;
      var ends = MODELS.map(function (m) { return { m: m, y: EY(m.rmsle[last]) }; }).sort(function (a, b) { return a.y - b.y; });
      for (var k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 15) ends[k].y = ends[k - 1].y + 15;
      ends.forEach(function (st) { text(es, EX(BUDGETS[last]) + 13, st.y + 4, st.m.name, { class: 'eng__name eng__name--' + st.m.fam }); });
      var ax = EX(5000), ay = EY(1.263), ann = svg('g', { class: 'eng__ann' }, es);
      svg('path', { d: 'M' + (ax - 10) + ' ' + (ay + 6) + ' Q ' + (ax - 26) + ' ' + (ay + 16) + ' ' + (ax - 44) + ' ' + (ay + 15) }, ann);
      text(ann, ax - 48, ay + 19, '0.34% of labels', { class: 'eng__anntext', 'text-anchor': 'end' });
    }
    // Hover previews a budget; click commits it. Leaving the chart restores the committed one.
    BUDGETS.forEach(function (b, i) {
      var x = EX(b), prev = i ? EX(BUDGETS[i - 1]) : ml, next = i < BUDGETS.length - 1 ? EX(BUDGETS[i + 1]) : EW - mr;
      var x0r = i ? (x + prev) / 2 : ml, x1r = i < BUDGETS.length - 1 ? (x + next) / 2 : EW - mr;
      var r = svg('rect', { x: x0r, y: mt, width: x1r - x0r, height: EH - mt - mb, class: 'eng__hit' }, es);
      r.addEventListener('mouseenter', function () { show(i, true); });
      r.addEventListener('click', function () { commit(i); });
    });
    es.addEventListener('mouseleave', function () { show(committed, false); });
    eng = { es: es, EX: EX, colRect: colRect, seriesG: seriesG };
    shown = -1; show(committed, false);
  }

  function show(i, preview) {
    if (!eng || i === shown) return; shown = i;
    eng.colRect.setAttribute('x', eng.EX(BUDGETS[i]) - 17);
    eng.colRect.parentNode.classList.toggle('is-preview', !!preview);
    eng.es.querySelectorAll('.eng__mk.is-on').forEach(function (n) { n.classList.remove('is-on'); });
    MODELS.forEach(function (m) { eng.seriesG[m.id].querySelectorAll('.eng__mk')[i].classList.add('is-on'); });
    engOut.setAttribute('aria-live', preview ? 'off' : 'polite');
    var rows = MODELS.map(function (m) { return { m: m, r: m.rmsle[i], a: m.mae[i] }; }).sort(function (a, b) { return a.r - b.r; });
    var html = '<p class="readout__head"><b>' + BUDGETS[i].toLocaleString('en-US') + '</b> labeled examples <span>' + (BUDGETS[i] / TRAIN_ROWS * 100).toFixed(2) + '% of the 1,474,989 training rows</span></p><ol>';
    rows.forEach(function (row) {
      html += '<li class="readout__row" data-model="' + row.m.id + '">' +
        '<span class="readout__mk readout__mk--' + row.m.id + '" aria-hidden="true"></span>' +
        '<span class="readout__name">' + row.m.name + '<small>' + (row.m.fam === 'fm' ? 'foundation model, in-context' : 'gradient boosting, trained') + '</small></span>' +
        '<span class="readout__v num">' + row.r.toFixed(3) + '<small>MAE ' + row.a.toFixed(2) + '</small></span></li>';
    });
    engOut.innerHTML = html + '</ol><p class="readout__foot">Ranked by test RMSLE, lower is better. The dashed line is the full-data AutoGluon ensemble (1.274), a descriptive reference from the main experiment that was not recomputed within this sweep.</p>';
  }
  function commit(i) {
    committed = i;
    buttons.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    shown = -1; show(i, false);
  }

  if (engHost) {
    BUDGET_LABEL.forEach(function (lab, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'seg__btn'; b.textContent = lab;
      b.addEventListener('click', function () { commit(i); });
      engBtns.appendChild(b); buttons.push(b);
    });
    engOut.addEventListener('mouseover', function (e) {
      var li = e.target.closest('[data-model]'), id = li ? li.getAttribute('data-model') : null;
      if (!eng) return;
      eng.es.classList.toggle('has-focus', !!id);
      MODELS.forEach(function (m) { eng.seriesG[m.id].classList.toggle('is-focus', m.id === id); });
    });
    engOut.addEventListener('mouseleave', function () { if (eng) eng.es.classList.remove('has-focus'); });
    drawEng(); commit(1);
  }
  if (polHost) drawPol();

  /* Redraw charts when their width changes (phones, rotation, window resize). */
  var lastW = {};
  function redrawIfResized(host, fn) {
    var w = host.clientWidth;
    if (lastW[host.dataset.chart] !== undefined && Math.abs(lastW[host.dataset.chart] - w) < 2) return;
    lastW[host.dataset.chart] = w; fn();
  }
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () {
      if (polHost) redrawIfResized(polHost, drawPol);
      if (engHost) redrawIfResized(engHost, drawEng);
    });
    if (polHost) ro.observe(polHost);
    if (engHost) ro.observe(engHost);
  }

  /* Arrow keys move through every segmented control, like scrubbing a slider. */
  document.querySelectorAll('.seg').forEach(function (group) {
    group.addEventListener('keydown', function (e) {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(e.key) < 0) return;
      var btns = Array.prototype.slice.call(group.querySelectorAll('button'));
      var i = btns.indexOf(document.activeElement); if (i < 0) return;
      var j = e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length;
      e.preventDefault(); btns[j].focus(); btns[j].click();
    });
  });

  /* Field explorer tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-fields-tab]'));
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) {
        var on = o === t;
        o.setAttribute('aria-selected', String(on)); o.tabIndex = on ? 0 : -1;
        document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
      });
    });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var i = tabs.indexOf(t), j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      e.preventDefault(); tabs[j].focus(); tabs[j].click();
    });
  });

  /* ---------- Copy BibTeX ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = document.querySelector(btn.getAttribute('data-copy'));
      var label = btn.querySelector('[data-copy-label]');
      var done = function (ok) {
        label.textContent = ok ? 'Copied' : 'Press ⌘C';
        btn.classList.toggle('is-done', ok);
        setTimeout(function () { label.textContent = 'Copy'; btn.classList.remove('is-done'); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(src.textContent).then(function () { done(true); }, function () { done(false); });
      } else {
        var r = document.createRange(); r.selectNodeContents(src);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        try { done(document.execCommand('copy')); } catch (err) { done(false); }
      }
    });
  });
})();
