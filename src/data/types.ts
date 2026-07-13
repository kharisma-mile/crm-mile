// Salesforce-compatible data shapes (UX exclusive to MileApp). Demo data only.

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Unqualified"
  | "Converted";

export type OpportunityStage =
  | "Prospecting"
  | "Qualification"
  | "Needs Analysis"
  | "Proposal"
  | "Negotiation"
  | "Closed Won"
  | "Closed Lost";

// NOTE: "WhatsApp" on hold (fitur ditunda) — sementara TIDAK masuk activity type manapun.
export type ActivityType = "Visit" | "Call" | "Meeting" | "Email";
export type ApprovalStatus = "Pending" | "Approved" | "Rejected";

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  source: string;
  status: LeadStatus;
  owner: string;
  estValue: number;
  createdAt: string;
}

export interface Account {
  id: string;
  name: string;
  industry: string;
  type: "Customer" | "Prospect";
  phone: string;
  city: string;
  owner: string;
  contacts: number;
}

export interface Contact {
  id: string;
  name: string;
  account: string;
  title: string;
  email: string;
  phone: string;
  owner: string;
}

export interface Opportunity {
  id: string;
  name: string;
  account: string;
  stage: OpportunityStage;
  amount: number;
  closeDate: string;
  probability: number;
  owner: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  subject: string;
  relatedTo: string;
  date: string;
  status: "Planned" | "Done";
  owner: string;
}

export interface Approval {
  id: string;
  source: "Lead" | "Opportunity";
  relatedTo: string;
  fromStage: string;
  toStage: string;
  requestedBy: string;
  status: ApprovalStatus;
  date: string;
}

export interface FeedItem {
  id: string;
  author: string;
  text: string;
  time: string;
}

export interface HistoryItem {
  id: string;
  action: string;
  by: string;
  time: string;
}
