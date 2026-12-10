/** Reference sheet of the semantic colour tokens, resolved for the active theme. */
const groups: { title: string; tokens: string[] }[] = [
  {
    title: "Base & surface",
    tokens: [
      "bg-canvas",
      "bg-surface",
      "bg-subtle",
      "bg-glass",
      "border-subtle",
      "text-primary",
      "text-secondary",
      "text-disabled",
    ],
  },
  {
    title: "Actions",
    tokens: [
      "action-primary-bg",
      "action-primary-text",
      "action-secondary-bg",
      "focus-ring",
    ],
  },
  {
    title: "Status",
    tokens: [
      "status-info-bg",
      "status-info-text",
      "status-success-bg",
      "status-success-text",
      "status-warning-bg",
      "status-warning-text",
      "status-error-bg",
      "status-error-text",
    ],
  },
  {
    title: "AI identity",
    tokens: ["ai-accent-primary", "ai-accent-text", "ai-accent-tint"],
  },
  {
    title: "Data visualisation",
    tokens: [
      "chart-series-1",
      "chart-series-2",
      "chart-series-3",
      "chart-series-4",
      "chart-series-5",
    ],
  },
  { title: "Brand", tokens: ["brand-accent"] },
];

const statuses = ["info", "success", "warning", "error"] as const;

export function ColorTokens() {
  return (
    <div className="space-y-8 bg-bg-canvas p-6 text-text-primary">
      {groups.map((group) => (
        <section key={group.title} className="space-y-3">
          <h2 className="text-sm font-semibold text-text-secondary">
            {group.title}
          </h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {group.tokens.map((token) => (
              <li
                key={token}
                className="overflow-hidden rounded-xl border border-border-subtle bg-bg-surface"
              >
                <div
                  className="h-14 border-b border-border-subtle"
                  style={{ background: `var(--${token})` }}
                />
                <p className="p-2 font-mono text-xs">{token}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-text-secondary">
          Status pills
        </h2>
        <div className="flex flex-wrap gap-2 rounded-xl bg-bg-surface p-4">
          {statuses.map((status) => (
            <span
              key={status}
              className="rounded-full px-3 py-1 text-xs font-medium capitalize ring-1 ring-status-ring"
              style={{
                background: `var(--status-${status}-bg)`,
                color: `var(--status-${status}-text)`,
              }}
            >
              {status}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
