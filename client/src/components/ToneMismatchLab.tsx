/**
 * 违和感喜剧实验室：单一深模块，通过严肃文本 × 错位字体的碰撞直观证明「字形即语气」，
 * 内置荒诞指数仪、编辑毒舌点评与一键截图分享卡模式。
 */
import { useMemo, useState } from "react";
import { Camera, Check, Copy, Shuffle, Sparkles } from "lucide-react";

type PresetId = "divorce" | "michelin" | "breakup" | "icu" | "custom";
type MismatchFontId = "display" | "hand" | "sans" | "serif";

type Preset = {
  id: Exclude<PresetId, "custom">;
  title: string;
  tag: string;
  text: string;
  defaultFont: MismatchFontId;
  roasts: Record<MismatchFontId, { score: number; verdict: string; line: string }>;
};

const PRESETS: Preset[] = [
  {
    id: "divorce",
    title: "离婚协议书",
    tag: "法律公文",
    text: "兹经双方友好协商，房产归你，猫归我，明天上午九点民政局门口见。",
    defaultFont: "display",
    roasts: {
      display: {
        score: 98,
        verdict: "荒诞爆表",
        line: "胖嘟嘟的气泡体把财产分割念出了幼儿园春游通知的欢快，仿佛签完字要去吃冰淇淋。",
      },
      hand: {
        score: 84,
        verdict: "画风错乱",
        line: "毛笔飞白一甩，民政局瞬间变华山论剑，像极了两位掌门人当场断袍绝义。",
      },
      sans: {
        score: 46,
        verdict: "略显冷硬",
        line: "极粗黑体像地铁故障广播，效率极高，但冷得像在走公司离职审批流。",
      },
      serif: {
        score: 14,
        verdict: "严丝合缝",
        line: "宋体端庄克制，终于回到正经契约的频道，连分猫都显得庄严肃穆。",
      },
    },
  },
  {
    id: "michelin",
    title: "米其林三星主厨菜单",
    tag: "精致餐饮",
    text: "低温慢煮北海道海胆配松露泡沫，佐以十年陈酿黑醋汁。",
    defaultFont: "display",
    roasts: {
      display: {
        score: 96,
        verdict: "荒诞爆表",
        line: "人均三千八的料理瞬间跌成游乐园门口 15 元一份的章鱼小丸子，主厨看完连夜摘星。",
      },
      hand: {
        score: 79,
        verdict: "画风错乱",
        line: "粗犷墨迹把法式分子料理写成了县城老字号驴肉火烧招牌，松露泡沫都带上了蒜香。",
      },
      sans: {
        score: 52,
        verdict: "微妙出戏",
        line: "极粗黑体过于工业直白，读起来像食品配料表和过敏原警示，浪漫感清零。",
      },
      serif: {
        score: 12,
        verdict: "严丝合缝",
        line: "横细竖粗的宋体稳稳托住松露与陈酿的贵气，账单多加两位零你也心甘情愿。",
      },
    },
  },
  {
    id: "breakup",
    title: "凌晨三点分手短信",
    tag: "情感暴击",
    text: "睡了吗？我觉得我们还是更适合做朋友，东西我放物业了。",
    defaultFont: "display",
    roasts: {
      display: {
        score: 95,
        verdict: "荒诞爆表",
        line: "用蠢萌气泡体提分手，侮辱性直接翻倍，对方一时分不清该哭还是该拉黑。",
      },
      hand: {
        score: 88,
        verdict: "画风错乱",
        line: "豪迈毛笔字写凌晨三点的退场白，悲情全无，只剩大侠江湖再见的爽利。",
      },
      sans: {
        score: 64,
        verdict: "微妙出戏",
        line: "极粗黑体像物业停水通知单，冷酷无情，连标点符号都写着别回复。",
      },
      serif: {
        score: 28,
        verdict: "文艺余韵",
        line: "宋体自带书信体滤镜，把敷衍的分手短信衬出了民国散文般的克制与体面。",
      },
    },
  },
  {
    id: "icu",
    title: "ICU 探视须知",
    tag: "医疗警示",
    text: "重症监护室每日探视限时十五分钟，请穿戴隔离衣并关闭手机。",
    defaultFont: "display",
    roasts: {
      display: {
        score: 99,
        verdict: "荒诞爆表",
        line: "最高危的病房规则换上卡通蹦迪字，连家属都要怀疑自己走错了亲子乐园入口。",
      },
      hand: {
        score: 91,
        verdict: "画风错乱",
        line: "狂草笔势贴在重症室门上，严肃医嘱瞬间变茶馆挂联，紧迫感荡然无存。",
      },
      sans: {
        score: 11,
        verdict: "严丝合缝",
        line: "无衬线黑体轮廓干净利落，三米外一秒扫清规则，这才是公共导视的正解。",
      },
      serif: {
        score: 48,
        verdict: "略显冗慢",
        line: "宋体适合坐下来细读，但贴在医院走廊里显得太斯文，紧急时刻不够抓眼。",
      },
    },
  },
];

const FONTS: { id: MismatchFontId; name: string; vibe: string; className: string }[] = [
  { id: "display", name: "站酷快乐体", vibe: "气泡童趣", className: "font-display" },
  { id: "hand", name: "马善政毛笔", vibe: "江湖题字", className: "font-hand" },
  { id: "sans", name: "极粗黑体", vibe: "工业警示", className: "font-sans" },
  { id: "serif", name: "雕版宋体", vibe: "公文书局", className: "font-serif" },
];

const CUSTOM_ROASTS: Record<MismatchFontId, { score: number; verdict: string; line: string }> = {
  display: {
    score: 92,
    verdict: "强行卖萌",
    line: "任何正经句子塞进气泡展示体，都会瞬间染上六一儿童节汇演的喜剧滤镜。",
  },
  hand: {
    score: 82,
    verdict: "戏份过满",
    line: "毛笔笔势自带情绪放大器，日常台词一秒变古装剧牌匾。",
  },
  sans: {
    score: 38,
    verdict: "理性冷静",
    line: "粗黑体剃掉所有情绪装饰，把你的句子念成机场登机口提示。",
  },
  serif: {
    score: 24,
    verdict: "书卷克制",
    line: "宋体放慢了语速，让一句随口的话听起来像印在扉页上的题词。",
  },
};

export default function ToneMismatchLab() {
  const [presetId, setPresetId] = useState<PresetId>("divorce");
  const [fontId, setFontId] = useState<MismatchFontId>("display");
  const [customText, setCustomText] = useState("本季度预算削减百分之四十，明天早会全员复盘。");
  const [shareMode, setShareMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const activePreset = useMemo(
    () => (presetId === "custom" ? null : PRESETS.find((p) => p.id === presetId) ?? PRESETS[0]),
    [presetId],
  );
  const activeFont = FONTS.find((f) => f.id === fontId) ?? FONTS[0];

  const displayText = activePreset ? activePreset.text : customText.trim() || "写一句正经话，看错位字体如何毁掉它。";
  const displayTitle = activePreset ? activePreset.title : "自定义台词";
  const roast = activePreset ? activePreset.roasts[fontId] : CUSTOM_ROASTS[fontId];

  const selectPreset = (preset: Preset) => {
    setPresetId(preset.id);
    setFontId(preset.defaultFont);
  };

  const randomMismatch = () => {
    const nextPreset = PRESETS[Math.floor(Math.random() * PRESETS.length)];
    const wrongFonts: MismatchFontId[] = ["display", "hand"];
    const nextFont = wrongFonts[Math.floor(Math.random() * wrongFonts.length)];
    setPresetId(nextPreset.id);
    setFontId(nextFont);
  };

  const copyRoast = async () => {
    const payload = `【${displayTitle} × ${activeFont.name}｜违和度 ${roast.score}%】\n「${displayText}」\n编辑毒舌：${roast.line}\n· Visual Atlas Issue 01 《字体志》`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={shareMode ? "mismatch-lab is-share-mode" : "mismatch-lab"}>
      <div className="mismatch-controls">
        <div className="mismatch-row">
          <span className="mismatch-label">01 选一段严肃台词</span>
          <div className="mismatch-presets" role="tablist" aria-label="违和实验预设台词">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={presetId === preset.id}
                className={presetId === preset.id ? "mismatch-pill active" : "mismatch-pill"}
                onClick={() => selectPreset(preset)}
              >
                {preset.title}
              </button>
            ))}
            <button
              type="button"
              role="tab"
              aria-selected={presetId === "custom"}
              className={presetId === "custom" ? "mismatch-pill active" : "mismatch-pill"}
              onClick={() => setPresetId("custom")}
            >
              自定义台词
            </button>
          </div>
        </div>

        {presetId === "custom" && (
          <label className="mismatch-custom-input">
            <span>输入任何严肃、悲伤或正式的话</span>
            <input
              type="text"
              value={customText}
              maxLength={64}
              onChange={(event) => setCustomText(event.target.value)}
              placeholder="例如：本季度预算削减百分之四十..."
            />
          </label>
        )}

        <div className="mismatch-row">
          <span className="mismatch-label">02 一键换上错位字体</span>
          <div className="mismatch-fonts" role="radiogroup" aria-label="选择错位字体">
            {FONTS.map((font) => (
              <button
                key={font.id}
                type="button"
                role="radio"
                aria-checked={fontId === font.id}
                className={fontId === font.id ? "mismatch-font-btn active" : "mismatch-font-btn"}
                onClick={() => setFontId(font.id)}
              >
                <b className={font.className}>{font.name}</b>
                <span>{font.vibe}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mismatch-stage-actions">
        <button type="button" className="mismatch-action-btn" onClick={randomMismatch}>
          <Shuffle size={14} /> 随机来一刀
        </button>
        <button type="button" className="mismatch-action-btn" onClick={copyRoast}>
          {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "已复制金句" : "复制吐槽金句"}
        </button>
        <button
          type="button"
          className={shareMode ? "mismatch-action-btn is-primary" : "mismatch-action-btn"}
          onClick={() => setShareMode((v) => !v)}
          aria-pressed={shareMode}
        >
          <Camera size={14} /> {shareMode ? "退出截图分享卡" : "截图分享卡模式"}
        </button>
      </div>

      <article className={shareMode ? "mismatch-card is-poster" : "mismatch-card"} aria-live="polite">
        <div className="mismatch-card-head">
          <span className="mismatch-doc-tag">SPECIMEN / {displayTitle}</span>
          <span className="mismatch-font-tag">
            {activeFont.name} · {activeFont.vibe}
          </span>
        </div>

        <div className="mismatch-specimen-body">
          <h3 className={activeFont.className}>{displayTitle}</h3>
          <p className={activeFont.className}>{displayText}</p>
        </div>

        <div className="mismatch-meter">
          <div className="mismatch-meter-head">
            <span>
              <Sparkles size={13} /> 违和指数
            </span>
            <strong>
              {roast.score}% · {roast.verdict}
            </strong>
          </div>
          <div className="mismatch-meter-track" role="progressbar" aria-valuenow={roast.score} aria-valuemin={0} aria-valuemax={100}>
            <div className="mismatch-meter-fill" style={{ width: `${roast.score}%` }} />
          </div>
        </div>

        <blockquote className="mismatch-roast">
          <span>编辑毒舌</span>
          <p>{roast.line}</p>
        </blockquote>

        <div className="mismatch-colophon">
          <span>Visual Atlas · Issue 01 《字体志》</span>
          <span>换副字形，就换副腔调</span>
        </div>
      </article>
    </div>
  );
}
