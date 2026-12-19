(function () {
  const header = document.getElementById('header');
  const progressBar = document.querySelector('.reading-progress > span');
  const article = document.querySelector('.single-post .post-body');

  function updateChrome() {
    const scrollTop = window.scrollY || window.pageYOffset || 0;

    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 6);
    }

    if (progressBar && article) {
      const articleTop = article.getBoundingClientRect().top + scrollTop;
      const start = articleTop - 120;
      const end = articleTop + article.offsetHeight - window.innerHeight * 0.55;
      const ratio = (scrollTop - start) / Math.max(end - start, 1);
      const percent = Math.max(0, Math.min(1, ratio)) * 100;
      progressBar.style.width = percent.toFixed(2) + '%';
    }
  }

  window.addEventListener('scroll', updateChrome, { passive: true });
  window.addEventListener('resize', updateChrome);
  updateChrome();
})();

$(document).ready(function () {
  Even.backToTop();
  Even.mobileNavbar();
  Even.toc();
  Even.fancybox();
});

Even.responsiveTable();
Even.flowchart();
Even.sequence();

if (window.hljs) {
  hljs.initHighlighting();
  Even.highlight();
} else {
  Even.chroma();
}