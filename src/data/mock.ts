import type {
  Account,
  Activity,
  Approval,
  Contact,
  FeedItem,
  HistoryItem,
  Lead,
  Opportunity,
} from "./types";

export const OWNERS = [
  "Andi Pratama",
  "Siti Rahmawati",
  "Budi Santoso",
  "Dewi Lestari",
  "Rizky Hidayat",
];

export const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Qualified",
  "Unqualified",
  "Converted",
] as const;

export const OPP_STAGES = [
  "Prospecting",
  "Qualification",
  "Needs Analysis",
  "Proposal",
  "Negotiation",
  "Closed Won",
] as const;

export const LEAD_SOURCES = [
  "Web",
  "Referral",
  "Event",
  "Cold Call",
  "Partner",
];

export const leads: Lead[] = [
  { id: "L-1042", name: "Hendra Wijaya", company: "PT Sinar Logistik", email: "hendra@sinarlog.co.id", phone: "0812-3344-5566", source: "Web", status: "New", owner: "Andi Pratama", estValue: 45000000, createdAt: "2026-07-10" },
  { id: "L-1041", name: "Maria Fransiska", company: "CV Berkah Jaya", email: "maria@berkahjaya.id", phone: "0813-9988-7766", source: "Referral", status: "Contacted", owner: "Siti Rahmawati", estValue: 28000000, createdAt: "2026-07-09" },
  { id: "L-1040", name: "Yusuf Ramadhan", company: "Toko Elektronik Maju", email: "yusuf@majuelektronik.com", phone: "0857-1212-3434", source: "Event", status: "Qualified", owner: "Budi Santoso", estValue: 62000000, createdAt: "2026-07-08" },
  { id: "L-1039", name: "Clara Angelina", company: "PT Nusantara Fashion", email: "clara@nusfashion.co.id", phone: "0821-5566-7788", source: "Web", status: "Contacted", owner: "Dewi Lestari", estValue: 51000000, createdAt: "2026-07-08" },
  { id: "L-1038", name: "Fajar Nugroho", company: "UD Sumber Rezeki", email: "fajar@sumberrezeki.id", phone: "0819-4433-2211", source: "Cold Call", status: "Unqualified", owner: "Rizky Hidayat", estValue: 12000000, createdAt: "2026-07-07" },
  { id: "L-1037", name: "Intan Permata", company: "PT Digital Retail", email: "intan@digiretail.com", phone: "0811-2233-4455", source: "Partner", status: "Qualified", owner: "Andi Pratama", estValue: 88000000, createdAt: "2026-07-06" },
  { id: "L-1036", name: "Bagus Setiawan", company: "CV Cahaya Abadi", email: "bagus@cahayaabadi.id", phone: "0812-7788-9900", source: "Referral", status: "Converted", owner: "Siti Rahmawati", estValue: 40000000, createdAt: "2026-07-05" },
  { id: "L-1035", name: "Nadia Safitri", company: "PT Global Mart", email: "nadia@globalmart.co.id", phone: "0838-1010-2020", source: "Web", status: "New", owner: "Budi Santoso", estValue: 33000000, createdAt: "2026-07-05" },
  { id: "L-1034", name: "Rian Kurniawan", company: "Toko Herbal Sehat", email: "rian@herbalsehat.id", phone: "0852-3030-4040", source: "Event", status: "Contacted", owner: "Dewi Lestari", estValue: 19000000, createdAt: "2026-07-04" },
];

export const accounts: Account[] = [
  { id: "A-2011", name: "PT Sinar Logistik", industry: "Logistics", type: "Prospect", phone: "021-5566-7788", city: "Jakarta", owner: "Andi Pratama", contacts: 3 },
  { id: "A-2010", name: "PT Digital Retail", industry: "Retail / E-commerce", type: "Customer", phone: "021-2233-4455", city: "Tangerang", owner: "Andi Pratama", contacts: 5 },
  { id: "A-2009", name: "CV Berkah Jaya", industry: "Distribution", type: "Prospect", phone: "022-9988-1122", city: "Bandung", owner: "Siti Rahmawati", contacts: 2 },
  { id: "A-2008", name: "PT Nusantara Fashion", industry: "Apparel", type: "Customer", phone: "031-4455-6677", city: "Surabaya", owner: "Dewi Lestari", contacts: 4 },
  { id: "A-2007", name: "Toko Elektronik Maju", industry: "Electronics", type: "Prospect", phone: "024-7788-9900", city: "Semarang", owner: "Budi Santoso", contacts: 1 },
  { id: "A-2006", name: "PT Global Mart", industry: "Retail / E-commerce", type: "Customer", phone: "0361-1122-3344", city: "Denpasar", owner: "Budi Santoso", contacts: 6 },
];

export const contacts: Contact[] = [
  { id: "C-3021", name: "Hendra Wijaya", account: "PT Sinar Logistik", title: "Logistics Manager", email: "hendra@sinarlog.co.id", phone: "0812-3344-5566", owner: "Andi Pratama" },
  { id: "C-3020", name: "Intan Permata", account: "PT Digital Retail", title: "Head of Operations", email: "intan@digiretail.com", phone: "0811-2233-4455", owner: "Andi Pratama" },
  { id: "C-3019", name: "Maria Fransiska", account: "CV Berkah Jaya", title: "Owner", email: "maria@berkahjaya.id", phone: "0813-9988-7766", owner: "Siti Rahmawati" },
  { id: "C-3018", name: "Clara Angelina", account: "PT Nusantara Fashion", title: "Supply Chain Lead", email: "clara@nusfashion.co.id", phone: "0821-5566-7788", owner: "Dewi Lestari" },
  { id: "C-3017", name: "Yusuf Ramadhan", account: "Toko Elektronik Maju", title: "Procurement", email: "yusuf@majuelektronik.com", phone: "0857-1212-3434", owner: "Budi Santoso" },
  { id: "C-3016", name: "Nadia Safitri", account: "PT Global Mart", title: "Fulfillment Manager", email: "nadia@globalmart.co.id", phone: "0838-1010-2020", owner: "Budi Santoso" },
];

export const opportunities: Opportunity[] = [
  { id: "O-4031", name: "Kontrak Pengiriman Reguler", account: "PT Digital Retail", stage: "Negotiation", amount: 240000000, closeDate: "2026-07-25", probability: 80, owner: "Andi Pratama" },
  { id: "O-4030", name: "Same-Day Delivery Jabodetabek", account: "PT Sinar Logistik", stage: "Proposal", amount: 180000000, closeDate: "2026-08-02", probability: 60, owner: "Andi Pratama" },
  { id: "O-4029", name: "Cargo Antar-Pulau", account: "PT Nusantara Fashion", stage: "Qualification", amount: 320000000, closeDate: "2026-08-10", probability: 40, owner: "Dewi Lestari" },
  { id: "O-4028", name: "Bulk Shipping Q3", account: "PT Global Mart", stage: "Needs Analysis", amount: 150000000, closeDate: "2026-08-05", probability: 50, owner: "Budi Santoso" },
  { id: "O-4027", name: "COD Service Integration", account: "CV Berkah Jaya", stage: "Prospecting", amount: 75000000, closeDate: "2026-08-20", probability: 20, owner: "Siti Rahmawati" },
  { id: "O-4026", name: "Warehouse Fulfillment Deal", account: "PT Digital Retail", stage: "Closed Won", amount: 410000000, closeDate: "2026-07-01", probability: 100, owner: "Andi Pratama" },
  { id: "O-4025", name: "Express Parcel Corporate", account: "Toko Elektronik Maju", stage: "Prospecting", amount: 60000000, closeDate: "2026-08-28", probability: 20, owner: "Budi Santoso" },
];

export const activities: Activity[] = [
  { id: "ACT-5051", type: "Visit", subject: "Kunjungan gudang & survei volume", relatedTo: "PT Sinar Logistik", date: "2026-07-11", status: "Done", owner: "Andi Pratama" },
  { id: "ACT-5050", type: "Call", subject: "Follow-up penawaran same-day", relatedTo: "PT Sinar Logistik", date: "2026-07-10", status: "Done", owner: "Andi Pratama" },
  { id: "ACT-5049", type: "Meeting", subject: "Presentasi kontrak reguler", relatedTo: "PT Digital Retail", date: "2026-07-12", status: "Planned", owner: "Andi Pratama" },
  { id: "ACT-5048", type: "Email", subject: "Kirim proposal cargo antar-pulau", relatedTo: "PT Nusantara Fashion", date: "2026-07-09", status: "Done", owner: "Dewi Lestari" },
  { id: "ACT-5047", type: "Call", subject: "Konfirmasi jadwal meeting", relatedTo: "PT Global Mart", date: "2026-07-11", status: "Done", owner: "Budi Santoso" },
  { id: "ACT-5046", type: "Visit", subject: "Demo aplikasi tracking", relatedTo: "CV Berkah Jaya", date: "2026-07-13", status: "Planned", owner: "Siti Rahmawati" },
];

export const approvals: Approval[] = [
  { id: "APR-6012", source: "Opportunity", relatedTo: "O-4031 · Kontrak Pengiriman Reguler", fromStage: "Proposal", toStage: "Negotiation", requestedBy: "Andi Pratama", status: "Pending", date: "2026-07-12" },
  { id: "APR-6011", source: "Lead", relatedTo: "L-1037 · PT Digital Retail", fromStage: "Contacted", toStage: "Qualified", requestedBy: "Andi Pratama", status: "Approved", date: "2026-07-11" },
  { id: "APR-6010", source: "Opportunity", relatedTo: "O-4030 · Same-Day Delivery", fromStage: "Qualification", toStage: "Proposal", requestedBy: "Andi Pratama", status: "Pending", date: "2026-07-11" },
  { id: "APR-6009", source: "Opportunity", relatedTo: "O-4028 · Bulk Shipping Q3", fromStage: "Needs Analysis", toStage: "Proposal", requestedBy: "Budi Santoso", status: "Rejected", date: "2026-07-10" },
  { id: "APR-6008", source: "Lead", relatedTo: "L-1036 · CV Cahaya Abadi", fromStage: "Qualified", toStage: "Converted", requestedBy: "Siti Rahmawati", status: "Approved", date: "2026-07-09" },
];

export const sampleFeed: FeedItem[] = [
  { id: "f1", author: "Andi Pratama", text: "Sudah follow-up via telepon, prospek tertarik dengan layanan same-day. Minta dikirim proposal minggu ini.", time: "2 jam lalu" },
  { id: "f2", author: "Siti Rahmawati", text: "Catatan: volume pengiriman rata-rata 500 paket/hari. Potensi besar untuk kontrak reguler.", time: "1 hari lalu" },
  { id: "f3", author: "Andi Pratama", text: "@Dewi Lestari tolong bantu cek ketersediaan armada di area Bandung ya.", time: "3 hari lalu" },
];

export const sampleHistory: HistoryItem[] = [
  { id: "h1", action: "Status diubah ke Qualified", by: "Andi Pratama", time: "6 Jul 2026 11:54" },
  { id: "h2", action: "Owner di-assign ke Andi Pratama", by: "System", time: "5 Jul 2026 09:12" },
  { id: "h3", action: "Aktivitas Call dibuat", by: "Andi Pratama", time: "4 Jul 2026 16:40" },
  { id: "h4", action: "Record dibuat", by: "Andi Pratama", time: "4 Jul 2026 10:05" },
];

export function formatIDR(n: number): string {
  if (n >= 1_000_000_000) return `Rp ${(n / 1_000_000_000).toFixed(1)} M`;
  if (n >= 1_000_000) return `Rp ${(n / 1_000_000).toFixed(0)} jt`;
  return `Rp ${n.toLocaleString("id-ID")}`;
}
