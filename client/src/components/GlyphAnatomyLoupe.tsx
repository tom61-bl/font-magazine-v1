/**
 * 字形解剖放大镜：单一深模块，在 SVG 矢量画布上提供 1.9× 光学放大镜、
 * 中宫红框、衬脚切线、视觉/几何重心十字与粗细对比标注。
 */
import { useRef, useState } from "react";
import { Crosshair, Eye, Maximize2, Ruler, Scan } from "lucide-react";

type GlyphId = "yong" | "g" | "a" | "guo";
type LayerKey = "counter" | "tangent" | "center" | "contrast";

type Point = { x: number; y: number };

type SpecimenSpec = {
  id: GlyphId;
  char: string;
  label: string;
  scriptTag: string;
  fontFamily: string;
  fontWeight: number;
  fontSize: number;
  yOffset: number;
  summary: string;
  defaultLens: Point;
  counter: { x: number; y: number; w: number; h: number; tag: string; note: string; focus: Point };
  tangent: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    anchor: Point;
    tag: string;
    note: string;
    focus: Point;
  };
  center: { geo: Point; opt: Point; deltaLabel: string; note: string; focus: Point };
  contrast: {
    thick: { x1: number; y1: number; x2: number; y2: number; label: string };
    thin: { x1: number; y1: number; x2: number; y2: number; label: string };
    ratio: string;
    note: string;
    focus: Point;
  };
};

const SPECIMENS: SpecimenSpec[] = [
  {
    id: "yong",
    char: "永",
    label: "永 · 宋体",
    scriptTag: "SERIF / 木版雕版",
    fontFamily: '"Noto Serif SC", serif',
    fontWeight: 600,
    fontSize: 276,
    yOffset: 294,
    summary: "宋体的三角衬脚源于木版雕版时的收刀刹车印，拉着视线稳稳滑过一整行正文。",
    defaultLens: { x: 256, y: 152 },
    counter: {
      x: 108,
      y: 86,
      w: 184,
      h: 222,
      tag: "中宫 74%",
      note: "红框标出主笔画围合的视觉核，中宫收得略紧，字态显得挺拔克制。",
      focus: { x: 200, y: 196 },
    },
    tangent: {
      x1: 214,
      y1: 118,
      x2: 298,
      y2: 168,
      anchor: { x: 254, y: 142 },
      tag: "顿角切线 31°",
      note: "横画末端隆起的三角顿笔，原本是为防木刻横纹崩断，今天成了读长文的视觉路标。",
      focus: { x: 256, y: 146 },
    },
    center: {
      geo: { x: 200, y: 200 },
      opt: { x: 200, y: 184 },
      deltaLabel: "视觉重心 +4%",
      note: "人眼天然觉得几何中心偏沉，字体设计师把视觉重心抬高 4%，字才立得住。",
      focus: { x: 200, y: 188 },
    },
    contrast: {
      thick: { x1: 185, y1: 212, x2: 216, y2: 212, label: "竖 31u" },
      thin: { x1: 140, y1: 149, x2: 140, y2: 158, label: "横 9u" },
      ratio: "粗细比 3.4 : 1",
      note: "竖画承重、横画轻掠，3.4 倍粗细差赋予宋体清晰的横向阅读节拍。",
      focus: { x: 198, y: 214 },
    },
  },
  {
    id: "g",
    char: "g",
    label: "g · 双层衬线",
    scriptTag: "LIBRE BASKERVILLE",
    fontFamily: '"Libre Baskerville", Georgia, serif',
    fontWeight: 400,
    fontSize: 278,
    yOffset: 248,
    summary: "双层 g 把字耳、上字怀与下伸环锁在基线上下，一眼就能辨出旧式人文衬线的血统。",
    defaultLens: { x: 248, y: 118 },
    counter: {
      x: 136,
      y: 112,
      w: 118,
      h: 102,
      tag: "上字怀 68%",
      note: "封闭字怀决定小字号下的透气度，字怀过窄时印刷油墨会直接糊成黑点。",
      focus: { x: 195, y: 162 },
    },
    tangent: {
      x1: 222,
      y1: 96,
      x2: 292,
      y2: 122,
      anchor: { x: 254, y: 108 },
      tag: "字耳切线 20°",
      note: "右上角伸出的字耳像句末扬起的尾音，是双层 g 最容易被认出的性格锚点。",
      focus: { x: 252, y: 112 },
    },
    center: {
      geo: { x: 200, y: 200 },
      opt: { x: 196, y: 186 },
      deltaLabel: "视觉重心 +3.5%",
      note: "下伸环面积大却线条轻，视觉重心因此稳稳停在基线之上。",
      focus: { x: 198, y: 190 },
    },
    contrast: {
      thick: { x1: 132, y1: 160, x2: 160, y2: 160, label: "弧 28u" },
      thin: { x1: 195, y1: 110, x2: 195, y2: 118, label: "发丝 8u" },
      ratio: "粗细比 3.5 : 1",
      note: "笔轴微微左倾，厚弧与发丝线交替，保留平头鹅毛笔书写的力学轨迹。",
      focus: { x: 148, y: 160 },
    },
  },
  {
    id: "a",
    char: "a",
    label: "a · 泪滴终笔",
    scriptTag: "LIBRE BASKERVILLE",
    fontFamily: '"Libre Baskerville", Georgia, serif',
    fontWeight: 400,
    fontSize: 290,
    yOffset: 280,
    summary: "顶弧收成泪滴终端，下腹留出半开放字怀；缩到 9px 时，清晰度全靠这口呼吸缝。",
    defaultLens: { x: 150, y: 146 },
    counter: {
      x: 124,
      y: 184,
      w: 130,
      h: 98,
      tag: "下字怀 64%",
      note: "下腹字怀微微内收，与顶弧构成双层节奏，让英文单词在高速扫视中不易混淆。",
      focus: { x: 186, y: 232 },
    },
    tangent: {
      x1: 116,
      y1: 120,
      x2: 196,
      y2: 162,
      anchor: { x: 152, y: 142 },
      tag: "泪滴切线 28°",
      note: "顶部球状泪滴终笔平衡了右侧竖干的重量，避免字母向左倾倒。",
      focus: { x: 152, y: 142 },
    },
    center: {
      geo: { x: 200, y: 200 },
      opt: { x: 196, y: 192 },
      deltaLabel: "视觉重心 +2%",
      note: "重心略偏左下方，配合右侧基线衬脚把字母稳稳钉在行线上。",
      focus: { x: 196, y: 194 },
    },
    contrast: {
      thick: { x1: 230, y1: 222, x2: 256, y2: 222, label: "干 26u" },
      thin: { x1: 196, y1: 114, x2: 196, y2: 122, label: "顶弧 8u" },
      ratio: "粗细比 3.2 : 1",
      note: "右干扎实承重，顶弧纤细过渡，在正文排印里形成温润的明暗灰度。",
      focus: { x: 242, y: 222 },
    },
  },
  {
    id: "guo",
    char: "国",
    label: "国 · 中宫松紧",
    scriptTag: "SERIF / 全包围结构",
    fontFamily: '"Noto Serif SC", serif',
    fontWeight: 600,
    fontSize: 272,
    yOffset: 292,
    summary: "外框定字面，玉字定中宫。中宫收紧显冷峻书卷气，放开则显敦厚现代感。",
    defaultLens: { x: 282, y: 108 },
    counter: {
      x: 114,
      y: 94,
      w: 172,
      h: 210,
      tag: "中宫 82%",
      note: "全包围方块最易暴露中宫松紧：内白越匀称，成段排印时的灰色块越安静。",
      focus: { x: 200, y: 198 },
    },
    tangent: {
      x1: 242,
      y1: 86,
      x2: 324,
      y2: 132,
      anchor: { x: 282, y: 108 },
      tag: "折肩切线 30°",
      note: "右上横折处刻意加重的顿肩，让视觉外轮廓挺括，抵消方块字的呆板。",
      focus: { x: 282, y: 108 },
    },
    center: {
      geo: { x: 200, y: 200 },
      opt: { x: 200, y: 188 },
      deltaLabel: "视觉重心 +3%",
      note: "内部玉字的横画略向上聚拢，为底部留出呼吸空间，视觉上才不坠底。",
      focus: { x: 200, y: 192 },
    },
    contrast: {
      thick: { x1: 96, y1: 198, x2: 126, y2: 198, label: "竖 30u" },
      thin: { x1: 200, y1: 102, x2: 200, y2: 111, label: "横 9u" },
      ratio: "粗细比 3.3 : 1",
      note: "外框竖画粗壮如梁柱，内横纤细如窗格，远看有骨，近看有气。",
      focus: { x: 112, y: 198 },
    },
  },
];

const LAYER_META: { key: LayerKey; label: string; icon: typeof Scan }[] = [
  { key: "counter", label: "中宫红框", icon: Maximize2 },
  { key: "tangent", label: "衬脚切线", icon: Ruler },
  { key: "center", label: "重心十字", icon: Crosshair },
  { key: "contrast", label: "粗细对比", icon: Eye },
];

export default function GlyphAnatomyLoupe() {
  const [glyphId, setGlyphId] = useState<GlyphId>("yong");
  const [activeLayers, setActiveLayers] = useState<Record<LayerKey, boolean>>({
    counter: true,
    tangent: true,
    center: true,
    contrast: true,
  });
  const [loupeEnabled, setLoupeEnabled] = useState(true);
  const [activeFocus, setActiveFocus] = useState<LayerKey>("tangent");
  const [lens, setLens] = useState<Point>(SPECIMENS[0].defaultLens);
  const [dragging, setDragging] = useState(false);
  const [weight, setWeight] = useState(400);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const specimen = SPECIMENS.find((item) => item.id === glyphId) ?? SPECIMENS[0];

  const selectSpecimen = (next: SpecimenSpec) => {
    setGlyphId(next.id);
    setLens(next.defaultLens);
    setActiveFocus("tangent");
  };

  const toggleLayer = (key: LayerKey) => {
    setActiveLayers((prev) => ({ ...prev, [key]: !prev[key] }));
    setActiveFocus(key);
    setLens(specimen[key].focus);
  };

  const focusFeature = (key: LayerKey) => {
    setActiveLayers((prev) => ({ ...prev, [key]: true }));
    setActiveFocus(key);
    setLens(specimen[key].focus);
    setLoupeEnabled(true);
  };

  const updateLensFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(46, Math.min(354, ((clientX - rect.left) / rect.width) * 400));
    const y = Math.max(46, Math.min(354, ((clientY - rect.top) / rect.height) * 400));
    setLens({ x: Math.round(x), y: Math.round(y) });
  };

  const renderSpecimenLayer = (isMagnified: boolean) => (
    <>
      <g opacity={isMagnified ? 0.35 : 0.22} stroke="#171816" strokeWidth={isMagnified ? 0.5 : 0.8}>
        <line x1="100" y1="0" x2="100" y2="400" strokeDasharray="3 4" />
        <line x1="200" y1="0" x2="200" y2="400" strokeDasharray="3 4" />
        <line x1="300" y1="0" x2="300" y2="400" strokeDasharray="3 4" />
        <line x1="0" y1="100" x2="400" y2="100" strokeDasharray="3 4" />
        <line x1="0" y1="200" x2="400" y2="200" strokeDasharray="3 4" />
        <line x1="0" y1="300" x2="400" y2="300" strokeDasharray="3 4" />
      </g>

      <text
        x="200"
        y={specimen.yOffset}
        textAnchor="middle"
        fill="#171816"
        style={{
          fontFamily: specimen.fontFamily,
          fontWeight: specimen.fontWeight,
          fontSize: `${specimen.fontSize}px`,
          userSelect: "none",
        }}
      >
        {specimen.char}
      </text>

      {activeLayers.counter && (
        <g>
          <rect
            x={specimen.counter.x}
            y={specimen.counter.y}
            width={specimen.counter.w}
            height={specimen.counter.h}
            fill="rgba(201,69,61,0.06)"
            stroke="#c9453d"
            strokeWidth={isMagnified ? 1.2 : 1.6}
            strokeDasharray="6 4"
          />
          <text
            x={specimen.counter.x + 6}
            y={specimen.counter.y - 7}
            fill="#c9453d"
            fontSize="11"
            fontWeight="700"
            fontFamily='"Space Grotesk", "Noto Sans SC", sans-serif'
          >
            {specimen.counter.tag}
          </text>
        </g>
      )}

      {activeLayers.tangent && (
        <g>
          <line
            x1={specimen.tangent.x1}
            y1={specimen.tangent.y1}
            x2={specimen.tangent.x2}
            y2={specimen.tangent.y2}
            stroke="#b1975b"
            strokeWidth={isMagnified ? 1.4 : 2}
          />
          <circle
            cx={specimen.tangent.anchor.x}
            cy={specimen.tangent.anchor.y}
            r={isMagnified ? 4 : 5}
            fill="#c9453d"
            stroke="#f2f0e9"
            strokeWidth="1.5"
          />
          <text
            x={Math.min(286, specimen.tangent.anchor.x + 10)}
            y={specimen.tangent.anchor.y - 10}
            fill="#8f7337"
            fontSize="11"
            fontWeight="700"
            fontFamily='"Space Grotesk", "Noto Sans SC", sans-serif'
          >
            {specimen.tangent.tag}
          </text>
        </g>
      )}

      {activeLayers.center && (
        <g>
          <line
            x1={specimen.center.geo.x - 14}
            y1={specimen.center.geo.y}
            x2={specimen.center.geo.x + 14}
            y2={specimen.center.geo.y}
            stroke="#545550"
            strokeWidth="1.2"
          />
          <line
            x1={specimen.center.geo.x}
            y1={specimen.center.geo.y - 14}
            x2={specimen.center.geo.x}
            y2={specimen.center.geo.y + 14}
            stroke="#545550"
            strokeWidth="1.2"
          />
          <circle cx={specimen.center.geo.x} cy={specimen.center.geo.y} r="3" fill="none" stroke="#545550" strokeWidth="1.2" />

          <line
            x1={specimen.center.opt.x - 16}
            y1={specimen.center.opt.y}
            x2={specimen.center.opt.x + 16}
            y2={specimen.center.opt.y}
            stroke="#c9453d"
            strokeWidth="1.8"
          />
          <line
            x1={specimen.center.opt.x}
            y1={specimen.center.opt.y - 16}
            x2={specimen.center.opt.x}
            y2={specimen.center.opt.y + 16}
            stroke="#c9453d"
            strokeWidth="1.8"
          />
          <circle cx={specimen.center.opt.x} cy={specimen.center.opt.y} r="3.5" fill="#c9453d" />
          <text
            x={specimen.center.opt.x + 20}
            y={specimen.center.opt.y + 4}
            fill="#c9453d"
            fontSize="10"
            fontWeight="700"
            fontFamily='"Space Grotesk", "Noto Sans SC", sans-serif'
          >
            {specimen.center.deltaLabel}
          </text>
        </g>
      )}

      {activeLayers.contrast && (
        <g>
          <line
            x1={specimen.contrast.thick.x1}
            y1={specimen.contrast.thick.y1}
            x2={specimen.contrast.thick.x2}
            y2={specimen.contrast.thick.y2}
            stroke="#171816"
            strokeWidth="2.4"
          />
          <line
            x1={specimen.contrast.thick.x1}
            y1={specimen.contrast.thick.y1 - 6}
            x2={specimen.contrast.thick.x1}
            y2={specimen.contrast.thick.y1 + 6}
            stroke="#171816"
            strokeWidth="1.4"
          />
          <line
            x1={specimen.contrast.thick.x2}
            y1={specimen.contrast.thick.y2 - 6}
            x2={specimen.contrast.thick.x2}
            y2={specimen.contrast.thick.y2 + 6}
            stroke="#171816"
            strokeWidth="1.4"
          />
          <text
            x={specimen.contrast.thick.x2 + 6}
            y={specimen.contrast.thick.y2 + 4}
            fill="#171816"
            fontSize="10"
            fontWeight="700"
            fontFamily='"Space Grotesk", "Noto Sans SC", sans-serif'
          >
            {specimen.contrast.thick.label}
          </text>

          <line
            x1={specimen.contrast.thin.x1}
            y1={specimen.contrast.thin.y1}
            x2={specimen.contrast.thin.x2}
            y2={specimen.contrast.thin.y2}
            stroke="#c9453d"
            strokeWidth="2"
          />
          <text
            x={specimen.contrast.thin.x1 - 38}
            y={specimen.contrast.thin.y1 + 4}
            fill="#c9453d"
            fontSize="10"
            fontWeight="700"
            fontFamily='"Space Grotesk", "Noto Sans SC", sans-serif'
          >
            {specimen.contrast.thin.label}
          </text>
        </g>
      )}
    </>
  );

  const activeNote = specimen[activeFocus].note;

  return (
    <div className="loupe-shell">
      <div className="loupe-toolbar" role="tablist" aria-label="选择解剖字形标本">
        {SPECIMENS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={specimen.id === item.id}
            className={specimen.id === item.id ? "loupe-glyph-tab active" : "loupe-glyph-tab"}
            onClick={() => selectSpecimen(item)}
          >
            <strong style={{ fontFamily: item.fontFamily }}>{item.char}</strong>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="loupe-workspace">
        <div className="loupe-stage-wrap">
          <div className="loupe-stage-meta">
            <span>{specimen.scriptTag}</span>
            <span>{specimen.contrast.ratio}</span>
            <button
              type="button"
              className={loupeEnabled ? "loupe-toggle active" : "loupe-toggle"}
              onClick={() => setLoupeEnabled((v) => !v)}
              aria-pressed={loupeEnabled}
            >
              <Scan size={13} /> 放大镜 1.9×
            </button>
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 400 400"
            className="loupe-svg"
            role="img"
            aria-label={`${specimen.label} 字形解剖放大镜画布，悬停、拖动或点击可移动光学镜头`}
            onPointerDown={(event) => {
              setDragging(true);
              setLoupeEnabled(true);
              updateLensFromPointer(event.clientX, event.clientY);
            }}
            onPointerMove={(event) => {
              if (event.pointerType === "mouse" || dragging) {
                updateLensFromPointer(event.clientX, event.clientY);
              }
            }}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
          >
            <defs>
              <clipPath id={`loupe-clip-${specimen.id}`}>
                <circle cx={lens.x} cy={lens.y} r="74" />
              </clipPath>
            </defs>

            <rect x="0" y="0" width="400" height="400" fill="#f5f2ea" />
            {renderSpecimenLayer(false)}

            {loupeEnabled && (
              <g pointerEvents="none">
                <circle cx={lens.x} cy={lens.y} r="74" fill="#faf7f0" />
                <g clipPath={`url(#loupe-clip-${specimen.id})`}>
                  <g transform={`translate(${lens.x} ${lens.y}) scale(1.9) translate(${-lens.x} ${-lens.y})`}>
                    {renderSpecimenLayer(true)}
                  </g>
                </g>
                <circle cx={lens.x} cy={lens.y} r="74" fill="none" stroke="#171816" strokeWidth="2.2" />
                <circle cx={lens.x} cy={lens.y} r="69" fill="none" stroke="#c9453d" strokeWidth="1" strokeDasharray="3 4" />
                <line x1={lens.x - 10} y1={lens.y} x2={lens.x + 10} y2={lens.y} stroke="#c9453d" strokeWidth="1" />
                <line x1={lens.x} y1={lens.y - 10} x2={lens.x} y2={lens.y + 10} stroke="#c9453d" strokeWidth="1" />
                <rect
                  x={Math.min(286, Math.max(8, lens.x - 52))}
                  y={lens.y > 312 ? lens.y - 98 : lens.y + 80}
                  width="104"
                  height="20"
                  fill="#171816"
                />
                <text
                  x={Math.min(338, Math.max(60, lens.x))}
                  y={lens.y > 312 ? lens.y - 84 : lens.y + 94}
                  textAnchor="middle"
                  fill="#f2f0e9"
                  fontSize="9.5"
                  fontFamily='"Space Grotesk", sans-serif'
                >
                  {`X:${lens.x} Y:${lens.y} · 1.9×`}
                </text>
              </g>
            )}
          </svg>

          <p className="loupe-hint">悬停、拖动或点击画布任意位置移动光学镜头；也可点右侧条目直达解剖位点。</p>
        </div>

        <div className="loupe-inspector">
          <p className="loupe-summary">{specimen.summary}</p>

          <div className="loupe-layer-toggles" aria-label="切换解剖标注图层">
            {LAYER_META.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                className={activeLayers[key] ? "loupe-chip active" : "loupe-chip"}
                onClick={() => toggleLayer(key)}
                aria-pressed={activeLayers[key]}
              >
                <Icon size={13} /> {label}
              </button>
            ))}
          </div>

          <div className="loupe-readout" aria-live="polite">
            <span className="loupe-readout-tag">当前聚焦 · {LAYER_META.find((m) => m.key === activeFocus)?.label}</span>
            <p>{activeNote}</p>
          </div>

          <div className="loupe-jump-list">
            {LAYER_META.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                className={activeFocus === key ? "loupe-jump active" : "loupe-jump"}
                onClick={() => focusFeature(key)}
              >
                <b>{label}</b>
                <span>
                  {key === "counter" && specimen.counter.tag}
                  {key === "tangent" && specimen.tangent.tag}
                  {key === "center" && specimen.center.deltaLabel}
                  {key === "contrast" && specimen.contrast.ratio}
                </span>
              </button>
            ))}
          </div>

          <div className="weight-sample loupe-weight">
            <div className="loupe-weight-head">
              <span>字重实验</span>
              <b>{weight}</b>
            </div>
            <strong style={{ fontWeight: weight }}>字有重量</strong>
            <input
              type="range"
              min="400"
              max="900"
              step="100"
              value={weight}
              aria-label="调整样张字重"
              onChange={(event) => setWeight(Number(event.target.value))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
