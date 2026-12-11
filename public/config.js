window.IGPC_API_BASE = window.IGPC_API_BASE || '';

/* Wire Analytics PCV buttons -> exact PCV dashboard at /pcv.html */
(function () {
  function go(code) {
    var c = String(code || 'PCV1').toUpperCase().replace('PCV.', 'PCV');
    if (['PCV1', 'PCV2', 'PCV3', 'PCV4'].indexOf(c) < 0) c = 'PCV1';
    window.location.href = '/pcv.html#' + c;
  }
  function bind() {
    document.querySelectorAll('.ig-pcv, [data-pcv], button.pcv, .pcvbar .pcv, .an-pcv button').forEach(function (b) {
      if (b.dataset.pcvWired === '1') return;
      b.dataset.pcvWired = '1';
      b.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        var code = b.getAttribute('data-pcv') || b.dataset.pcv;
        if (!code) {
          var m = (b.textContent || '').match(/PCV\.?\s*([1-4])/i);
          code = m ? ('PCV' + m[1]) : 'PCV1';
        }
        go(code);
      }, true);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
  setTimeout(bind, 300);
  setTimeout(bind, 1200);
})();
