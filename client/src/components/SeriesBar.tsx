/**
 * Visual Atlas 统一五刊系列切换条：置顶展示 00 宣言至 04 品牌，Issue 01 字为当前激活刊。
 */
type SeriesItem = {
  code: string;
  label: string;
  href: string;
  active?: boolean;
};

const SERIES_ITEMS: SeriesItem[] = [
  { code: "00", label: "宣言", href: "https://tom61-bl.github.io/visual-atlas/manifesto/" },
  { code: "01", label: "字", href: "https://tom61-bl.github.io/font-magazine-v1/", active: true },
  { code: "02", label: "色", href: "https://tom61-bl.github.io/color-atlas/" },
  { code: "03", label: "光", href: "https://tom61-bl.github.io/light-shadow/" },
  { code: "04", label: "品牌", href: "https://tom61-bl.github.io/brand-aesthetics-deconstruction/" },
];

export default function SeriesBar() {
  return (
    <nav className="series-bar" aria-label="Visual Atlas 系列刊物导航">
      <a className="series-brand" href="https://github.com/tom61-bl/visual-atlas" target="_blank" rel="noreferrer">
        Visual Atlas
      </a>
      <span className="series-sep" aria-hidden="true">·</span>
      <div className="series-links">
        {SERIES_ITEMS.map((item) => (
          <a
            key={item.code}
            href={item.href}
            className={item.active ? "series-link is-active" : "series-link"}
            aria-current={item.active ? "page" : undefined}
          >
            <i>{item.code}</i>
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
