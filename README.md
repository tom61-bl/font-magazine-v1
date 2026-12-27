> **Part of the [Visual Atlas](https://github.com/tom61-bl/visual-atlas) 18-Volume Interactive Visual Aesthetics Flagship** ([Open Portal](https://tom61-bl.github.io/visual-atlas/) · [Issue 00 Manifesto](https://tom61-bl.github.io/visual-atlas/manifesto/))

# 字体志 · Visual Atlas Issue 01 / Type Specimen

[![Live Demo](https://img.shields.io/badge/Live_Demo-字体志_Issue_01-c9453d?style=for-the-badge)](https://tom61-bl.github.io/font-magazine-v1/)
[![Series](https://img.shields.io/badge/Visual_Atlas-Issue_01_of_18-171816?style=for-the-badge)](https://github.com/tom61-bl/visual-atlas)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-b1975b?style=for-the-badge)](./LICENSE)
[![Content License: CC BY-SA 4.0](https://img.shields.io/badge/Content-CC_BY--SA_4.0-545550?style=for-the-badge)](./LICENSE-CONTENT)

**同一句话，换副字形，就换副腔调。** 一本拿光学放大镜读的开源互动字体标本册：3 秒看懂宋体木版刹车印，1 秒把离婚协议书塞进站酷快乐体看语气当场翻车。

**Same words, different voice.** An open-source interactive typography specimen magazine. Inspect serif brake marks with a live 1.9× SVG anatomy loupe, or drop a divorce agreement into a bubbly display font to watch typography wreck the tone in real time.

---

## 视觉预览 / Visual Preview

<!-- Replace with recorded demo.gif (1280x720, <5MB) showing Glyph Anatomy Loupe + Tone Mismatch Comedy Lab -->
![字体志主视觉 · Type Specimen Hero](./client/public/assets/type-atlas-hero.jpg)

> **Demo GIF Slot**: `docs/demo-loupe-mismatch.gif` — 录制建议：3 秒展示「字形解剖放大镜」在 `永` 与 `g` 上滑动查看中宫红框与衬脚切线，3 秒展示「违和感喜剧实验室」切换 `离婚协议书 × 站酷快乐体` 并点开「截图分享卡模式」。

---

## 核心互动体验 / Interactive Highlights

| 模块 / Module | 中文体验 | English Description |
| --- | --- | --- |
| **字形解剖放大镜**<br>`Glyph Anatomy Loupe` | 在 `永`、`g`、`a`、`国` 上悬停、拖动或点击移动 1.9× 矢量放大镜，逐层开关中宫红框、衬脚切线、视觉/几何重心十字与粗细对比。 | Interactive 1.9× SVG loupe over `永`, `g`, `a`, `国` revealing counter bounding boxes, serif tangents, optical vs. geometric centers, and stroke contrast. |
| **违和感喜剧实验室**<br>`Tone Mismatch Comedy Lab` | 内置 `离婚协议书`、`米其林三星主厨菜单`、`凌晨三点分手短信`、`ICU 探视须知` 与自定义输入，配荒诞指数仪、编辑毒舌评语与一键「截图分享卡模式」。 | Serious presets + custom text paired with mismatched fonts, an absurdity meter, deadpan editor roasts, and one-click Poster Share Card mode. |
| **同文四体对比**<br>`Live Side-by-Side` | 输入任意一句话并拉动字号，同屏直面衬线、无衬线、手写与展示体的腔调落差。 | Type any sentence and scale live across Serif, Sans, Handwriting, and Display specimens. |
| **拉丁字体 · 测验 · 配对**<br>`Latin / Quiz / Pairing` | `/latin` 五类英文字骨，`/quiz` 性格测验，`/pairing` 品牌配对档案，`/learn` 学习路径与 `/glossary` 术语表。 | Dedicated subpages for Latin type anatomy, interactive font quiz, real brand pairings, learning path, and glossary. |

---

## Visual Atlas 五刊系列 / 5-Part Series

| 编号 | 刊名 / Issue | 线上地址 / Live URL |
| --- | --- | --- |
| `00` | 宣言 · Manifesto | https://tom61-bl.github.io/visual-atlas/manifesto/ |
| **`01`** | **字 · 字体志（本刊 / Current）** | **https://tom61-bl.github.io/font-magazine-v1/** |
| `02` | 色 · 色彩志 | https://tom61-bl.github.io/color-atlas/ |
| `03` | 光 · 光影志 | https://tom61-bl.github.io/light-shadow/ |
| `04` | 品牌 · 品牌美学拆解 | https://tom61-bl.github.io/brand-aesthetics-deconstruction/ |

---

## 本地运行 / Local Development

```bash
pnpm install
pnpm dev
```

类型检查与生产构建 / Typecheck & production build:

```bash
pnpm check
pnpm build
```

---

## GitHub 仓库元数据建议 / Repository Metadata & Topics

| 字段 / Field | 推荐值 / Recommended Value |
| --- | --- |
| **Description** | `Visual Atlas Issue 01 《字体志》— Interactive Chinese & Latin typography specimen with SVG Glyph Anatomy Loupe & Tone Mismatch Comedy Lab.` |
| **Website** | `https://tom61-bl.github.io/font-magazine-v1/` |
| **Topics** | `typography`, `visual-atlas`, `design-education`, `interactive-magazine`, `chinese-typography`, `font-anatomy`, `react`, `vite`, `svg` |

---

## 参与贡献 / Contributing

欢迎提交勘误、真实字体案例或双语润色，请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)、[CONTENT_SOURCES.md](./CONTENT_SOURCES.md) 与 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

---

## 双重开源协议 / Dual License

本项目采用双重许可，详见 [LICENSE](./LICENSE)：

- **源代码 / Source Code**: [MIT License](./LICENSE) — 可自由使用、修改与分发。
- **编辑文案与科普内容 / Editorial Text & Educational Content**: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) — 署名并采用相同方式共享。
- **第三方字体与品牌商标**: 仅作教学示范与评述，版权归各自字库厂商与品牌方所有。
