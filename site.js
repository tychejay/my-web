/* 상단 바 — 스크롤하면 종이색 유리로 바뀝니다 (DESIGN.md · Navigation) */
(function () {
  var header = document.querySelector('header');
  if (!header) return;

  function sync() {
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  sync();
  window.addEventListener('scroll', sync, { passive: true });
})();
