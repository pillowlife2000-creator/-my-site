/* Accessibility toolbar (self-contained, no third parties). Preferences are kept in localStorage. */
(function () {
  var KEY = 'a11y-prefs', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  var root = document.documentElement;
  var css = document.createElement('style');
  css.textContent = [
    'html.a11y-t1{font-size:112.5%}html.a11y-t2{font-size:125%}html.a11y-t3{font-size:143.75%}',
    'html.a11y-gray{filter:grayscale(1)}',
    'html.a11y-contrast body,html.a11y-contrast body *:not(img):not(video):not(svg):not(path):not(.a11y-ui):not(.a11y-ui *){background-color:#000!important;color:#fff!important;border-color:#fff!important;box-shadow:none!important;text-shadow:none!important}',
    'html.a11y-contrast a,html.a11y-contrast a *{color:#ffe600!important}',
    'html.a11y-contrast .btn{background-color:#ffe600!important;color:#000!important}',
    'html.a11y-links a{text-decoration:underline!important;background:#ffe600!important;color:#000!important;outline:2px solid #000}',
    'html.a11y-font body,html.a11y-font body *:not(i){font-family:Arial,Helvetica,sans-serif!important;letter-spacing:0!important}',
    'html.a11y-stop *,html.a11y-stop *::before,html.a11y-stop *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}',
    'html.a11y-cursor,html.a11y-cursor *{cursor:url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'48\' height=\'48\'><path d=\'M6 3l30 20-13 3 8 15-6 3-8-15-9 9z\' fill=\'black\' stroke=\'white\' stroke-width=\'3\'/></svg>") 4 2,auto!important}',
    '.a11y-ui{font-family:Arial,Helvetica,sans-serif!important;direction:rtl}',
    '.a11y-btn{position:fixed;z-index:9998;left:16px;bottom:86px;width:54px;height:54px;border:2px solid #fff;background:#0b0b0a;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;border-radius:0}',
    '.a11y-btn:focus-visible,.a11y-panel button:focus-visible{outline:3px solid #ffe600;outline-offset:2px}',
    '@media(max-width:900px){.a11y-btn{bottom:auto;top:86px;left:8px;width:46px;height:46px}}',
    'html.a11y-contrast .reveal,html.a11y-stop .reveal{opacity:1!important;transform:none!important}',
    '.a11y-panel{position:fixed;z-index:9999;left:16px;bottom:150px;width:min(320px,calc(100vw - 32px));max-height:calc(100vh - 180px);overflow:auto;background:#fff;color:#111;border:2px solid #0b0b0a;padding:1rem;box-shadow:0 12px 40px rgba(0,0,0,.35)}',
    '@media(max-width:900px){.a11y-panel{bottom:auto;top:140px;left:8px;max-height:calc(100vh - 160px)}}',
    '.a11y-panel[hidden]{display:none}',
    '.a11y-panel h2{font-size:1.1rem;margin:0 0 .7rem;color:#111}',
    '.a11y-panel .g{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}',
    '.a11y-panel button{min-height:44px;border:1px solid #111;background:#fff;color:#111;font:inherit;font-size:.95rem;cursor:pointer;padding:.4rem .5rem;border-radius:0}',
    '.a11y-panel button[aria-pressed=true]{background:#0b0b0a;color:#fff}',
    '.a11y-panel .r{margin-top:.6rem;width:100%}',
    '.a11y-panel a{display:block;margin-top:.7rem;color:#0b6a62;font-size:.95rem}'
  ].join('\n');
  document.head.appendChild(css);

  function apply() {
    root.classList.remove('a11y-t1', 'a11y-t2', 'a11y-t3');
    if (st.t) root.classList.add('a11y-t' + st.t);
    ['gray', 'contrast', 'links', 'font', 'stop', 'cursor'].forEach(function (k) { root.classList.toggle('a11y-' + k, !!st[k]); });
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    panel.querySelectorAll('[data-k]').forEach(function (b) { b.setAttribute('aria-pressed', String(!!st[b.dataset.k])); });
    var vids = document.querySelectorAll('video[autoplay], .hero-loop'); if (st.stop) vids.forEach(function (v) { try { v.pause(); } catch (e) {} });
  }

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'a11y-btn a11y-ui'; btn.setAttribute('aria-label', 'תפריט נגישות'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11yPanel');
  btn.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="4.2" r="2.2" fill="currentColor"/><path fill="currentColor" d="M4 8.2l8 1.2 8-1.2.5 1.9-5.7 1.1v3.1l1.9 6.6-2 .6-1.9-5.7h-1.6l-1.9 5.7-2-.6 1.9-6.6v-3.1L3.5 10.1z"/></svg>';
  var panel = document.createElement('div');
  panel.id = 'a11yPanel'; panel.className = 'a11y-panel a11y-ui'; panel.hidden = true; panel.setAttribute('role', 'region'); panel.setAttribute('aria-label', 'כלי נגישות');
  panel.innerHTML = '<h2>כלי נגישות</h2><div class="g">'
    + '<button type="button" data-a="plus">הגדלת טקסט +</button><button type="button" data-a="minus">הקטנת טקסט −</button>'
    + '<button type="button" data-k="contrast" aria-pressed="false">ניגודיות גבוהה</button><button type="button" data-k="gray" aria-pressed="false">גווני אפור</button>'
    + '<button type="button" data-k="links" aria-pressed="false">הדגשת קישורים</button><button type="button" data-k="font" aria-pressed="false">גופן קריא</button>'
    + '<button type="button" data-k="stop" aria-pressed="false">עצירת תנועה</button><button type="button" data-k="cursor" aria-pressed="false">סמן גדול</button>'
    + '</div><button type="button" class="r" data-a="reset">איפוס הגדרות</button><a href="accessibility.html">הצהרת נגישות</a>';
  var live = document.createElement('div'); live.className = 'a11y-ui'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite'); live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
  document.body.appendChild(btn); document.body.appendChild(panel); document.body.appendChild(live);

  btn.addEventListener('click', function () { var o = panel.hidden; panel.hidden = !o; btn.setAttribute('aria-expanded', String(o)); if (o) panel.querySelector('button').focus(); });
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) st[b.dataset.k] = !st[b.dataset.k];
    else if (b.dataset.a === 'plus') st.t = Math.min((st.t || 0) + 1, 3);
    else if (b.dataset.a === 'minus') st.t = Math.max((st.t || 0) - 1, 0);
    else if (b.dataset.a === 'reset') st = {};
    apply();
    live.textContent = b.dataset.a === 'reset' ? 'ההגדרות אופסו' : b.dataset.k ? b.textContent + (st[b.dataset.k] ? ': פעיל' : ': כבוי') : 'גודל הטקסט: ' + (st.t || 0) + ' מתוך 3';
  });
  document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
  apply();
})();
