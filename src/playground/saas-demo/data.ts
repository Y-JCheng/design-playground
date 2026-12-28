import type { StatusBadgeProps } from "@/design-system/components/StatusBadge";

export type Plan = "Free" | "Team" | "Business" | "Enterprise";
export type Customer = {
  id: string;
  company: string;
  owner: string;
  plan: Plan;
  mrr: number;
  seats: number;
  health: number;
  status: NonNullable<StatusBadgeProps["status"]>;
  state: "Active" | "Trial" | "Past due" | "Churned";
};

/** Fictional customers. */
export const customers: Customer[] = [
  { id: "c1", company: "Acme Robotics", owner: "Mia Chen", plan: "Enterprise", mrr: 12400, seats: 240, health: 92, status: "success", state: "Active" },
  { id: "c2", company: "Globex Logistics", owner: "Leo Park", plan: "Business", mrr: 4800, seats: 96, health: 74, status: "success", state: "Active" },
  { id: "c3", company: "Initech Labs", owner: "Ana Silva", plan: "Team", mrr: 1250, seats: 25, health: 58, status: "info", state: "Trial" },
  { id: "c4", company: "Umbrella Health", owner: "Noah Kim", plan: "Business", mrr: 3900, seats: 78, health: 41, status: "warning", state: "Past due" },
  { id: "c5", company: "Hooli Media", owner: "Ivy Tran", plan: "Enterprise", mrr: 9800, seats: 180, health: 88, status: "success", state: "Active" },
  { id: "c6", company: "Stark Analytics", owner: "Omar Reyes", plan: "Team", mrr: 980, seats: 18, health: 33, status: "error", state: "Churned" },
  { id: "c7", company: "Wayne Freight", owner: "Eva Lund", plan: "Business", mrr: 5200, seats: 104, health: 81, status: "success", state: "Active" },
  { id: "c8", company: "Soylent Foods", owner: "Raj Patel", plan: "Free", mrr: 0, seats: 5, health: 66, status: "info", state: "Trial" },
];

export const mrrTrend = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, i) => ({
  month,
  mrr: [48, 52, 57, 61, 68, 74][i],
  newMrr: [6, 7, 8, 7, 10, 11][i],
  churn: [2, 3, 3, 3, 3, 4][i],
}));

export const planMix = [
  { plan: "Free", accounts: 420 },
  { plan: "Team", accounts: 188 },
  { plan: "Business", accounts: 74 },
  { plan: "Enterprise", accounts: 19 },
];

export const activity = [
  { who: "Mia Chen", what: "upgraded Acme Robotics to Enterprise", when: "2 min ago", status: "success" as const },
  { who: "Billing bot", what: "retried a failed charge for Umbrella Health", when: "18 min ago", status: "warning" as const },
  { who: "Leo Park", what: "invited 12 seats to Globex Logistics", when: "1 h ago", status: "info" as const },
  { who: "Omar Reyes", what: "cancelled Stark Analytics", when: "3 h ago", status: "error" as const },
];

export const faq = [
  ["How is usage billed?", "Seats are billed monthly in advance. API calls above the plan quota are billed in arrears."],
  ["Can I change plan mid-cycle?", "Yes. We prorate the difference and apply it to the next invoice."],
  ["Where is my data stored?", "In the region you pick at sign-up. Fictional answer for a fictional product."],
] as const;

export const owners = ["Ada Chen", "Ben Okafor", "Carla Mendes", "Dev Patel", "Eun-ji Park", "Farah Haddad", "Grace Liu"].map((label) => ({ value: label.toLowerCase().replace(" ", "-"), label }));
export const tags = ["production", "staging", "internal", "partner", "pilot", "enterprise"];
export const teams = ["Billing", "Ops", "Support", "Security", "Finance", "Success", "Sales"].map((label) => ({ value: label.toLowerCase(), label }));
export const regions = [
  { value: "apac", label: "Asia Pacific", children: [{ value: "tw", label: "Taiwan" }, { value: "jp", label: "Japan" }, { value: "sg", label: "Singapore" }] },
  { value: "emea", label: "Europe & Middle East", children: [{ value: "de", label: "Germany" }, { value: "fr", label: "France" }] },
  { value: "amer", label: "Americas", children: [{ value: "us", label: "United States" }, { value: "ca", label: "Canada" }] },
];
