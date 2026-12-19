// 見本用:窓の開け閉めと「戻る」だけ。データは変えない。
(function () {
  var detail = document.querySelector('dialog#detail');
  if (detail && detail.showModal) detail.showModal();
  document.addEventListener('click', function (e) {
    var back = e.target.closest('[data-mihon-back]');
    if (back) { e.preventDefault(); history.back(); return; }
    var open = e.target.closest('[data-mihon-open]');
    if (open) {
      e.preventDefault();
      var w = document.querySelector('dialog[data-part="' + open.getAttribute('data-mihon-open') + '"]');
      if (w) w.showModal();
      return;
    }
    var close = e.target.closest('dialog .close');
    if (close) {
      e.preventDefault();
      var dlg = close.closest('dialog');
      if (dlg.id === 'detail' && dlg.dataset.close) location.href = dlg.dataset.close; else dlg.close();
    }
  });
})();
