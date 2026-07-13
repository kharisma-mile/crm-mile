import { useState } from "react";
import { Info, Settings2, Trophy } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { useGamification } from "@/store/gamification";

const TABS = [
  { key: "gamification", label: "Gamification Point" },
  { key: "etc", label: "ETC.." },
];

export function SettingsPage() {
  const [tab, setTab] = useState("gamification");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Konfigurasi aplikasi & sistem poin"
      />

      {/* Horizontal tab bar */}
      <div className="flex gap-1 overflow-x-auto border-b border-border mile-scroll">
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "gamification" ? <GamificationSettings /> : <Placeholder />}
    </div>
  );
}

function GamificationSettings() {
  const { rules, target, setRulePoints, setTarget } = useGamification();

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2 rounded-md bg-accent p-3 text-xs text-accent-foreground">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>
          Nilai di halaman ini langsung memengaruhi angka di{" "}
          <b>Dashboard &rarr; Gamifikasi Sales</b> (poin per aktivitas &amp;
          target bulanan).
        </span>
      </div>

      {/* Monthly target */}
      <Card>
        <CardHeader>
          <CardTitle>Target Poin Bulanan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-xs flex-col gap-1.5">
            <Label htmlFor="target">Target poin per sales / bulan</Label>
            <Input
              id="target"
              type="number"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value) || 0)}
            />
            <p className="text-xs text-muted-foreground">
              Dipakai untuk progress bar poin di dashboard.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Point rules */}
      <Card>
        <CardHeader className="flex-row items-center gap-2">
          <Trophy className="h-4 w-4 text-primary" />
          <CardTitle>Poin per Aktivitas</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">No.</TableHead>
                <TableHead>Aktivitas</TableHead>
                <TableHead>Deskripsi</TableHead>
                <TableHead className="w-40 text-right">Poin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rules.map((r, i) => {
                const Icon = r.icon;
                return (
                  <TableRow key={r.key}>
                    <TableCell className="text-muted-foreground">
                      {i + 1}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5 font-medium">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        {r.label}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {r.desc}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Input
                          type="number"
                          value={r.points}
                          onChange={(e) =>
                            setRulePoints(r.key, Number(e.target.value) || 0)
                          }
                          className="h-9 w-24 text-right"
                        />
                        <span className="text-sm text-muted-foreground">
                          poin
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function Placeholder() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-2 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <Settings2 className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-sm font-medium text-foreground">
          Menu pengaturan lain akan ditambahkan di sini
        </p>
        <p className="max-w-sm text-xs text-muted-foreground">
          Placeholder untuk konfigurasi mendatang (mis. General, Team,
          Notification, Integration, dll) seiring bertambahnya kebutuhan.
        </p>
      </CardContent>
    </Card>
  );
}
