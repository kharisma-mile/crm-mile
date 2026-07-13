import { Badge } from "@/components/ui/badge";

type Variant =
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "neutral"
  | "default";

const MAP: Record<string, Variant> = {
  // lead
  New: "info",
  Contacted: "warning",
  Qualified: "success",
  Unqualified: "neutral",
  Converted: "default",
  // opportunity
  Prospecting: "neutral",
  Qualification: "info",
  "Needs Analysis": "warning",
  Proposal: "warning",
  Negotiation: "info",
  "Closed Won": "success",
  "Closed Lost": "danger",
  // activity / approval
  Planned: "info",
  Done: "success",
  Pending: "warning",
  Approved: "success",
  Rejected: "danger",
  // account
  Customer: "success",
  Prospect: "neutral",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge variant={MAP[status] ?? "neutral"}>{status}</Badge>;
}
