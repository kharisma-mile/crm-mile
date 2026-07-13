import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  CalendarCheck,
  CheckCircle2,
  FileText,
  Phone,
  Trophy,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

export interface PointRule {
  key: string;
  label: string;
  desc: string;
  points: number;
  icon: LucideIcon;
}

const DEFAULT_RULES: PointRule[] = [
  { key: "input-lead", label: "Input Lead Baru", desc: "Lead tercatat dengan lengkap", points: 10, icon: UserPlus },
  { key: "follow-up", label: "Follow Up Lead", desc: "Melakukan follow up ke lead", points: 5, icon: Phone },
  { key: "meeting", label: "Meeting / Visit", desc: "Kunjungan / meeting dengan prospek", points: 15, icon: CalendarCheck },
  { key: "proposal", label: "Kirim Proposal", desc: "Proposal berhasil terkirim", points: 20, icon: FileText },
  { key: "deal-won", label: "Deal Won", desc: "Opportunity berhasil closing", points: 100, icon: Trophy },
  { key: "kontrak", label: "Kontrak Aktif", desc: "Kontrak pengiriman mulai berjalan", points: 200, icon: CheckCircle2 },
];

const DEFAULT_TARGET = 25000;

interface GamificationCtx {
  rules: PointRule[];
  target: number;
  setRulePoints: (key: string, points: number) => void;
  setTarget: (n: number) => void;
}

const Ctx = createContext<GamificationCtx | null>(null);

export function GamificationProvider({ children }: { children: ReactNode }) {
  const [rules, setRules] = useState<PointRule[]>(DEFAULT_RULES);
  const [target, setTarget] = useState<number>(DEFAULT_TARGET);

  const setRulePoints = (key: string, points: number) =>
    setRules((rs) =>
      rs.map((r) => (r.key === key ? { ...r, points } : r))
    );

  return (
    <Ctx.Provider value={{ rules, target, setRulePoints, setTarget }}>
      {children}
    </Ctx.Provider>
  );
}

export function useGamification() {
  const c = useContext(Ctx);
  if (!c)
    throw new Error("useGamification must be used within GamificationProvider");
  return c;
}
