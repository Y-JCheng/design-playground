import type { SizeGuideRow } from "./Demo";

/**
 * Size guidance shown at the top of every panel that has sizes: the default, what to avoid, and why.
 * One list per family so Button, Tabs and Pagination (same scale) and every text field say the same thing.
 *
 * Accessibility basis (WCAG 2.2):
 *   2.5.8 Target Size (Minimum), AA   interactive targets are at least 24×24 CSS px (or have 24px of clear space around them)
 *   2.5.5 Target Size (Enhanced), AAA at least 44×44 CSS px
 *   1.4.1 / 1.4.11                    meaning never by colour alone; control boundaries ≥3:1
 * Not WCAG but a real problem: iOS Safari zooms the page when an input with text under 16px gets focus.
 */
export const BASIS_INTERACTIVE =
  "Basis: WCAG 2.2 · 2.5.8 Target Size (Minimum, AA) needs ≥24×24px; 2.5.5 Target Size (Enhanced, AAA) needs ≥44×44px. The default (md) meets AA with room to spare; sm is the compact size; use the Touch sizes wherever a thumb is the pointer.";
export const BASIS_FIELD =
  "Basis: WCAG 2.2 · 2.5.8 Target Size (Minimum, AA) needs ≥24×24px, 2.5.5 (AAA) ≥44×44px. Also, iOS Safari zooms the page when an input with text under 16px gets focus, so on phones use the sizes with 16px text (lg, xl).";
export const BASIS_DISPLAY =
  "Basis: not interactive, so the target-size rules (2.5.8) don't apply. What matters is legibility and not conveying meaning by colour alone (1.4.1). If one of these becomes a button or link, follow the Button guidance.";

export const BUTTON_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "24px is exactly the AA minimum, with 12px text and a 14px icon: no margin for error. Only for row actions in dense tables, with ≥4px between targets. Never for the main action, never on touch." },
  { size: "sm", advice: "ok", note: "32px meets AA with room to spare, 14px text. The compact size: toolbars, dense forms, table headers." },
  { size: "md", advice: "default", note: "40px, 14px text, the same height as Input. Forms, dialog footers, most screens." },
  { size: "lg", advice: "touch", note: "48px meets AAA (≥44px) with 16px text. Primary actions on touch layouts, empty-state calls to action." },
  { size: "xl", advice: "touch", note: "56px meets AAA. Hero and marketing calls to action; too big for dense UI." },
];

export const FIELD_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "24px is exactly the AA minimum, with 12px text: hard to read and to hit. Only for filters inside a dense desktop table. Never in forms, never on touch." },
  { size: "sm", advice: "ok", note: "32px meets AA with room to spare, 14px text. The compact size: toolbars, filters, dense forms next to Button sm." },
  { size: "md", advice: "default", note: "40px, 14px text, the same height as Button md. Forms and dialogs on desktop. Its 14px text makes iOS Safari zoom on focus, so on phones use lg." },
  { size: "lg", advice: "touch", note: "48px meets AAA (≥44px) and has 16px text, so iOS doesn't zoom on focus. Use on phones and touch layouts." },
  { size: "xl", advice: "touch", note: "56px, also AAA with 16px text. Hero search and onboarding; too tall for dense UI." },
];

export const TEXTAREA_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "48px minimum height and 12px text: too cramped to write in. Use a one-line Input instead." },
  { size: "sm", advice: "ok", note: "64px minimum, 14px text. Compact notes; it grows with its content." },
  { size: "md", advice: "default", note: "80px minimum, 14px text. Comments and descriptions on desktop. Not for phones: use lg." },
  { size: "lg", advice: "touch", note: "96px minimum with 16px text, so iOS doesn't zoom on focus. Use on phones." },
  { size: "xl", advice: "touch", note: "112px minimum, 16px text. Long-form writing areas." },
];

export const OTP_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "24px cells with 12px digits: a code is hard to read back and to tap. Don't use." },
  { size: "sm", advice: "ok", note: "32px cells meet AA, 4px gap. Compact verification inline in a form." },
  { size: "md", advice: "default", note: "40px cells, 14px digits. Verification dialogs on desktop. Not for phones: use lg." },
  { size: "lg", advice: "touch", note: "48px cells meet AAA with 16px digits. The size for phones, where the code is typed with a thumb." },
  { size: "xl", advice: "touch", note: "56px cells, also AAA. Full-screen verification steps." },
];

export const MULTI_SELECT_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "Not offered. A 16px chip with a remove button would be under the 24px AA target size." },
  { size: "sm", advice: "ok", note: "32px field with 24px chips; the remove button of a chip is 24×24, the AA minimum. Compact filters." },
  { size: "md", advice: "default", note: "40px field, 28px chips (remove button 28×28, AA). Forms on desktop. 14px text: not for phones, use lg." },
  { size: "lg", advice: "touch", note: "48px field (AAA) with 16px text, 32px chips. Phones; the remove buttons are AA, not AAA." },
  { size: "xl", advice: "touch", note: "56px field with 36px chips and 16px text. Full-screen pickers; remove buttons are AA, not AAA." },
];

export const SELECTION_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "A 16px control: its hit area (the control plus 8px left and right, 4px above and below) is only 24px tall, the AA minimum, and the mark is tiny. Don't use for anything that matters." },
  { size: "sm", advice: "ok", note: "20px control, hit area 28px tall (AA). Compact lists and table rows. Always put a label next to it and make the label part of the target." },
  { size: "md", advice: "default", note: "24px control, hit area 32px tall (AA). Forms and settings. Make the label part of the target." },
  { size: "lg", advice: "touch", note: "28px control. On touch make the whole labelled row the target: the control alone doesn't reach 44px both ways." },
  { size: "xl", advice: "touch", note: "32px control, hit area 40px tall. Same: let the label row be the 44px+ target." },
];

export const TOGGLE_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "Not offered: its 16px items would be under the 24px AA target size." },
  { size: "sm", advice: "ok", note: "32px tray; items are 24px, the AA minimum, with 4px between them. Compact toolbars only." },
  { size: "md", advice: "default", note: "40px tray, 32px items (AA with room to spare). Level with Input and Button md." },
  { size: "lg", advice: "ok", note: "48px tray, 40px items: AA, just under AAA." },
  { size: "xl", advice: "touch", note: "56px tray, 48px items: the only size whose items reach 44px (AAA). Use on touch." },
];

export const AVATAR_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "24px: initials shrink to 12px, and if the avatar is a button it sits exactly on the AA minimum. Only as a decorative dot in a stack." },
  { size: "sm", advice: "ok", note: "32px. Dense lists, tables, comments." },
  { size: "md", advice: "default", note: "40px. Cards, menus, most lists." },
  { size: "lg", advice: "touch", note: "48px: if the avatar is a button on touch, it meets AAA (≥44px)." },
  { size: "xl", advice: "touch", note: "56px. Profile headers; also AAA when interactive." },
];

export const BADGE_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "A 16px pill with 12px text is hard to read. Anything that carries meaning on its own should be sm or larger, and say it in text, not colour alone." },
  { size: "sm", advice: "ok", note: "20px pill, 12px text. Status in dense tables and lists." },
  { size: "md", advice: "default", note: "24px pill, 14px text. Cards, lists and detail headers." },
  { size: "lg", advice: "ok", note: "28px pill. Prominent status." },
  { size: "xl", advice: "ok", note: "32px pill, 16px text. Page-level status." },
];

export const KBD_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "10px text, below comfortable reading: shortcut hints are read, not decoration." },
  { size: "sm", advice: "ok", note: "20px key, 12px text. Menu rows and tooltips, where space is tight." },
  { size: "md", advice: "default", note: "24px key, 14px text. Docs, onboarding and most hints." },
  { size: "lg", advice: "ok", note: "28px key. Larger instructional text." },
  { size: "xl", advice: "ok", note: "32px key, 16px text. Hero or tutorial UI." },
];

export const PROGRESS_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "A 4px track is hard to see for low-vision users, and the bar still needs ≥3:1 against the track (1.4.11). Only as a hairline under something that also says the value in text." },
  { size: "sm", advice: "ok", note: "6px track. Inside cards beside a value." },
  { size: "md", advice: "default", note: "8px track. Always show the value or a label too; the bar alone is not an accessible name." },
  { size: "lg", advice: "ok", note: "12px track. A progress bar that is the focus of the card." },
  { size: "xl", advice: "ok", note: "16px track. Upload and onboarding steps." },
];

export const DRAWER_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "20rem is cramped for forms, and at 200% text zoom labels and fields wrap badly. Only for a short confirmation." },
  { size: "sm", advice: "ok", note: "24rem. Details and short forms." },
  { size: "md", advice: "default", note: "28rem. Forms with two-line labels, most side panels." },
  { size: "lg", advice: "ok", note: "36rem. Dense forms and detail views." },
  { size: "xl", advice: "ok", note: "48rem. Wide content such as a table or editor; use md if the content fits." },
];

export const STEPPER_FIELD_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "Not offered. A 24px field cannot hold its 24px − / + or calendar button with room around it." },
  { size: "sm", advice: "ok", note: "32px field, 24px inner buttons (AA minimum, 4px around). Compact filters and toolbars." },
  { size: "md", advice: "default", note: "40px field, 32px inner buttons. Forms on desktop. 14px text: on phones use lg." },
  { size: "lg", advice: "touch", note: "48px field (AAA), 40px inner buttons, 16px text so iOS doesn't zoom on focus. Phones." },
  { size: "xl", advice: "touch", note: "56px field, 48px inner buttons (AAA), 16px text. Full-screen pickers." },
];

export const CHIP_GUIDE: SizeGuideRow[] = [
  { size: "xs", advice: "avoid", note: "Not offered. A 16px chip with a remove button would be under the 24px AA target size." },
  { size: "sm", advice: "avoid", note: "24px is exactly the AA minimum with 12px text; the × is the whole 24px height. Only for dense read-only tag lists; as filter or removable chips keep ≥4px between them." },
  { size: "md", advice: "default", note: "32px, 14px text, the × is 32×32. Filter chips and tags on desktop." },
  { size: "lg", advice: "ok", note: "40px, 14px text. Larger tag areas; still under the 44px AAA target." },
  { size: "xl", advice: "touch", note: "48px meets AAA (≥44px) with 16px text. Filter chips on phones." },
];
