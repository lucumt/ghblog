---
title: "为博客添加白天与夜间模式切换功能"
date: 2026-12-19T23:00:00+08:00
lastmod: 2026-12-19T23:07:00+08:00
draft: false
keywords: ["hugo","even","主题","夜间模式","暗黑模式","CSS变量","JavaScript"]
description: "记录为 Hugo 博客新增白天/夜间模式切换功能的完整实现过程，包括设计令牌、防闪烁初始化、顶部切换按钮、主题持久化以及 giscus、Prism、Highcharts 等第三方组件的适配"
tags: ["hugo","go","主题","JavaScript"]
categories: ["个人博客"]
author: "Rosen Lu"

# You can also close(false) or open(true) something for this content.
# P.S. comment can only be closed
comment: true
toc: true
autoCollapseToc: false
postMetaInFooter: false
hiddenFromHomePage: false
borderImage: true
# You can also define another contentCopyright. e.g. contentCopyright: "This is another copyright."
contentCopyright: false
reward: false
mathjax: false
mathjaxEnableSingleDollar: false
mathjaxEnableAutoNumber: false

# You unlisted posts you might want not want the header or footer to show
hideHeaderAndFooter: false

# You can enable or disable out-of-date content warning for individual post.
# Comment this out to use the global config.
#enableOutdatedInfoWarning: false

flowchartDiagrams:
  enable: false
  options: ""

sequenceDiagrams:
  enable: false
  options: ""

mermaidDiagrams:
  enable: false
  options: ""

highchartsDiagrams:
  enable: false
  options: ""
---

{{% admonition warning "说明" false %}}
本文由AI生成，介意者勿看。
{{% /admonition %}}

博客完成主题改版后，整体配色以浅色蓝青风格为主，白天阅读体验比较清爽，但晚上长时间浏览时屏幕亮度仍然偏高。因此这次为站点补充了白天与夜间模式的切换能力：切换按钮放在页面右上角，与顶部导航菜单保持水平对齐，选择结果会保存在浏览器本地，刷新或再次访问时自动恢复。

<!--more-->

## 整体设计

主题改版时已经把主要颜色抽离为 `_css-variables.scss` 中的 CSS 自定义属性，页面大部分组件都通过 `var(--color-*)` 引用颜色。因此夜间模式不需要再写一套组件样式，只需要在 `<html>` 上切换 `data-theme="dark"`，并覆盖同名 CSS 变量即可。

整体实现包含四个部分：

1. **设计令牌**：在 `_css-variables.scss` 中为 `:root[data-theme="dark"]` 定义夜间配色变量。
2. **防闪烁初始化**：在 `<head>` 中同步读取 `localStorage` 与系统主题偏好，在样式加载前设置 `data-theme`，避免首屏白闪。
3. **切换按钮**：在桌面端 Header 菜单右侧、移动端导航栏右侧增加主题切换按钮。
4. **交互与适配**：在 `main.js` 中处理点击切换、持久化、giscus 评论主题同步、Prism 代码高亮与 Highcharts 图表重绘。

## 夜间配色与设计令牌

白天的设计令牌定义在 `:root` 中，夜间模式通过属性选择器覆盖。除了常规的文字、背景、边框、阴影变量外，还补充了实心按钮用途的 `--color-primary-solid`、Prism 代码高亮用途的 `--color-syntax-*` 以及提示块颜色等变量，避免夜间模式下出现亮度不足或对比度不够的问题。

```scss
:root {
  --color-primary: #067a92;
  --color-primary-dark: #056478;
  --color-primary-solid: #056478;
  --color-primary-solid-hover: #067a92;
  --color-bg: #f4f8fd;
  --color-surface: #ffffff;
  --color-text: #0f1b33;
  --color-border: rgba(21, 42, 74, 0.11);
}

:root[data-theme="dark"] {
  color-scheme: dark;

  --color-primary: #0c839a;
  --color-primary-dark: #5fd3e6;
  --color-primary-solid: #0b7a90;
  --color-primary-solid-hover: #0d8ca4;
  --color-bg: #0a1120;
  --color-surface: #111c2f;
  --color-text: #d3deed;
  --color-border: rgba(148, 178, 215, 0.16);
}
```

这里有两个细节值得说明：

- `color-scheme: dark` 会让浏览器原生控件（滚动条、表单控件等）也切换到暗色外观。
- `--color-primary-dark` 在浅色主题下用于深色文字强调，在夜间主题下调整为更亮的青色 `#5fd3e6`，保证在深色背景上的文字对比度；而需要填充背景并搭配白色文字的按钮改用 `--color-primary-solid`，避免亮色按钮配白字导致对比度不足。

## 防止主题闪烁的初始化脚本

如果等页面脚本加载完成后再切换主题，首屏会先闪现一帧浅色页面。为此在 `<head>` 中放置一段同步脚本，在 CSS 加载前就确定主题：

```javascript
<script>
  (function () {
    var root = document.documentElement;
    var stored = null;
    try { stored = localStorage.getItem('theme'); } catch (e) {}
    var theme = (stored === 'dark' || stored === 'light')
      ? stored
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  })();
</script>
```

主题选择遵循以下优先级：

1. 用户手动切换并写入 `localStorage` 的选择；
2. 没有保存过选择时，跟随操作系统的 `prefers-color-scheme`；
3. 两者都不可用时回退为白天模式。

## 右上角切换按钮与布局

### 桌面端 Header

页面顶部 Header 使用 Flex 布局，左侧是 Logo 与副标题，右侧是导航菜单。为了让按钮与菜单处于同一水平线上，将导航与按钮包裹在 `.header-actions` 容器中：

```html
<div class="header-actions">
  <nav class="site-navbar">
    <!-- 原有菜单 -->
  </nav>
  {{ partial "theme-toggle.html" . }}
</div>
```

按钮本身抽离为 `layouts/partials/theme-toggle.html`，内部同时放置月亮与太阳两个 SVG 图标，根据当前主题显示对应图标：

```html
<button type="button" class="theme-toggle" aria-label="切换到夜间模式" title="切换到夜间模式" aria-pressed="false">
  <svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" width="18" height="18" ...>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path>
  </svg>
  <svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" width="18" height="18" ...>
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41..."></path>
  </svg>
</button>
```

样式上让容器垂直居中并靠右排列，按钮固定为圆形尺寸，鼠标悬停时有轻微反馈：

```scss
.header .header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
  flex: 0 0 auto;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: var(--color-text-soft);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 50%;
  cursor: pointer;
}

.theme-toggle .theme-icon-sun { display: none; }
:root[data-theme="dark"] .theme-toggle .theme-icon-moon { display: none; }
:root[data-theme="dark"] .theme-toggle .theme-icon-sun { display: block; }
```

### 移动端导航栏

桌面 Header 在 1024px 以下会隐藏，因此移动端顶部导航栏也复用了同一个按钮模板，放在菜单图标左侧，并调整 Flex 的 `order` 保证顺序为“Logo - 切换按钮 - 菜单按钮”。

## 切换逻辑与持久化

交互逻辑放在 `assets/js/main.js` 中。点击按钮时读取当前 `data-theme` 并切换为相反主题，同时写入 `localStorage`，更新按钮的无障碍标签与 `meta[name="theme-color"]`。如果用户没有手动保存过主题，系统配色发生变化时也会实时跟随。

```js
function applyTheme(theme, persist) {
  if (theme !== 'dark' && theme !== 'light') theme = 'light';
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
  if (persist) {
    try { localStorage.setItem('theme', theme); } catch (e) {}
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
```

## 第三方组件与历史样式适配

主题切换会同时影响页面里的第三方组件和少量仍使用固定颜色的旧样式：

- **giscus 评论**：评论以 iframe 形式嵌入，页面主题变化后通过 `postMessage` 通知 giscus 切换主题，并监听 giscus 的首次消息，避免 iframe 尚未加载完成时消息丢失。

  ```js
  function syncGiscusTheme(theme) {
    const iframe = document.querySelector('iframe.giscus-frame');
    if (!iframe || !iframe.contentWindow || giscusTheme === theme) return;
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: theme } } },
      'https://giscus.app'
    );
    giscusTheme = theme;
  }
  ```

  <!-- -->

- **Prism 代码高亮**：Prism 的 `prism-solarizedlight` 主题在样式表之后加载，因此使用 `:root .token.*` 提高优先级，并改用 `--color-syntax-*` 变量，夜间模式下自动切换为深色代码配色。

- **Highcharts 图表**：新增 `chart_theme.html` 局部模板，在图表创建前根据当前 CSS 变量设置标题、坐标轴、图例、提示框的颜色；切换主题时遍历 `Highcharts.charts` 重绘现存图表。同时保留亮色模式下作者为坐标轴指定的特殊颜色，夜间模式则统一使用设计令牌中的可读颜色。

- **旧样式兼容**：将 `codetabs`、`details` 标题、`kbd`、文章过期提示等仍写死浅色背景的样式改为引用 CSS 变量，并为 `details.admonition` 折叠箭头等细节补充变量适配。

## 验证

构建后分别检查了以下场景：

1. 首次访问无本地记录时，能按系统偏好自动进入对应主题，且首屏不闪烁；
2. 点击右上角按钮在白天与夜间之间切换，图标、提示文字、`theme-color` 同步更新；
3. 刷新页面或重新打开标签页后保持上次选择；
4. 文章页代码块、提示块、图片、目录以及 giscus 评论区域在两种主题下均可读；
5. 归档、分类、标签页的统计图表在切换主题后文字与网格线随之更新。

通过 CSS 变量 + 属性选择器的方式扩展主题，后续如果还需要调整夜间配色，只需维护 `_css-variables.scss` 中的暗色令牌，不需要逐个修改组件样式。
