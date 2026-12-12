/**
 * 行动档案馆 / Zine Action Checklist：单一深模块，以 localStorage 持久化读者的字形田野观察任务。
 */
import { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";

type ActionItem = {
  id: string;
  code: string;
  title: string;
  detail: string;
};

const STORAGE_KEY = "visual-atlas:issue-01:action-archive:v1";

const ACTIONS: ActionItem[] = [
  {
    id: "loupe-yong-g",
    code: "01",
    title: "用放大镜核对 永 与 g 的视觉重心",
    detail: "打开重心十字与衬脚切线，看清木版顿笔与拉丁字耳为何都要比几何中心略抬一点。",
  },
  {
    id: "mismatch-card",
    code: "02",
    title: "制造一张违和感翻车分享卡",
    detail: "把离婚协议或 ICU 须知换上站酷快乐体，切入截图分享卡模式发给朋友看反应。",
  },
  {
    id: "street-sign",
    code: "03",
    title: "街头抓拍一块「选错字体」的招牌",
    detail: "用今天记住的三问（笔画、视距、场合）写一句不超过 20 字的编辑诊断。",
  },
  {
    id: "book-margin",
    code: "04",
    title: "翻开一本纸质书，观察宋体行气",
    detail: "退后一臂距离眯眼看整页灰度：好正文靠整页均匀呼吸留住眼睛。",
  },
  {
    id: "brand-compare",
    code: "05",
    title: "对比两个同品类品牌的 Logo 字形",
    detail: "分别挑出它们是衬线还是无衬线、中宫紧还是松，判断各自想对谁说话。",
  },
];

function readSaved(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export default function ActionArchive() {
  const [checked, setChecked] = useState<string[]>(() => (typeof window === "undefined" ? [] : readSaved()));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Ignore storage quota or private-mode errors gracefully.
    }
  }, [checked]);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const reset = () => setChecked([]);
  const completedCount = checked.length;
  const pct = Math.round((completedCount / ACTIONS.length) * 100);

  return (
    <section className="archive-section" id="archive" aria-labelledby="archive-title">
      <span className="bleed-backdrop archive-bleed" aria-hidden="true">01</span>
      <div className="archive-inner">
        <div className="section-topline">
          <span className="section-code">06 / ZINE ACTION ARCHIVE</span>
          <span className="topline-rule" />
          <span className="section-state">行动档案馆 · 本地保存</span>
        </div>

        <div className="archive-head">
          <div>
            <p className="eyebrow">带出屏幕的田野清单</p>
            <h2 id="archive-title">合上这期杂志前，<br /><i>先带走五个动作。</i></h2>
            <p className="zine-marginalia">勾选进度自动写入浏览器 localStorage，随时回来接着打勾 ✎</p>
          </div>

          <div className="archive-status">
            <div className="archive-score">
              <strong>{completedCount}</strong>
              <span>/ {ACTIONS.length} 已归档</span>
            </div>
            <div className="archive-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <div className="archive-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="archive-status-foot">
              <span className={completedCount === ACTIONS.length ? "archive-stamp is-complete" : "archive-stamp"}>
                {completedCount === ACTIONS.length ? "ISSUE 01 · ARCHIVED" : `${pct}% IN PROGRESS`}
              </span>
              {completedCount > 0 && (
                <button type="button" className="archive-reset" onClick={reset}>
                  <RotateCcw size={12} /> 清空重来
                </button>
              )}
            </div>
          </div>
        </div>

        <ul className="archive-list">
          {ACTIONS.map((item) => {
            const isDone = checked.includes(item.id);
            return (
              <li key={item.id} className={isDone ? "archive-item is-done" : "archive-item"}>
                <button type="button" onClick={() => toggle(item.id)} aria-pressed={isDone}>
                  <span className="archive-check" aria-hidden="true">
                    {isDone && <Check size={14} />}
                  </span>
                  <span className="archive-code">{item.code}</span>
                  <span className="archive-copy">
                    <b>{item.title}</b>
                    <small>{item.detail}</small>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
