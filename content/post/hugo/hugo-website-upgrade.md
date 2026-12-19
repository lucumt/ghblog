---
title: "Hugo博客改版升级记录"
date: 2026-12-19T21:10:00+08:00
lastmod: 2026-12-19T21:45:00+08:00
draft: false
keywords: ["hugo","even","主题","博客改版","网站优化"]
description: "记录个人Hugo博客的改版升级过程，对比当前代码与master分支的主要改进点，并对主页、归档、标签、分类页面进行新旧版本截图对比"
tags: ["hugo","go"]
categories: ["个人博客"]
author: "Rosen Lu"

# You can also close(false) or open(true) something for this content.
# P.S. comment can only be closed
comment: true
toc: true
autoCollapseToc: true
postMetaInFooter: false
hiddenFromHomePage: false
borderImage: false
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
本文主要由AI生成，介意者勿看。
{{% /admonition %}}

近期基于原有的 [Even](https://github.com/olOwOlo/hugo-theme-even) 主题，对个人博客做了一次较大规模的改版升级。升级的主要原因在于：原有的博客样式已经有五年没有更新，且内容较为朴素单调，已经难以满足当前的阅读体验和视觉呈现需求。因此，这次改造不仅重新设计了页面的视觉风格与信息布局，还一并完成了 Hugo 高版本兼容、SCSS 模块化以及内容配置清理等工作。本文基于修改前后的代码比较，总结主要改进点，再通过新旧版本截图对主页、归档、标签和分类页面进行对比。

<!--more-->

## 代码层面的改进

本次改造共修改了 65 个已跟踪文件，并新增了 `assets/sass/_css-variables.scss`、`assets/sass/_partial/_beautify.scss`、`layouts/partials/post/status-icon.html` 等核心文件。对比 [lucumt/ghblog](https://github.com/lucumt/ghblog) 的 `master` 分支（提交 `7917e80f`），主要改进集中在以下几个方面。

### 视觉风格与设计令牌

- 引入 `assets/sass/_css-variables.scss` 作为全站设计令牌，将品牌色、文字色、背景色、边框、阴影、圆角、字体和过渡动画统一为 CSS 自定义属性。
- 新增 `assets/sass/_partial/_beautify.scss` 完成整体视觉刷新，组件样式统一引用设计令牌，减少硬编码颜色。
- 配色参考 [tech.lucumt.info](https://tech.lucumt.info/) 的浅色蓝青风格：
  - 页面背景：`#f4f8fd`，配合 `#f7fbff` 到 `#edf3fa` 的柔和渐变
  - 正文与标题：`#0f1b33`
  - 主色：`#067a92`，强调色：`#0b7a5d`
  - 代码块背景：`#e3eef9`
- 字体栈调整为 `Noto Sans SC / PingFang SC / Microsoft YaHei / system-ui` 等更适合中文阅读的组合，并增加响应式断点与 `prefers-reduced-motion` 支持。
- `config.toml` 新增 `themeColor = "#067a92"`，动态控制浏览器 `theme-color` 与导航栏颜色。

### 首页与全局框架

- 首页新增 Hero 区域（`layouts/index.html`），展示博客定位、引导按钮、文章/分类/标签统计以及代码卡片视觉元素。
- 新增“最新文章”分区标题与“查看全部”入口，文章列表改为卡片式摘要（`layouts/post/summary.html`），包含分类标签、日期、预计阅读时间、摘要和“阅读全文”入口。
- Header 改为吸顶毛玻璃样式，菜单高亮规则更精确：首页及顶层菜单页面按精确路径高亮，`content/post/` 下的文章详情页不高亮任何菜单，分类和标签的子详情页则高亮对应的“分类”或“标签”菜单；同时增加 Logo 副标题 `记录技术 · 分享思考`，外链自动在新窗口打开，并移除了旧版的 GitHub Fork 角标。
- 文章页顶部新增阅读进度条（`reading-progress`），滚动时 Header 自动切换阴影状态。
- 重构 Footer 布局，增加“关注我”社交链接分区、版权信息和顶部渐隐渐变背景。

### 文章详情页与搜索页

- 文章详情页（`layouts/post/single.html`）重排头部信息，展示分类胶囊、阅读时长、带图标的发布时间和标签列表。
- 文章目录由原先的绝对定位浮动方案改为右侧粘性侧栏（`.post-sidebar`），配合 `assets/js/even.js` 中的目录高亮逻辑，在长文章中保持目录可见。
- 优化正文排版，包括标题锚点、引用块、表格、行内代码、代码块、代码复制按钮、图片圆角和上下篇文章卡片。
- 搜索页（`layouts/_default/search.html`）重构为统一的页面头部、带提交按钮的搜索框以及卡片式搜索结果。
- 单页模板（`layouts/_default/single.html`）补充页面头部与描述信息展示。

### 归档、分类、标签与图表

- 归档、分类、标签页面顶部统一为紧凑的汇总工具栏：
  - 将“列表/统计（图表）”切换按钮与“共计 xxx 篇文章/个分类/个标签”合并到同一行，按钮位于统计文字左侧
  - 移除原先大号加粗的“文章归档/文章分类/文章标签”标题
- 归档列表（`layouts/partials/section_list.html`）优化年份标题样式与分隔线、文章行卡片样式和悬停反馈，并为日期列设置等宽数字对齐。
- 分类/标签列表（`layouts/_default/terms.html`）由旧版的云状排列改为响应式卡片网格，卡片展示名称与文章数量，悬停时增加强调边框与位移效果。
- 文章状态图标改进：
  - 使用直观的 SVG 图标替代原先的 `○` / `■` 符号
  - 草稿使用琥珀色铅笔图标，已发布文章使用绿色对勾图标，并补充 `title` 与 `aria-label` 提示
  - 仅当当前列表包含草稿文章时才显示文章类型图标
- Highcharts 统计图容器统一加上方形边框（`border-radius: 0`），并调整首个图表与工具栏之间的间距。
- 将 Highcharts 脚本从 CDN 引用改为本地静态资源（`static/lib/highcharts/`，v13.1.1），避免本地预览或 CDN 校验失败导致 `Highcharts is not defined` 错误，确保归档、分类、标签页的统计图均可正常打开。
- 图表配色与当前主题统一：
  - 归档、分类、标签图表中的旧绿色 `#16982B`（`rgb(22, 152, 43)`）替换为主色调 `#067a92`
  - 分类和标签页面中可钻取的矩形树图改用低饱和度的蓝青、青绿、灰蓝与暖沙色调色板，避免原先亮红、亮紫带来的强烈视觉冲突

### 交互脚本优化

- `assets/js/main.js` 新增阅读进度条和 Header 吸顶状态更新逻辑。
- `assets/js/even.js` 简化目录定位逻辑，配合 CSS 粘性侧栏实现目录高亮；移动端侧滑菜单宽度改为从 CSS 变量 `--slideout-width` 读取。
- 所有页面统一支持响应式布局、移动端导航、返回顶部按钮与语言选择器样式。

### Hugo 高版本兼容与构建维护

- GitHub Actions 工作流中的 Hugo 版本由 `0.126.1` 升级为 `0.170.0`，与本地构建版本保持一致。
- 迁移 `config.toml` 中已废弃的配置项：
  - `languageCode` → `locale`
  - `paginate` → `[pagination] pagerSize`
  - `pygments*` → `[markup.highlight]`
  - `googleAnalytics` → `[services.googleAnalytics]`
  - 修正 `[param.author]` 为 `[params.author]`
- 替换模板中已移除或废弃的 Hugo API：
  - `.Site.Author.name` → `.Site.Params.author.name`
  - `.Site.IsMultiLingual` → `hugo.IsMultilingual`
  - `.Site.LanguageCode` → `.Site.Language.Locale`
  - `.Site.Hugo.Version` → `hugo.Version`
  - `.Site.GoogleAnalytics` → `site.Config.Services.GoogleAnalytics.ID`
  - `.Site.BuildDrafts` → 基于当前列表是否包含草稿页面进行判断
- 修复内容文件中的 YAML front matter 问题：重复的 `tags` 字段、非法日期格式（如 `09S:35:50`）以及 front matter 中的 Tab 缩进，保证高版本 Hugo 可以正常解析。
- SCSS 全面迁移至 Dart Sass 模块体系：
  - `@import` 迁移为 `@use` 与 `@mixin` / `@include`
  - `darken()` 替换为 `color.adjust()`
  - `map-has-key()`、`map-get()`、`nth()` 替换为 `map.has-key()`、`map.get()`、`list.nth()`
  - 编译时实现 Dart Sass 零弃用警告
- 更新 `README.md`，补充基于 `hugo server -w -D --renderToMemory` 的常用启动命令与静态 HTML 生成命令。

## 新旧版本页面截图对比

对比环境说明：

- **旧版**：`https://lucumt.info/`（`master` 分支线上版本）
- **新版**：`http://127.0.0.1:1313/`（本次改造后的本地预览）
- 截图窗口尺寸：`1440 × 900`，截图日期：2026-12-19

> 说明：新版截图已包含本文，因此新版归档页显示 147 篇文章；旧版截图仍为 146 篇。

### 主页对比

<div class="version-compare">
  <figure class="version-shot version-shot-old">
    <figcaption><span class="version-badge">旧版</span><span class="version-source">lucumt.info</span></figcaption>
    <img src="/blog_img/hugo/hugo-website-upgrade/home-old.png" alt="旧版主页" title="旧版主页">
  </figure>
  <figure class="version-shot version-shot-new">
    <figcaption><span class="version-badge">新版</span><span class="version-source">127.0.0.1:1313</span></figcaption>
    <img src="/blog_img/hugo/hugo-website-upgrade/home-new.png" alt="新版主页" title="新版主页">
  </figure>
</div>

旧版主页采用纯白背景和单列文章列表，页面顶部带有 GitHub Fork 角标；新版主页增加了 Hero 介绍区、博客统计数据、代码卡片视觉区和卡片式文章摘要，Header 改为吸顶毛玻璃样式并增加副标题 `记录技术 · 分享思考`，整体配色调整为蓝青色调。

### 归档页面对比

<div class="version-compare">
  <figure class="version-shot version-shot-old">
    <figcaption><span class="version-badge">旧版</span><span class="version-source">lucumt.info</span></figcaption>
    <img src="/blog_img/hugo/hugo-website-upgrade/archive-old.png" alt="旧版归档页" title="旧版归档页">
  </figure>
  <figure class="version-shot version-shot-new">
    <figcaption><span class="version-badge">新版</span><span class="version-source">127.0.0.1:1313</span></figcaption>
    <img src="/blog_img/hugo/hugo-website-upgrade/archive-new.png" alt="新版归档页" title="新版归档页">
  </figure>
</div>

旧版归档页为纯文本时间线列表；新版将“列表/统计”切换与文章总数整合到顶部工具栏，年份标题增加分隔线，文章条目改为卡片行并优化了悬停效果和日期对齐方式。

### 标签页面对比

<div class="version-compare">
  <figure class="version-shot version-shot-old">
    <figcaption><span class="version-badge">旧版</span><span class="version-source">lucumt.info</span></figcaption>
    <img src="/blog_img/hugo/hugo-website-upgrade/tags-old.png" alt="旧版标签页" title="旧版标签页">
  </figure>
  <figure class="version-shot version-shot-new">
    <figcaption><span class="version-badge">新版</span><span class="version-source">127.0.0.1:1313</span></figcaption>
    <img src="/blog_img/hugo/hugo-website-upgrade/tags-new.png" alt="新版标签页" title="新版标签页">
  </figure>
</div>

旧版标签页使用居中云状排列展示标签和数量；新版改为响应式卡片网格，标签名称与文章数量分列左右，并整合了与归档页一致的顶部切换工具栏。

### 分类页面对比

<div class="version-compare">
  <figure class="version-shot version-shot-old">
    <figcaption><span class="version-badge">旧版</span><span class="version-source">lucumt.info</span></figcaption>
    <img src="/blog_img/hugo/hugo-website-upgrade/categories-old.png" alt="旧版分类页" title="旧版分类页">
  </figure>
  <figure class="version-shot version-shot-new">
    <figcaption><span class="version-badge">新版</span><span class="version-source">127.0.0.1:1313</span></figcaption>
    <img src="/blog_img/hugo/hugo-website-upgrade/categories-new.png" alt="新版分类页" title="新版分类页">
  </figure>
</div>

旧版分类页同样采用云状排列；新版使用与标签页统一的卡片网格布局，分类数量以胶囊样式展示，顶部工具栏与卡片间距针对桌面端和移动端分别做了适配。
