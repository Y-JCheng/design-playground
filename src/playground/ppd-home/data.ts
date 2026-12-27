export type Request = {
  id: string;
  yourTurn: boolean;
  meta: string;
  pendingOn: string;
  note: string;
  warning?: string;
  action: "Open" | "Send reminder";
};

export const newOrderRequests: Request[] = [
  { id: "REQ-10208", yourTurn: true, meta: "09K1 · TM3678A-NBB2 · Created 2026-11-16", pendingOn: "You (APC)", note: "Review OCDs", action: "Open" },
  { id: "REQ-10199", yourTurn: true, meta: "08N5 · TM1234A-NBB2 · Created 2026-11-17", pendingOn: "You (APC)", note: "Review OCDs", action: "Open" },
  { id: "REQ-10190", yourTurn: false, meta: "07A2 · TM2045A-NBB2 · Created 2026-11-18", pendingOn: "BPPC · Wei-Chen Huang", note: "", warning: "waiting 4 d", action: "Send reminder" },
];

export const pullInRequests: Request[] = [
  { id: "CE-2041", yourTurn: true, meta: "08N5 · TM07K3A-NPZN · Created 2026-11-20", pendingOn: "You (APC)", note: "Complete intake · by order", action: "Open" },
  { id: "CE-2047", yourTurn: true, meta: "08N5 · TM06H2A-EAZT · Created 2026-11-20", pendingOn: "You (APC)", note: "Complete intake · by lot, 14 lots", action: "Open" },
];

export type WipRow = {
  order: string;
  risk: "At risk" | "At risk qty";
  customer: string;
  part: string;
  stage: string;
  daysOver: string;
  fabCommit: string;
  projected: string;
  gap: string;
  prewarned?: string;
};

export const wipRows: WipRow[] = [
  { order: "C-0455", risk: "At risk", customer: "Customer C", part: "TM07K4C-LZNAZ9", stage: "Stage 3", daysOver: "+6 d", fabCommit: "w639", projected: "w640", gap: "+1 wk" },
  { order: "A-1187", risk: "At risk", customer: "Customer A", part: "TM07K3A-NPZN · TM07K3B-NPZN", stage: "Leg B Stage 3", daysOver: "+4 d", fabCommit: "w641", projected: "w642", gap: "+1 wk", prewarned: "INV-0912" },
  { order: "A-1150", risk: "At risk qty", customer: "Customer A", part: "TM05M2A-EAZM", stage: "Stage 7", daysOver: "yield −6%", fabCommit: "w639", projected: "w640", gap: "−12 u", prewarned: "INV-0912" },
];
