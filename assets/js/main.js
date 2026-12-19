(function () {
  const root = document.documentElement;
  const STORAGE_KEY = 'theme';
  const toggleButtons = document.querySelectorAll('.theme-toggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  const lightMetaColor = metaThemeColor ? metaThemeColor.getAttribute('content') : '#067a92';
  const darkMetaColor = '#0a1120';
  const originalAxisColors = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  let giscusTheme = null;
  let giscusReady = false;

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function getStoredTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (e) {
      return null;
    }
  }

  function updateToggleLabels(theme) {
    const label = theme === 'dark' ? '切换到白天模式' : '切换到夜间模式';
    toggleButtons.forEach(function (button) {
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
  }

  function syncGiscusTheme(theme) {
    const iframe = document.querySelector('iframe.giscus-frame');
    if (!iframe || !iframe.contentWindow || giscusTheme === theme) return;
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: theme } } },
      'https://giscus.app'
    );
    giscusTheme = theme;
  }

  function resolveAxisColor(axis, kind, fallback) {
    if (!originalAxisColors) return fallback;
    let record = originalAxisColors.get(axis);
    if (!record) {
      record = {};
      originalAxisColors.set(axis, record);
    }
    const key = kind + 'Color';
    if (!(key in record)) {
      const style = axis.options && axis.options[kind] && axis.options[kind].style;
      record[key] = style && style.color ? style.color : null;
    }
    return currentTheme() === 'light' && record[key] ? record[key] : fallback;
  }

  function updateCharts() {
    if (!window.Highcharts || typeof window.buildChartThemeOptions !== 'function') return;
    const options = window.buildChartThemeOptions();
    Highcharts.setOptions(options);
    (Highcharts.charts || []).forEach(function (chart) {
      if (!chart) return;
      try {
        chart.update({ chart: options.chart }, false, false, false);
      } catch (e) {}
      try {
        if (chart.title) chart.title.update({ style: options.title.style }, false);
        if (chart.subtitle) chart.subtitle.update({ style: options.subtitle.style }, false);
      } catch (e) {}
      (chart.xAxis || []).forEach(function (axis) {
        try {
          axis.update({
            labels: { style: { color: resolveAxisColor(axis, 'labels', options.xAxis.labels.style.color) } },
            title: { style: { color: resolveAxisColor(axis, 'title', options.xAxis.title.style.color) } },
            lineColor: options.xAxis.lineColor,
            tickColor: options.xAxis.tickColor,
            gridLineColor: options.xAxis.gridLineColor
          }, false);
        } catch (e) {}
      });
      (chart.yAxis || []).forEach(function (axis) {
        try {
          axis.update({
            labels: { style: { color: resolveAxisColor(axis, 'labels', options.yAxis.labels.style.color) } },
            title: { style: { color: resolveAxisColor(axis, 'title', options.yAxis.title.style.color) } },
            gridLineColor: options.yAxis.gridLineColor
          }, false);
        } catch (e) {}
      });
      try {
        if (chart.legend) chart.legend.update(options.legend, false);
      } catch (e) {}
      try {
        if (chart.credits) chart.credits.update({ style: options.credits.style }, false);
      } catch (e) {}
      try {
        chart.redraw(false);
      } catch (e) {}
    });
  }

  function applyTheme(theme, persist) {
    if (theme !== 'dark' && theme !== 'light') theme = 'light';
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? darkMetaColor : lightMetaColor);
    }
    updateToggleLabels(theme);
    syncGiscusTheme(theme);
    updateCharts();
  }

  toggleButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  });

  window.addEventListener('message', function (event) {
    if (event.origin !== 'https://giscus.app') return;
    if (!event.data || !event.data.giscus) return;
    if (!giscusReady) {
      giscusReady = true;
      // The first message means the iframe has loaded; resend the theme in
      // case an earlier postMessage was sent before giscus was ready.
      giscusTheme = null;
    }
    const theme = currentTheme();
    if (giscusTheme !== theme) {
      syncGiscusTheme(theme);
    }
  });

  if (window.matchMedia) {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = function (event) {
      if (!getStoredTheme()) applyTheme(event.matches ? 'dark' : 'light', false);
    };
    if (media.addEventListener) media.addEventListener('change', onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  }

  updateToggleLabels(currentTheme());
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', currentTheme() === 'dark' ? darkMetaColor : lightMetaColor);
  }
  syncGiscusTheme(currentTheme());
  if (currentTheme() === 'dark') updateCharts();
})();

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