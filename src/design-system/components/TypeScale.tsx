/**
 * Reference sheet of the type scale (see tokens/typography.css).
 * Class names are written out in full: Tailwind cannot detect built strings.
 */
const variants = [
  { name: "h1", cls: "text-h1", use: "Hero 大標（Workspace 內少用）", sample: "Aqua Splash", zh: "水花藍" },
  { name: "h2", cls: "text-h2", use: "大型展示數字", sample: "1,284,300", zh: "1,284,300" },
  { name: "h3", cls: "text-h3", use: "KPI 大數字", sample: "$128,400", zh: "$128,400" },
  { name: "h4", cls: "text-h4", use: "區塊大標", sample: "Revenue overview", zh: "營收總覽" },
  { name: "h5", cls: "text-h5", use: "頁面標題", sample: "Monthly performance", zh: "每月績效表現" },
  { name: "h6", cls: "text-h6", use: "區塊標題、Widget 標題", sample: "Top regions", zh: "熱門地區" },
  { name: "subtitle1", cls: "text-subtitle1", use: "卡片標題", sample: "Weekly report", zh: "每週報告" },
  { name: "subtitle2", cls: "text-subtitle2", use: "Tab 文字、小標題、表單 label", sample: "Email address", zh: "電子郵件地址" },
  { name: "body1", cls: "text-body1", use: "一般內文", sample: "Revenue grew steadily across all regions this quarter.", zh: "本季各地區營收穩定成長，北美市場表現最為突出。" },
  { name: "body2", cls: "text-body2", use: "表格、篩選器、密集資訊（最常用）", sample: "North America · $128,400 · +12.4%", zh: "北美 · $128,400 · +12.4%" },
  { name: "caption", cls: "text-caption", use: "註解、時間戳、Tag 文字", sample: "Updated 2 minutes ago", zh: "2 分鐘前更新" },
  { name: "overline", cls: "text-overline", use: "分類標籤", sample: "Regional breakdown", zh: "地區分析" },
  { name: "note", cls: "text-note", use: "補充說明、資料來源說明", sample: "Source: internal warehouse, refreshed hourly.", zh: "資料來源：內部資料倉儲，每小時更新。" },
] as const;

type TypeScaleProps = {
  /** Sample language. `zh-Hant` shows Chinese samples and sets `lang`, which
   *  turns on the `:lang(zh)` heading metrics in typography.css. */
  lang?: "en" | "zh-Hant";
};

export function TypeScale({ lang = "en" }: TypeScaleProps) {
  return (
    <div lang={lang} className="space-y-1 bg-bg-surface p-6 text-text-primary">
      {variants.map((v) => (
        <div
          key={v.name}
          className="grid grid-cols-[8rem_1fr] items-baseline gap-4 border-b border-border-subtle py-3"
        >
          <div>
            <p className="font-mono text-xs text-text-secondary">{v.cls}</p>
            <p className="text-caption text-text-secondary">{v.use}</p>
          </div>
          <p className={v.cls} data-variant={v.name}>
            {lang === "zh-Hant" ? v.zh : v.sample}
          </p>
        </div>
      ))}
    </div>
  );
}
