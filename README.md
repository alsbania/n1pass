# N1 高频词汇 · 背单词 PWA

把《新完全掌握日语能力考试 N1 高频词汇手册》的 **2200 个词条**做成一个能背、能复习、能记错题的网页应用。

**纯 C#（Blazor WebAssembly）**，没有后端、没有数据库、没有服务器，托管在 GitHub Pages 上。
电脑和手机浏览器打开即用，iPhone 可以「添加到主屏幕」当 App，首次打开后**断网也能背**。

> **在线使用**：<https://alsbania.github.io/n1pass/>
> **仓库**：<https://github.com/alsbania/n1pass>

<p align="center">
  <img src="screenshots/home.png" width="220" alt="首页">
  <img src="screenshots/study-back.png" width="220" alt="背诵">
  <img src="screenshots/fastscan.png" width="220" alt="500 快扫">
</p>

---

## 功能

| 功能 | 说明 |
| --- | --- |
| **顺序背** | 按编号 0001 → 2200 一路往下，进度自动保存，下次打开从断点继续 |
| **三档自评** | 翻面看读音和释义后，点「记住了 / 模糊 / 忘了」，不打断节奏 |
| **反向背** | 右上角一键切换「日 → 中 / 中 → 日」，看中文回忆日语 |
| **随机抽题** | 20 / 50 / 100 / 500 四档；抽完固定成一组，可随时重抽 |
| **500 快扫** | 500 档只出「会 / 不会」，一屏一个词，用来快速筛出生词 |
| **错题本** | 「忘了」自动进错题本；连续 2 次「记住了」自动移出并记为已掌握 |
| **待巩固** | 「模糊」单独归一类，不和「真不会」混在一起 |
| **备份** | 导出 / 导入 JSON，换设备或清缓存前先存一份 |
| **清单导出** | 错题本、报错清单导出 CSV，Excel / WPS 直接打开 |
| **数据报错** | 背的过程中发现读音释义有误，点「报错」记一笔，可导出一份清单统一修订 |
| **离线** | Service Worker 缓存整站，地铁里没网也能背 |
| **键盘操作** | 电脑上：空格翻面，`1` / `2` / `3` 对应三档自评 |

进度只存在**你自己的浏览器**里（localStorage），不联网、不上传、不需要注册。

---

## 快速开始

### 直接用

手机或电脑浏览器打开 <https://alsbania.github.io/n1pass/> 即可。

**iPhone 装到桌面**：必须用 **Safari** 打开 → 底部「分享」→ 往下滑 → **添加到主屏幕**。
**Android**：Chrome 打开 → 右上角 `⋮` → **添加到主屏幕 / 安装应用**。

> 首次打开要下载约 6.5 MB 的 .NET 运行时，国内网络下可能需要几十秒；之后有缓存，秒开且可离线。

### 本地运行

需要 [.NET 10 SDK](https://dotnet.microsoft.com/download)。

```bat
cd app
dotnet run --launch-profile http
```

打开 <http://localhost:5007/>。

---

## 目录结构

| 路径 | 内容 |
| --- | --- |
| `app/` | Blazor 源码（C# + Razor） |
| `site/` | **发布产物**，也就是推到 GitHub Pages 的东西（含 `.nojekyll`） |
| `screenshots/` | README 用的截图（从线上站抓的） |
| `docs/` | [决策记录](docs/decisions-n1-vocab.md)、[部署说明](docs/部署到GitHub-Pages.md)、[词表校对样张](docs/proofread-sample-30.md) |
| `tools/` | 词表导出、图标生成、打包脚本、浏览器自动化测试 |
| `N1高频词汇_背诵表.xlsx` | 原始词表（2200 条，编号 / 单词 / 读音 / 中文释义 / 分类） |

源码结构：

```
app/
├── Models/Models.cs        词条、学习记录、随机组、持久化状态
├── Services/
│   ├── WordStore.cs        加载并索引 2200 条词表
│   ├── AppStore.cs         背诵引擎：进度、错题、随机、导入导出
│   └── AppJson.cs          System.Text.Json 源生成（裁剪安全）
├── Components/             首页 / 背诵 / 随机 / 错题本 / 设置
└── wwwroot/
    ├── data/words.json     构建时从 xlsx 生成
    ├── css/app.css
    └── js/app.js           localStorage、下载、confirm 的 JS 互操作
```

---

## 开发

### 重新生成词表

```bat
python tools\export_words.py
```

从 `N1高频词汇_背诵表.xlsx` 生成 `app/wwwroot/data/words.json`，并抽 30 条校对样张。

### 重新打包发布

```bat
powershell -ExecutionPolicy Bypass -File tools\build-site.ps1
```

发布 → 清空 `site/`（保留 `.git`）→ 去掉 `.br`/`.gz` → 补 `.nojekyll`，最后输出体积统计。

### 测试

自动化测试用 Playwright 驱动本机 Edge，覆盖 17 项：顺序背诵、翻面、进度持久化、错题进出规则、500 快扫、随机组续上、JSON 导出导入、CSV 导出。

```bat
cd tools\e2e
node check.js                                            :: 测本地 dev server
set BASE=http://localhost:8100/site/ && node check.js    :: 测静态产物（子路径）
set BASE=https://alsbania.github.io/n1pass/ && node check-live.js   :: 测线上
```

---

## 部署

见 [docs/部署到GitHub-Pages.md](docs/部署到GitHub-Pages.md)，包含建仓库、推送、开 Pages、手机安装和排错表。

---

## 词表说明

- 来源：《新完全掌握日语能力考试 N1 高频词汇手册》（石井怜子）
- 规模：2200 条，编号 0001–2200 连续，按 22 个词性·主题分类
- 字段：编号 / 单词 / 读音 / 中文释义 / 分类
- ⚠️ **词表由扫描页逐页视觉识别生成**，个别字形和释义可能有误。建议对照原书抽查；
  应用内提供「报错」按钮，收集后可从设置页导出 CSV 统一修订

---

## 几个关键取舍

| 决定 | 原因 |
| --- | --- |
| **网页 / PWA，不做原生 App** | 真 iOS App 需要 Mac + 每年 $99 苹果开发者账号；PWA 一个链接就能用，零成本、免审核、免备案 |
| **不做 URL 路由** | GitHub Pages 没有 SPA fallback，一旦用路由，刷新子页面就 404 |
| **不做多设备同步** | 同步要账号 + 服务器 + 备份，是整件事里最容易烂的部分，和「背单词」无关 |
| **自评翻面，不做选择题** | 需求是「背诵」不是「测试」；给 2200 个词造干扰项工作量翻倍且容易误导 |
| **连续 2 次才对才移出错题本** | 一次答对容易假掌握 |

完整推理见 [docs/decisions-n1-vocab.md](docs/decisions-n1-vocab.md)。

---

## 已知限制

- **首屏 6.5 MB**：GitHub Pages 不支持 br 预压缩，只能下未压缩的 wasm。换 Cloudflare Pages 可降到约 3 MB，代码不用改
- **iPhone 只能用 Safari 安装**：微信 / QQ 内置浏览器不支持「添加到主屏幕」
- **进度不跨设备**：手机和电脑各存各的，靠 JSON 导出导入搬
- **没有间隔重复算法**：目前是三档自评 + 连续 2 次移出，不是 SRS
- **词表未逐条人工校对**

## 后续可做

- 按 22 个分类筛选背诵
- 间隔重复（SRS）复习队列
- 多设备同步（需要账号体系）
- 词表人工校订 + 版本化
- 深色模式

---

## 技术栈

.NET 10 · Blazor WebAssembly · PWA（Service Worker）· GitHub Pages
词表处理：Python + openpyxl ｜ 自动化测试：Playwright + Edge
