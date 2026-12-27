import type { ComponentType } from "react";
import type { TokenRefItem } from "@/design-system/components/TokenRef";
import { ButtonPanel, TextLinkPanel, PageContainerPanel, ScrollAreaPanel, SeparatorPanel } from "./panels/ButtonLayoutPanels";
import { ChartsEnterprisePanel, GridCommunityPanel, GridGroupingPanel, GridIntegratedChartsPanel, GridMasterDetailPanel, GridPivotPanel, GridRangeExportPanel } from "./panels/AgGridPanels";
import { DataChartPanel, DataGridPanel } from "./panels/DataPanels";
import {
  AccordionPanel,
  AvatarPanel,
  BadgePanel,
  CardPanel,
  KbdPanel,
  TablePanel,
} from "./panels/DataDisplayPanels";
import { AlertPanel, EmptyStatePanel, NotificationPanel, ProgressPanel, SkeletonPanel } from "./panels/FeedbackPanels";
import { ColorsPanel, GlassPanel, RadiusPanel, SpacingPanel, SurfacePanel, TypographyPanel } from "./panels/FoundationPanels";
import {
  CheckboxPanel,
  ComboboxPanel,
  InputGroupPanel,
  InputOtpPanel,
  InputPanel,
  RadioPanel,
  SelectPanel,
  SliderPanel,
  SwitchPanel,
  TextareaPanel,
  ToggleGroupPanel, LabelPanel } from "./panels/InputPanels";
import { CalendarPanel, ChipPanel, DateInputPanel, DateRangeInputPanel, FeedbackModalPanel, NumberInputPanel, WeekInputPanel } from "./panels/FieldPanels";
import { AutocompletePanel, MultiSelectPanel, SelectWithSearchHistoryPanel, TreeSelectPanel } from "./panels/SearchSelectPanels";
import { BreadcrumbPanel, PaginationPanel, TabsPanel } from "./panels/NavigationPanels";
import {
  AlertDialogPanel,
  DialogPanel,
  DrawerPanel,
  DropdownMenuPanel,
  HoverCardPanel,
  InfoTooltipPanel,
  PopoverPanel,
  TooltipPanel,
} from "./panels/OverlayPanels";

export type PanelEntry = { key: string; label: string; category: string; component: ComponentType };

export const CATEGORIES: { key: string; label: string }[] = [
  { key: "foundations", label: "Foundations" },
  { key: "buttons", label: "Buttons" },
  { key: "inputs", label: "Inputs" },
  { key: "data-display", label: "Data display" },
  { key: "feedback", label: "Feedback" },
  { key: "navigation", label: "Navigation" },
  { key: "overlays", label: "Overlays" },
  { key: "layout", label: "Layout" },
  { key: "data", label: "Data" },
];

export const PANELS: PanelEntry[] = [
  { key: "colors", label: "Colors", category: "foundations", component: ColorsPanel },
  { key: "typography", label: "Typography", category: "foundations", component: TypographyPanel },
  { key: "spacing", label: "Spacing", category: "foundations", component: SpacingPanel },
  { key: "radius", label: "Radius", category: "foundations", component: RadiusPanel },
  { key: "surface", label: "Surface", category: "foundations", component: SurfacePanel },
  { key: "glass", label: "Glass", category: "foundations", component: GlassPanel },
  { key: "button", label: "Button", category: "buttons", component: ButtonPanel },
  { key: "text-link", label: "TextLink", category: "buttons", component: TextLinkPanel },
  { key: "input", label: "Input", category: "inputs", component: InputPanel },
  { key: "label", label: "Label", category: "inputs", component: LabelPanel },
  { key: "textarea", label: "Textarea", category: "inputs", component: TextareaPanel },
  { key: "input-group", label: "InputGroup", category: "inputs", component: InputGroupPanel },
  { key: "input-otp", label: "InputOTP", category: "inputs", component: InputOtpPanel },
  { key: "select", label: "Select", category: "inputs", component: SelectPanel },
  { key: "combobox", label: "Combobox", category: "inputs", component: ComboboxPanel },
  { key: "multi-select", label: "MultiSelect", category: "inputs", component: MultiSelectPanel },
  { key: "date-input", label: "DateInput", category: "inputs", component: DateInputPanel },
  { key: "date-range-input", label: "DateRangeInput", category: "inputs", component: DateRangeInputPanel },
  { key: "week-input", label: "WeekInput", category: "inputs", component: WeekInputPanel },
  { key: "number-input", label: "NumberInput", category: "inputs", component: NumberInputPanel },
  { key: "autocomplete", label: "Autocomplete", category: "inputs", component: AutocompletePanel },
  { key: "select-with-search-history", label: "SelectWithSearchHistory", category: "inputs", component: SelectWithSearchHistoryPanel },
  { key: "tree-select", label: "TreeSelect", category: "inputs", component: TreeSelectPanel },
  { key: "checkbox", label: "Checkbox", category: "inputs", component: CheckboxPanel },
  { key: "radio", label: "Radio", category: "inputs", component: RadioPanel },
  { key: "switch", label: "Switch", category: "inputs", component: SwitchPanel },
  { key: "slider", label: "Slider", category: "inputs", component: SliderPanel },
  { key: "toggle-group", label: "ToggleGroup", category: "inputs", component: ToggleGroupPanel },
  { key: "accordion", label: "Accordion", category: "data-display", component: AccordionPanel },
  { key: "avatar", label: "Avatar", category: "data-display", component: AvatarPanel },
  { key: "badge", label: "Badge", category: "data-display", component: BadgePanel },
  { key: "chip", label: "Chip", category: "data-display", component: ChipPanel },
  { key: "calendar", label: "Calendar", category: "data-display", component: CalendarPanel },
  { key: "card", label: "Card", category: "data-display", component: CardPanel },
  { key: "kbd", label: "Kbd", category: "data-display", component: KbdPanel },
  { key: "table", label: "Table", category: "data-display", component: TablePanel },
  { key: "alert", label: "Alert", category: "feedback", component: AlertPanel },
  { key: "progress", label: "Progress", category: "feedback", component: ProgressPanel },
  { key: "skeleton", label: "Skeleton", category: "feedback", component: SkeletonPanel },
  { key: "notification", label: "Notification", category: "feedback", component: NotificationPanel },
  { key: "empty-state", label: "EmptyState", category: "feedback", component: EmptyStatePanel },
  { key: "tabs", label: "Tabs", category: "navigation", component: TabsPanel },
  { key: "breadcrumb", label: "Breadcrumb", category: "navigation", component: BreadcrumbPanel },
  { key: "pagination", label: "Pagination", category: "navigation", component: PaginationPanel },
  { key: "dialog", label: "Dialog", category: "overlays", component: DialogPanel },
  { key: "feedback-modal", label: "FeedbackModal", category: "overlays", component: FeedbackModalPanel },
  { key: "alert-dialog", label: "AlertDialog", category: "overlays", component: AlertDialogPanel },
  { key: "drawer", label: "Drawer", category: "overlays", component: DrawerPanel },
  { key: "dropdown-menu", label: "DropdownMenu", category: "overlays", component: DropdownMenuPanel },
  { key: "popover", label: "Popover", category: "overlays", component: PopoverPanel },
  { key: "hover-card", label: "HoverCard", category: "overlays", component: HoverCardPanel },
  { key: "tooltip", label: "Tooltip", category: "overlays", component: TooltipPanel },
  { key: "info-tooltip", label: "InfoTooltip", category: "overlays", component: InfoTooltipPanel },
  { key: "separator", label: "Separator", category: "layout", component: SeparatorPanel },
  { key: "scroll-area", label: "ScrollArea", category: "layout", component: ScrollAreaPanel },
  { key: "page-container", label: "PageContainer", category: "layout", component: PageContainerPanel },
  { key: "data-grid", label: "DataGrid (AG Grid)", category: "data", component: DataGridPanel },
  { key: "data-chart", label: "DataChart (AG Charts)", category: "data", component: DataChartPanel },
  { key: "grid-community", label: "Grid: filter, page, edit", category: "data", component: GridCommunityPanel },
  { key: "grid-grouping", label: "Grid: grouping (Enterprise)", category: "data", component: GridGroupingPanel },
  { key: "grid-pivot", label: "Grid: pivot, side bar (Enterprise)", category: "data", component: GridPivotPanel },
  { key: "grid-range-export", label: "Grid: range, export (Enterprise)", category: "data", component: GridRangeExportPanel },
  { key: "grid-master-detail", label: "Grid: master/detail (Enterprise)", category: "data", component: GridMasterDetailPanel },
  { key: "grid-charts", label: "Grid: integrated charts (Enterprise)", category: "data", component: GridIntegratedChartsPanel },
  { key: "charts-enterprise", label: "Charts: Enterprise series", category: "data", component: ChartsEnterprisePanel },
];

export const DEFAULT_PANEL_KEY = "colors";

const t = (token: string, utility?: string, swatch = true): TokenRefItem => ({ token, utility, swatch });

const focus = [t("--ring", "ring-ring")];
const statusAll = [
  t("--status-info-bg", "bg-status-info-bg"),
  t("--status-info-text", "text-status-info-text"),
  t("--status-success-bg", "bg-status-success-bg"),
  t("--status-success-text", "text-status-success-text"),
  t("--status-warning-bg", "bg-status-warning-bg"),
  t("--status-warning-text", "text-status-warning-text"),
  t("--status-error-bg", "bg-status-error-bg"),
  t("--status-error-text", "text-status-error-text"),
];

/**
 * Design tokens each panel is built on, shown under the demo. Foundations panels are token tables themselves.
 * Only panels whose table was checked against the component's actual classes are listed; the rest had
 * drifted (they still named shadcn's defaults) and were removed until they are re-derived.
 */
export const PANEL_TOKENS: Record<string, TokenRefItem[]> = {
  checkbox: [t("--primary", "bg-primary"), t("--border-control", "border-border-control"), t("--field-bg", "bg-field"), ...focus],
  radio: [t("--primary", "bg-primary"), t("--border-control", "border-border-control"), t("--field-bg", "bg-field"), ...focus],
  switch: [t("--primary", "bg-primary"), t("--border-control", "border-border-control"), t("--muted-foreground", "bg-muted-foreground"), ...focus],
  slider: [t("--primary", "bg-primary"), t("--field-bg", "bg-field"), ...focus],
  badge: [...statusAll, t("--bg-subtle", "bg-bg-subtle"), t("--ai-accent-tint", "bg-ai-accent-tint"), t("--ai-accent-text", "text-ai-accent-text")],
  tabs: [t("--primary", "after:bg-primary"), t("--foreground", "text-foreground"), t("--muted-foreground", "text-muted-foreground"), ...focus],
  "scroll-area": [t("--border", "bg-border"), ...focus],
  "data-grid": [t("--bg-surface"), t("--bg-subtle"), t("--border-subtle"), t("--text-primary"), t("--text-secondary")],
  "data-chart": [
    t("--chart-series-1"),
    t("--chart-series-2"),
    t("--chart-series-3"),
    t("--chart-series-4"),
    t("--chart-series-5"),
    t("--bg-surface"),
    t("--text-secondary"),
  ],
};
