import {
  ChevronRight,
  Crown,
  Flame,
  Star,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useGamification } from "@/store/gamification";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const fmt = (n: number) => n.toLocaleString("id-ID");
const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

interface Rank {
  rank: number;
  name: string;
  points: number;
  you?: boolean;
}

const WEEKLY: Rank[] = [
  { rank: 1, name: "Dewi Lestari", points: 18560 },
  { rank: 2, name: "Rizky Hidayat", points: 16230 },
  { rank: 3, name: "Budi Santoso", points: 14890 },
  { rank: 4, name: "Siti Rahmawati", points: 13400 },
  { rank: 5, name: "Andi Pratama", points: 12450, you: true },
  { rank: 6, name: "Fajar Ramadhan", points: 11200 },
  { rank: 7, name: "Mega Putri", points: 10890 },
  { rank: 8, name: "Arif Rahman", points: 9450 },
];

const MONTHLY: Rank[] = [
  { rank: 1, name: "Dewi Lestari", points: 62300 },
  { rank: 2, name: "Rizky Hidayat", points: 58100 },
  { rank: 3, name: "Budi Santoso", points: 53400 },
  { rank: 4, name: "Siti Rahmawati", points: 49200 },
  { rank: 5, name: "Andi Pratama", points: 45600, you: true },
  { rank: 6, name: "Fajar Ramadhan", points: 41000 },
  { rank: 7, name: "Mega Putri", points: 38900 },
  { rank: 8, name: "Arif Rahman", points: 34200 },
];

const ME = { points: 12450, rank: 5 };

const BADGES: {
  title: string;
  desc: string;
  date: string;
  icon: LucideIcon;
  bg: string;
  fg: string;
}[] = [
  { title: "Top Prospector", desc: "Kumpulkan 50 lead dalam 1 bulan", date: "10 Mei 2026", icon: Trophy, bg: "bg-[#FFF4D1]", fg: "text-[#9E7700]" },
  { title: "Konsisten 30 Hari", desc: "Aktif mencatat aktivitas 30 hari beruntun", date: "5 Mei 2026", icon: Flame, bg: "bg-accent", fg: "text-primary" },
  { title: "Closing Terbesar", desc: "Nilai closing tertinggi bulan ini", date: "1 Mei 2026", icon: Crown, bg: "bg-[#FCEEE8]", fg: "text-[#E45C20]" },
];

const MEDAL = ["bg-[#FFC105]", "bg-[#C0C0C0]", "bg-[#CD7F32]"];

function PointHero() {
  const { target } = useGamification();
  const pct = Math.round((ME.points / target) * 100);
  return (
    <Card className="overflow-hidden border-0 bg-gradient-to-br from-primary to-[#016C9D] text-white shadow-sm">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 fill-[#FFC105] text-[#FFC105]" />
            <span className="text-sm font-medium text-white/90">
              Total Poin Kamu
            </span>
          </div>
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
            #{ME.rank} di Tim Sales
          </span>
        </div>

        <p className="text-3xl font-bold leading-none">{fmt(ME.points)}</p>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-white/90">
            <span>Progress Bulan Ini</span>
            <span>
              {fmt(ME.points)} / {fmt(target)}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/25">
            <div
              className="h-2 rounded-full bg-[#FFC105]"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-white/80">
            <span>Target Poin: {fmt(target)}</span>
            <span className="font-semibold text-white">{pct}%</span>
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          className="w-full border-0 bg-white/15 text-white hover:bg-white/25"
        >
          Riwayat Poin <ChevronRight />
        </Button>
      </CardContent>
    </Card>
  );
}

function LeaderRow({ r }: { r: Rank }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-md px-2 py-2",
        r.you && "bg-accent"
      )}
    >
      <span
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
          r.rank <= 3
            ? cn(MEDAL[r.rank - 1], "text-white")
            : "bg-muted text-muted-foreground"
        )}
      >
        {r.rank}
      </span>
      <Avatar className="h-8 w-8">
        <AvatarFallback>{initials(r.name)}</AvatarFallback>
      </Avatar>
      <span
        className={cn(
          "flex-1 truncate text-sm font-medium",
          r.you ? "text-primary" : "text-foreground"
        )}
      >
        {r.name}
        {r.you && <span className="ml-1 text-xs">(Anda)</span>}
      </span>
      <span
        className={cn(
          "text-sm font-semibold",
          r.you ? "text-primary" : "text-foreground"
        )}
      >
        {fmt(r.points)}
      </span>
    </div>
  );
}

function LeaderboardCard() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Leaderboard</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="weekly">
          <TabsList className="mb-2">
            <TabsTrigger value="weekly">Mingguan</TabsTrigger>
            <TabsTrigger value="monthly">Bulanan</TabsTrigger>
          </TabsList>
          <TabsContent value="weekly" className="mt-0 space-y-0.5">
            {WEEKLY.map((r) => (
              <LeaderRow key={r.rank} r={r} />
            ))}
          </TabsContent>
          <TabsContent value="monthly" className="mt-0 space-y-0.5">
            {MONTHLY.map((r) => (
              <LeaderRow key={r.rank} r={r} />
            ))}
          </TabsContent>
        </Tabs>
        <Button variant="outline" className="mt-3 w-full">
          Lihat Leaderboard Lengkap
        </Button>
      </CardContent>
    </Card>
  );
}

function BadgesCard() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Badge & Achievement</CardTitle>
        <button className="text-xs font-medium text-primary">Lihat Semua</button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3">
          {BADGES.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="flex flex-col items-center rounded-lg border border-border p-3 text-center"
              >
                <div
                  className={cn(
                    "mb-2 flex h-12 w-12 items-center justify-center rounded-full",
                    b.bg
                  )}
                >
                  <Icon className={cn("h-6 w-6", b.fg)} />
                </div>
                <p className="text-sm font-semibold text-foreground">
                  {b.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                  {b.desc}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {b.date}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function PointRulesCard() {
  const { rules } = useGamification();
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Aktivitas Berpoin</CardTitle>
        <button className="text-xs font-medium text-primary">Lihat Semua</button>
      </CardHeader>
      <CardContent className="space-y-1">
        {rules.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.label} className="flex items-center gap-3 py-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{r.label}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {r.desc}
                </p>
              </div>
              <span className="text-sm font-bold text-primary">
                +{r.points} Poin
              </span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export function GamificationSection() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-foreground">
          Gamifikasi Sales
        </h2>
        <p className="text-sm text-muted-foreground">
          Poin, peringkat, dan pencapaian tim sales
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PointHero />
        <div className="lg:col-span-2">
          <LeaderboardCard />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BadgesCard />
        <PointRulesCard />
      </div>
    </section>
  );
}
