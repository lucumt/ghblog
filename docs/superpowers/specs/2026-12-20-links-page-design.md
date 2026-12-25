# 外链独立页面设计

日期：2026-12-20

## 目标

将顶部导航「外链」由直接跳转 `https://tech.lucumt.info` 改为站内独立页面 `/links/`，集中展示三个自建站点及说明。

## 采用方案

内联 HTML 卡片页（已确认），与关于我页面的实现方式保持一致：

- 新增 `content/links.md`：front matter + 内联 HTML，包含页面 Hero 与三张外链卡片。
- 新增 `assets/sass/_partial/_links.scss`，并在 `assets/sass/main.scss` 中引入。
- `layouts/_default/single.html` 支持通过 front matter `hidePageHeader: true` 跳过通用 PAGE 标题区（关于我页面保留原有逻辑）。
- `config.toml` 中「外链」菜单的 `url` 改为 `/links/`。

未采用：数据驱动模板（需额外 data 文件与模板，增删链接虽方便但结构更重）、默认 Markdown 列表（视觉较朴素，与关于我页面风格不统一）。

## 页面内容

- Hero 沿用关于我页面的蓝青渐变与圆环装饰：
  - 眉题：`EXTERNAL LINKS · 外链`
  - 标题：`我的其他站点`
  - 引导语：`除了飞狐的部落格，这里还收录了自己维护的几个站点。`
  - 信息胶囊：`3 个站点`、`均在新窗口打开`
- 区块标题：`SITES` / `站点列表`
- 三张卡片，整卡可点击，新窗口打开并带 `rel="noopener"`：
  1. `https://tech.lucumt.info` — 个人日常记录的各种技术文章与链接（代码终端图标）
  2. `https://book.lucumt.info` — 规划中的用于记录各种书籍的站点(未实现)（书本图标）
  3. `https://digital.lucumt.info` — 自己梦想中的OPC公司（火箭图标）
- 卡片结构：右上角编号水印（01–03）、图标、域名标题、说明文字、底部「访问站点 ↗」。

## 样式与适配

- 颜色全部引用 `_css-variables.scss` 的设计令牌，自动适配明暗主题；Hero 沿用关于我页面的固定渐变。
- 桌面端三列；平板端两列且第三张卡片占满整行；手机端单列。
- 保留卡片悬停上浮、顶部渐变条与键盘 `focus-visible` 样式。
- 页面关闭评论与目录。

## 验证

- `hugo` 构建通过并生成 `public/links/index.html`。
- 检查菜单高亮、三张卡片链接与文案、内链不新开窗口、外链新窗口打开。
- 本地启动页面，检查桌面/手机宽度及明暗主题下的显示效果。

## 后续调整（2026-12-20）

用户查看实现后陆续提出以下修改，已按以下最终形态调整：

1. 去除卡片底部的「访问站点」链接；卡片改为非链接的 `<article>`，由上方加粗域名 `<a class="links-card-domain" target="_blank" rel="noopener">` 承担跳转。
2. 去除「SITES / 站点列表」区块标题，Hero 下方直接展示卡片网格。
3. 去除 Hero 中的「3 个站点」「均在新窗口打开」两个胶囊标签。
4. 三个站点地址链接直接使用主题链接色（`--color-primary-dark`）显示，去除卡片与链接的鼠标悬停动效（上浮、顶部渐变条、图标缩放、变色、下划线），仅保留 `cursor: pointer` 与键盘 `:focus-visible` 轮廓。

对应移除 `_links.scss` 中 `.links-hero-meta`、`.links-section*`、`.links-card-foot`、`.links-card-action`、`.links-card-arrow` 样式，以及卡片与链接的 `:hover`、`transition` 与 `::before` 规则。

## 后续调整（2026-12-25）

1. 新增第四张卡片：`https://tank.lucumt.info/` — 基于AI开发的网页版坦克大战游戏，在线/离线均可运行（游戏手柄图标，编号 04）。
2. 卡片增至四张后，网格改为桌面端与平板端均为两列（2×2 排列）、手机端单列，并移除平板端「最后一张卡片占满整行」的规则。
