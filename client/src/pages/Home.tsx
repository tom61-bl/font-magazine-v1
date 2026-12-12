/**
 * 活字标本册设计契约：以可操作的标本册呈现字体美学；字形解剖放大镜与违和感实验室为核心互动。
 */
import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Menu, ScanEye, X } from "lucide-react";
import ActionArchive from "@/components/ActionArchive";
import GlyphAnatomyLoupe from "@/components/GlyphAnatomyLoupe";
import SourcePanel from "@/components/SourcePanel";
import ToneMismatchLab from "@/components/ToneMismatchLab";
import { publicAsset, sitePath } from "@/lib/sitePath";

const ASSETS = {
  hero: publicAsset("type-atlas-hero.jpg"),
  specimen: publicAsset("type-atlas-specimen.jpg"),
  comparison: publicAsset("type-atlas-pairing.jpg"),
  mark: publicAsset("type-atlas-mark.png"),
};

type Category = {
  id: "serif" | "sans" | "hand" | "display";
  no: string;
  name: string;
  english: string;
  mini: string;
  title: string;
  descriptor: string;
  definition: string;
  features: string[];
  applications: string[];
  example: string;
  cue: string;
  fontClass: string;
  standIn?: string;
};

const CATEGORIES: Category[] = [
  {
    id: "serif",
    no: "01",
    name: "衬线体",
    english: "SERIF",
    mini: "宋体 · Garamond · Bodoni",
    title: "笔画有了刹车印，阅读就有了节拍。",
    descriptor: "典雅、稳定、有书卷气",
    definition: "宋体的三角衬脚源于木版雕版时的收刀刹车印：横细竖粗、末笔带顿，拉着视线稳稳滑过整行正文。",
    features: ["横竖有明确粗细差", "笔画末端留有三角顿笔或衬脚", "长篇排版时行气连贯、眼睛不易跳行"],
    applications: ["书籍与深度长文", "博物馆展签与编辑出版", "强调历史沉淀的品牌识别"],
    example: "纸上风景",
    cue: "盯住横画尽头：那枚小小三角顿笔，正帮视线稳稳停靠。",
    fontClass: "font-serif",
  },
  {
    id: "sans",
    no: "02",
    name: "非衬线体",
    english: "SANS SERIF",
    mini: "黑体 · Helvetica · Noto Sans",
    title: "剃掉衬脚，信息直奔眉心。",
    descriptor: "冷静、利落、高效率",
    definition: "黑体与现代无衬线剃掉笔画末端装饰，靠等粗骨架与干净切口在发光屏幕和高速导视牌上抢出清晰度。",
    features: ["起笔收笔切口干净", "笔画粗细均匀、骨架克制", "小字号与远距离扫视依然锐利"],
    applications: ["App 界面与网页正文", "地铁导视与公共警示", "科技与现代工业品牌"],
    example: "现在出发",
    cue: "看外轮廓：剃掉一切多余转折后，句子像口令一样直给。",
    fontClass: "font-sans",
  },
  {
    id: "hand",
    no: "03",
    name: "手写体",
    english: "HANDWRITING",
    mini: "楷体 · 行书 · Script",
    title: "笔锋一落，纸面就有了体温。",
    descriptor: "亲近、灵动、带手作感",
    definition: "手写体保留提按速度与连笔惯性，短句瞬间多出亲近感；塞进长段落则会让版面失控。",
    features: ["保留真实运笔方向与轻重", "字框不必严丝合缝", "字数越少，情绪浓度越高"],
    applications: ["请柬、贺卡与手账点题", "茶酒包装与文化展牌", "署名、引语与短标题"],
    example: "慢慢写下",
    cue: "看提按与连笔：你能从笔画里听出落笔快慢吗？",
    fontClass: "font-hand",
    standIn: "样张以马善政毛笔楷书示范手写大类。",
  },
  {
    id: "display",
    no: "04",
    name: "展示体",
    english: "DISPLAY",
    mini: "综艺体 · 海报体 · Decorative",
    title: "为第一眼抢戏而生。",
    descriptor: "醒目、夸张、性格外露",
    definition: "展示体把辨识度和情绪推到最前：极粗、极窄或带强装饰。只配站主标题位，绝不扛正文。",
    features: ["比例与轮廓极具戏剧张力", "隔着马路也能先声夺人", "字号越大越出彩，缩成小字即糊成团"],
    applications: ["演出海报与封面大字", "唱片封套与社交视觉", "高辨识度消费品牌"],
    example: "现在开场",
    cue: "退后两步眯眼看：字形轮廓本身就是半张海报。",
    fontClass: "font-display",
    standIn: "样张以站酷快乐体示范展示大类。",
  },
];

const DEFAULT_SAMPLE = "同一句话，换副字形，就换副腔调。";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState<Category["id"]>("serif");
  const [sample, setSample] = useState(DEFAULT_SAMPLE);
  const [size, setSize] = useState(42);

  const activeCategory = useMemo(
    () => CATEGORIES.find((category) => category.id === activeCategoryId) ?? CATEGORIES[0],
    [activeCategoryId],
  );
  const previewText = sample.trim() || "在这里输入一句话";

  const navigate = (id: string) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <div className="type-atlas">
      <header className="site-header" aria-label="字体志主导航">
        <button className="brand-lockup" onClick={() => navigate("top")} aria-label="回到首页">
          <img src={ASSETS.mark} alt="" className="brand-mark" />
          <span className="brand-word"><b>字体志</b><em>ISSUE 01 / TYPE</em></span>
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="页面章节">
          <button onClick={() => navigate("categories")}>四类字形</button>
          <button onClick={() => navigate("anatomy")}>解剖放大镜</button>
          <button onClick={() => navigate("mismatch")}>违和实验室</button>
          <button onClick={() => navigate("compare")}>同文对比</button>
          <a className="topic-link" href={sitePath("/latin")}>英文字体</a>
          <a className="nav-plain-link" href={sitePath("/quiz")}>测验</a>
          <a className="nav-plain-link" href={sitePath("/pairing")}>配对</a>
          <a className="nav-plain-link" href={sitePath("/learn")}>路径</a>
        </nav>
        <div className="header-tools">
          <span className="edition-chip"><span className="edition-dot" /> ISSUE 01</span>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="展开菜单">
            {menuOpen ? <X size={19} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <img className="hero-art" src={ASSETS.hero} alt="活字标本册与纸张纹理主视觉" />
          <div className="hero-wash" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-index"><span>VISUAL ATLAS / 01</span><span>TYPE SPECIMEN</span></div>
            <div className="proof-kicker"><span /> 一本拿放大镜读的字体标本册</div>
            <h1 id="hero-title"><span>字体的</span><i>腔调。</i></h1>
            <p className="hero-summary">同一句话，换副字形，就换副腔调。从木版宋体的收刀刹车印，到错位字体的喜剧翻车，亲手拆开字形秘密。</p>
            <div className="hero-actions">
              <button className="ink-button" onClick={() => scrollToId("anatomy")}>打开字形放大镜 <ArrowDownRight size={17} /></button>
              <button className="quiet-button" onClick={() => scrollToId("mismatch")}>玩违和感实验室 <ArrowUpRight size={16} /></button>
            </div>
            <div className="hero-footnote"><span>先别背字库名，</span><b>先学会听懂字形的语气。</b></div>
          </div>
          <aside className="hero-rail" aria-label="阅读路径">
            <div><strong>04</strong><span>衬线<br />非衬线<br />手写<br />展示</span></div>
            <p>一笔一画，皆是腔调。</p>
          </aside>
        </section>

        <section className="intro-section" aria-labelledby="intro-title">
          <p className="section-code">A / VOICE IN THE STROKE</p>
          <h2 id="intro-title">字形是文字说话的喉咙。<br /><i>笔画一变，语气全变。</i></h2>
          <div className="intro-notes">
            <p>别急着给字体贴好坏标签。先盯住三处：横画尽头有没有顿笔，字腔中宫收得紧不紧，粗细落差大不大。看懂这三处，街上每块招牌都在对你开口。</p>
            <span className="proof-stamp">LOOK<br />CLOSER</span>
          </div>
        </section>

        <section className="categories-section" id="categories" aria-labelledby="categories-title">
          <span className="bleed-backdrop" aria-hidden="true">01</span>
          <div className="section-topline"><span className="section-code">01 / TYPE FAMILIES</span><span className="topline-rule" /><span className="section-state">四种声音</span></div>
          <div className="category-intro">
            <div>
              <p className="eyebrow">字体分类</p>
              <h2 id="categories-title">先看大字样张，<br />再认它的脾气。</h2>
            </div>
            <p>切换下方四类标本，先盯住大字轮廓，再核对形态线索与真实场景。</p>
          </div>

          <div className="family-selector" role="tablist" aria-label="字体类别">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                className={activeCategory.id === category.id ? "family-card active" : "family-card"}
                onClick={() => setActiveCategoryId(category.id)}
                role="tab"
                aria-selected={activeCategory.id === category.id}
              >
                <span className="family-no">{category.no}</span>
                <strong className={category.fontClass}>{category.name}</strong>
                <em>{category.english}</em>
                <small>{category.mini}</small>
              </button>
            ))}
          </div>

          <article className="family-detail" aria-live="polite">
            <div className="detail-margin"><span>ARCHIVE NO.</span><b>TYPE / {activeCategory.no}</b><span>{activeCategory.english}</span></div>
            <div className="detail-glyph-wrap"><span className={`detail-glyph ${activeCategory.fontClass}`} aria-hidden="true">{activeCategory.example.slice(0, 1)}</span><span className="proof-cross" aria-hidden="true">+</span></div>
            <div className="detail-main">
              <p className="eyebrow">{activeCategory.name} · {activeCategory.descriptor}</p>
              <h3 className={activeCategory.fontClass}>{activeCategory.title}</h3>
              <p className="detail-definition">{activeCategory.definition}</p>
              {activeCategory.standIn && <p className="stand-in-note">{activeCategory.standIn}</p>}
              <div className="detail-columns">
                <div><span>形态线索</span><ul>{activeCategory.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
                <div><span>适用场景</span><ul>{activeCategory.applications.map((application) => <li key={application}>{application}</li>)}</ul></div>
              </div>
            </div>
            <aside className="detail-example"><span>短句样张</span><b className={activeCategory.fontClass}>{activeCategory.example}</b><p><ScanEye size={15} /> {activeCategory.cue}</p></aside>
          </article>
        </section>

        <section className="anatomy-section is-dark-spread" id="anatomy" aria-labelledby="anatomy-title">
          <span className="bleed-backdrop on-dark-bleed" aria-hidden="true">永</span>
          <div className="section-topline on-dark"><span className="section-code">02 / GLYPH ANATOMY LOUPE</span><span className="topline-rule" /><span className="section-state">字形解剖放大镜</span></div>
          <div className="anatomy-heading">
            <div>
              <p className="eyebrow">交互解剖台</p>
              <h2 id="anatomy-title">拿放大镜贴近看，<br />拆开一笔一画。</h2>
              <div className="marginalia-note on-dark-note">
                <svg width="42" height="22" viewBox="0 0 42 22" fill="none" aria-hidden="true">
                  <path d="M2 18C12 4 25 4 38 11M38 11L32 6M38 11L33 16" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>编辑手记：拖动镜头停在横画尽头，能看见木版刻刀留下的 31° 刹车印</span>
              </div>
            </div>
            <p>在 永、g、a、国 四个经典标本上移动镜头，逐层打开中宫红框、衬脚切线、视觉重心与粗细对比。</p>
          </div>
          <GlyphAnatomyLoupe />
        </section>

        <section className="mismatch-section" id="mismatch" aria-labelledby="mismatch-title">
          <span className="bleed-backdrop" aria-hidden="true">腔</span>
          <div className="section-topline"><span className="section-code">03 / TONE MISMATCH COMEDY LAB</span><span className="topline-rule" /><span className="section-state">违和感喜剧实验室</span></div>
          <div className="anatomy-heading">
            <div>
              <p className="eyebrow">腔调翻车现场</p>
              <h2 id="mismatch-title">选错字体，<br />正经话秒变喜剧。</h2>
              <div className="marginalia-note">
                <svg width="42" height="22" viewBox="0 0 42 22" fill="none" aria-hidden="true">
                  <path d="M2 16C14 5 26 6 38 14M38 14L32 10M38 14L33 19" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>试一试：离婚协议书 × 站酷快乐体，荒诞指数直接飙到 98%</span>
              </div>
            </div>
            <p>把离婚协议、米其林菜单或 ICU 须知塞进错位字体，看荒诞指数飙升，一键切入截图分享卡。</p>
          </div>
          <ToneMismatchLab />
        </section>

        <section className="comparison-section" id="compare" aria-labelledby="compare-title">
          <img className="comparison-art" src={ASSETS.comparison} alt="叠放的字体校样卡和测量线" />
          <div className="comparison-veil" />
          <div className="comparison-content">
            <div className="section-topline on-dark"><span className="section-code">04 / SAME WORDS, DIFFERENT VOICES</span><span className="topline-rule" /><span className="section-state">同文对比</span></div>
            <div className="compare-heading">
              <div><p className="eyebrow">实时试字</p><h2 id="compare-title">写一句你的话，<br /><i>听它如何变声。</i></h2></div>
              <p>把同一句话同时丢进四类字体里，拉大字号，直面腔调落差。</p>
            </div>

            <div className="compare-controls">
              <label className="sample-input"><span>你的文字</span><textarea value={sample} onChange={(event) => setSample(event.target.value)} maxLength={80} aria-label="输入用于字体对比的文字" /></label>
              <label className="size-control"><span>样张字号 <b>{size}px</b></span><input type="range" min="30" max="68" value={size} onChange={(event) => setSize(Number(event.target.value))} aria-label="调整样张字号" /><div><small>小</small><small>大</small></div></label>
            </div>

            <div className="comparison-grid" style={{ "--sample-size": `${size}px` } as React.CSSProperties}>
              {CATEGORIES.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={activeCategory.id === category.id ? "comparison-card active" : "comparison-card"}
                  onClick={() => setActiveCategoryId(category.id)}
                  aria-label={`查看${category.name}的解释`}
                >
                  <span className="comparison-meta"><i>{category.no}</i><em>{category.english}</em></span>
                  <p className={category.fontClass}>{previewText}</p>
                  {category.standIn && <small className="stand-in-note on-card">{category.standIn}</small>}
                  <span className="comparison-label">{category.name}<ChevronDown size={13} /></span>
                </button>
              ))}
            </div>
            <div className="comparison-observation"><span>此刻观察</span><p>{activeCategory.cue}</p><button onClick={() => scrollToId("categories")}>回到类别说明 <ArrowUpRight size={14} /></button></div>
          </div>
        </section>

        <section className="tips-section" id="tips" aria-labelledby="tips-title">
          <div className="tips-polaroid-col">
            <figure className="zine-polaroid">
              <div className="zine-polaroid-frame">
                <img src={ASSETS.specimen} alt="纸张上的字形标本和校样记号" />
              </div>
              <figcaption>
                <span>FIELD NOTE / 04</span>
                <em>退后两步看字形灰度，比凑近数像素更准</em>
              </figcaption>
            </figure>
          </div>
          <div className="tips-copy">
            <p className="section-code">05 / READ THE SHAPE</p>
            <h2 id="tips-title">下次挑字体，<br />先问这三件事。</h2>
            <div className="question-list">
              <article><span>01</span><div><h3>笔画在压低声音，还是在喊话？</h3><p>顿笔与粗细落差带来书卷与庄重，等粗切口带来速度与中性。</p></div></article>
              <article><span>02</span><div><h3>它要站在十米外，还是贴在指尖读？</h3><p>海报标题靠戏剧轮廓抓眼，长篇正文靠均匀灰度和呼吸感留人。</p></div></article>
              <article><span>03</span><div><h3>字形脾气和内容场合打架吗？</h3><p>一旦字形和台词拧着来，严肃通知立刻滑向荒诞喜剧。</p></div></article>
            </div>
            <a href="#mismatch" onClick={(event) => { event.preventDefault(); scrollToId("mismatch"); }}>回违和实验室验证一下 <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <ActionArchive />

        <SourcePanel chapter="Issue 01 · 字体志" updated="2026-08-20" sources={[
          { label: "Google Fonts Knowledge：字体知识与 CJK 分类", href: "https://fonts.google.com/knowledge" },
          { label: "Adobe：字体类别与典型使用", href: "https://www.adobe.com/uk/creativecloud/design/discover/font-types.html" },
          { label: "Monotype：常见拉丁字形风格", href: "https://www.monotype.com/resources/guide-type-styles" },
        ]} />
      </main>

      <footer className="site-footer">
        <div className="footer-brand"><img src={ASSETS.mark} alt="" /><span>字体志<br /><i>VISUAL ATLAS 01</i></span></div>
        <p>Visual Atlas 开源视觉美学科普系列第 01 刊。代码 MIT 开源，内容 CC BY-SA 4.0 共享。</p>
        <div className="footer-links">
          <a href="https://tom61-bl.github.io/visual-atlas/manifesto/">00 宣言</a>
          <a href="https://tom61-bl.github.io/color-atlas/">02 色</a>
          <a href="https://tom61-bl.github.io/light-shadow/">03 光</a>
          <a href="https://tom61-bl.github.io/brand-aesthetics-deconstruction/">04 品牌</a>
          <a href={sitePath("/glossary")}>术语表</a>
          <a href={sitePath("/contribute")}>参与项目</a>
          <a href="#top" onClick={(event) => { event.preventDefault(); scrollToId("top"); }}>回顶部 <ArrowUpRight size={15} /></a>
        </div>
      </footer>
    </div>
  );
}
