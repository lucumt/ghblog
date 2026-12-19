# 外链独立页面 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将顶部「外链」菜单由直接跳转 `tech.lucumt.info` 改为站内独立页面 `/links/`，以卡片形式展示三个自建站点及说明。

**Architecture:** 沿用关于我页面的做法：`content/links.md` 内联 HTML 输出页面结构，`assets/sass/_partial/_links.scss` 提供沿用设计令牌的定制样式，`single.html` 通过 front matter 开关隐藏通用 PAGE 标题区，菜单仍由 `config.toml` 统一驱动桌面端与移动端。

**Tech Stack:** Hugo v0.170.0、Dart Sass（经 Hugo `toCSS` 管道编译）。

**Spec:** `docs/superpowers/specs/2026-12-20-links-page-design.md`

## Global Constraints

- 三个站点文案必须与需求逐字一致：
  - `https://tech.lucumt.info`：`个人日常记录的各种技术文章与链接`
  - `https://book.lucumt.info`：`规划中的用于记录各种书籍的站点(未实现)`
  - `https://digital.lucumt.info`：`自己梦想中的OPC公司`
- 卡片整卡可点击，`target="_blank"` 且 `rel="noopener"`。
- 页面样式颜色使用 `_css-variables.scss` 的设计令牌，自动适配明暗主题；Hero 沿用关于我页面的固定渐变。
- 仅修改 `.single-page .links-page` 作用域内的样式，不影响其它页面。
- 除非用户明确要求，否则不要执行 git commit。

## Review Focus

- 菜单在桌面端与移动端都指向 `/links/`，访问 `/links/` 时「外链」高亮且不新开窗口。
- 模板改动只对 `links` 页面隐藏 PAGE 标题区，关于我页面与普通文章标题保持不变。
- 暗色主题下 Hero 与卡片背景/文字对比正常。
- 平板宽度下第三张卡片占满整行，手机宽度下三张卡片均为单列。
- 键盘 Tab 聚焦卡片时焦点轮廓可见。

---

### Task 1: 外链页面内容与导航接线

**Files:**
- Create: `content/links.md`
- Modify: `layouts/_default/single.html:4-13`
- Modify: `config.toml:56-60`

**Interfaces:**
- Consumes: `layouts/_default/single.html` 中 `.Content` 与 `.Params.hidePageHeader`；`header.html` / `slideout.html` 使用的 `.Site.Menus.main`。
- Produces: `content/links.md` front matter 标记 `hidePageHeader: true`；页面 HTML 根节点 `.links-page`，内部类名 `links-hero`、`links-eyebrow`、`links-title`、`links-lead`、`links-hero-meta`、`links-section`、`links-section-head`、`links-section-eyebrow`、`links-section-title`、`links-grid`、`links-card`、`links-card-index`、`links-card-icon`、`links-card-domain`、`links-card-desc`、`links-card-foot`、`links-card-action`、`links-card-arrow`（Task 2 按这些类名编写样式）。

- [ ] **Step 1: 将「外链」菜单指向站内页面**

把 `config.toml` 中「外链」菜单项改为：

```toml
[[menu.main]]
	name = "外链"
	weight = 70
	identifier = "links"
	url = "/links/"
```

- [ ] **Step 2: 在单页模板中支持隐藏 PAGE 标题区**

将 `layouts/_default/single.html` 第 4 行的条件替换为：

```go-html-template
    {{- $hidePageHeader := or .Params.hidePageHeader (and .File (eq .File.BaseFileName "about")) -}}
    {{- if not $hidePageHeader }}
```

- [ ] **Step 3: 创建 `content/links.md`**

front matter 使用：`title: "外链"`、`date`/`lastmod: 2026-12-20T10:00:00+08:00`、`draft: false`、`author: "Rosen Lu"`、`description: "除飞狐的部落格之外，Rosen Lu 维护的其他站点导航。"`、`comment: false`、`toc: false`、`postMetaInFooter: false`、`hiddenFromHomePage: true`、`contentCopyright: false`、`reward: false`、`hideHeaderAndFooter: false`、`hidePageHeader: true`，其余开关与 `about.md` 保持一致。

正文使用以下结构（文案与属性按此为准）：

```html
<div class="links-page">
  <section class="links-hero">
    <p class="links-eyebrow">EXTERNAL LINKS · 外链</p>
    <h1 class="links-title">我的其他站点</h1>
    <p class="links-lead">除了飞狐的部落格，这里还收录了自己维护的几个站点。</p>
    <div class="links-hero-meta">
      <span>3 个站点</span>
      <span>均在新窗口打开</span>
    </div>
  </section>

  <section class="links-section">
    <div class="links-section-head">
      <p class="links-section-eyebrow">SITES</p>
      <h2 class="links-section-title">站点列表</h2>
    </div>
    <div class="links-grid">
      <!-- 三张 <a class="links-card" href="…" target="_blank" rel="noopener"> -->
      <!-- 每张卡片内部依次为：编号 01/02/03 的 links-card-index、
           links-card-icon（24×24 内联 SVG，stroke=currentColor）、
           links-card-domain、links-card-desc、
           links-card-foot > links-card-action（"访问站点" + links-card-arrow "↗"） -->
    </div>
  </section>
</div>
```

三张卡片的 `href`、`links-card-domain`、`links-card-desc` 与图标：

| 编号 | href / 域名标题 | 说明 | 图标（内联 SVG） |
| --- | --- | --- | --- |
| 01 | `https://tech.lucumt.info` / `tech.lucumt.info` | `个人日常记录的各种技术文章与链接` | 终端提示符 |
| 02 | `https://book.lucumt.info` / `book.lucumt.info` | `规划中的用于记录各种书籍的站点(未实现)` | 展开的书本 |
| 03 | `https://digital.lucumt.info` / `digital.lucumt.info` | `自己梦想中的OPC公司` | 火箭 |

- [ ] **Step 4: 构建并验证页面接线**

Run:
```bash
rm -rf .tmp-plan-check && hugo --destination .tmp-plan-check --cleanDestinationDir
test -f .tmp-plan-check/links/index.html
grep -q 'class="links-page"' .tmp-plan-check/links/index.html
! grep -q 'page-eyebrow' .tmp-plan-check/links/index.html
grep -q 'href="/links/"' .tmp-plan-check/links/index.html
grep -q '个人日常记录的各种技术文章与链接' .tmp-plan-check/links/index.html
grep -q '规划中的用于记录各种书籍的站点(未实现)' .tmp-plan-check/links/index.html
grep -q '自己梦想中的OPC公司' .tmp-plan-check/links/index.html
grep -q 'page-eyebrow' .tmp-plan-check/about/index.html
rm -rf .tmp-plan-check
```

Expected: 全部命令成功，构建输出无 ERROR。

---

### Task 2: 外链页面样式与最终验证

**Files:**
- Create: `assets/sass/_partial/_links.scss`
- Modify: `assets/sass/main.scss:19-20`

**Interfaces:**
- Consumes: Task 1 在 `content/links.md` 中输出的类名；`assets/sass/_css-variables.scss` 的设计令牌与 `assets/sass/_variables.scss` 的断点变量。
- Produces: 编译进 `main.scss` 的 `.single-page .links-page` 样式作用域。

- [ ] **Step 1: 编写 `assets/sass/_partial/_links.scss`**

以 `@use "../variables" as *;` 开头，所有规则包在 `.single-page .links-page { ... }` 内并设置 `box-sizing: border-box`、`line-height: 1.75`：

- `links-hero`：沿用 `_about.scss` 的圆环装饰与蓝青渐变（`#04495a → #067a92 → #0b7a5d`），`padding: 42px`，`margin: 0 0 30px`；`links-eyebrow`、`links-title`、`links-lead` 的字号与配色参照关于我页面；`links-hero-meta span` 使用白色半透明胶囊样式。
- `links-section` / `links-section-head` / `links-section-eyebrow` / `links-section-title`：复用关于我页面带左侧渐变竖条的区块标题样式。
- `links-grid`：三列等宽网格，`gap: 16px`。
- `links-card`：白/深色 `--color-surface` 卡片，`display: flex; flex-direction: column`，`padding: 24px 22px 20px`，重置全局内容链接的 `border-bottom` 与颜色；`links-card-desc` 使用 `flex: 1 0 auto` 使底部对齐；`transition` 使用 `var(--transition-base)`。
- `links-card-index`：右上角水印编号，`font-family: var(--font-mono)`、`opacity: 0.1`。
- `links-card-icon`：`46px` 渐变图标块，背景使用 `var(--color-logo-start)` → `var(--color-logo-end)`，白色图标。
- `links-card-domain`：`var(--color-heading)`、等宽字体、`18px`、`700`；`links-card-desc` 使用 `var(--color-text-soft)`。
- `links-card-foot`：顶部 1px 分隔线；`links-card-action` 使用 `var(--color-primary-dark)`；`links-card-arrow` 默认 `var(--color-faint)`。
- 悬停与聚焦：卡片上浮 `translateY(-4px)`、主色边框、`--shadow-md`，顶部 3px 主色→薄荷色渐变条淡入，域名与箭头变为主色，图标轻微放大；`:focus-visible` 显示 2px `var(--color-primary)` 轮廓。
- 响应式：
  - `max-width: $screen-tablet`：Hero 内边距 `32px 28px`；`links-grid` 两列，`.links-card:last-child { grid-column: 1 / -1; }`。
  - `max-width: $screen-phone`：Hero `24px 18px`、标题 `26px`；`links-section` 下边距 `26px`；单列网格、`gap: 12px`；`.links-card:last-child { grid-column: auto; }`。

- [ ] **Step 2: 引入样式**

在 `assets/sass/main.scss` 末尾追加：

```scss
@use "_partial/links";
```

- [ ] **Step 3: 构建并验证样式产物**

Run:
```bash
rm -rf .tmp-plan-check && hugo --destination .tmp-plan-check --cleanDestinationDir
CSS_FILE=$(ls .tmp-plan-check/css/main.min.*.css | head -1)
grep -o '\.single-page \.links-page' "$CSS_FILE" | head -1
grep -q 'links-card' "$CSS_FILE"
rm -rf .tmp-plan-check
```

Expected: 构建无 ERROR，输出包含 `.single-page .links-page` 与 `links-card`。

- [ ] **Step 4: 本地页面视觉与交互检查**

Run: `hugo server -D --renderToMemory --port 1313`（后台运行），然后用 Chrome headless 分别截取桌面（1440×1000）与手机（390×844）宽度下的 `/links/` 页面，并检查：

- 顶部「外链」高亮，悬停显示为站内链接，不触发 `target="_blank"`。
- 三张卡片在桌面三列、平板两列（第三张跨整行）、手机单列，长文案不溢出。
- 卡片整卡可点击，外链在新窗口打开规则为 `target="_blank" rel="noopener"`。
- 明暗主题切换后 Hero 与卡片文字、边框、图标清晰可读。
- 控制台无报错；停止临时启动的 Hugo 服务并清理截图临时目录。

- [ ] **Step 5: 检查工作区差异**

Run: `git status --short && git diff --stat`

Expected: 仅包含 `config.toml`、`layouts/_default/single.html`、`assets/sass/main.scss`、新增 `content/links.md`、`assets/sass/_partial/_links.scss`（以及未跟踪的设计稿/计划文档）。不要提交。
