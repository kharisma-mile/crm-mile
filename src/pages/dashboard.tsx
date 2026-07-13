import { CalendarCheck, Target, TrendingUp, UserPlus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
import { GamificationSection } from "@/components/gamification";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { activities, leads, opportunities, OPP_STAGES } from "@/data/mock";

export function DashboardPage() {
  const openOpps = opportunities.filter(
    (o) => o.stage !== "Closed Won" && o.stage !== "Closed Lost"
  );
  const won = opportunities.filter((o) => o.stage === "Closed Won").length;
  const winRate = Math.round(
    (won / opportunities.filter((o) => o.stage.startsWith("Closed")).length ||
      0) * 100
  );

  const maxCount = Math.max(
    ...OPP_STAGES.map((s) => opportunities.filter((o) => o.stage === s).length),
    1
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle="Ringkasan pipeline & aktivitas tim sales"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Leads"
          value={String(leads.length)}
          hint="+3 minggu ini"
          icon={UserPlus}
          tone="primary"
        />
        <StatCard
          label="Open Opportunities"
          value={String(openOpps.length)}
          hint="Deal aktif"
          icon={Target}
          tone="primary"
        />
        <StatCard
          label="Win Rate"
          value={`${winRate}%`}
          hint="Closed deals"
          icon={TrendingUp}
          tone="success"
        />
        <StatCard
          label="Activities This Week"
          value={String(activities.length)}
          hint="Visit, Call, Meeting"
          icon={CalendarCheck}
          tone="warning"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Pipeline by stage */}
        <Card>
          <CardHeader>
            <CardTitle>Opportunity Pipeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {OPP_STAGES.map((stage) => {
              const items = opportunities.filter((o) => o.stage === stage);
              return (
                <div key={stage} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{stage}</span>
                    <span className="text-muted-foreground">
                      {items.length} deal
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{
                        width: `${(items.length / maxCount) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent activities */}
        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tipe</TableHead>
                  <TableHead>Subjek</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activities.slice(0, 5).map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="font-medium">{a.type}</TableCell>
                    <TableCell className="max-w-[220px] truncate text-muted-foreground">
                      {a.subject}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={a.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <GamificationSection />
    </div>
  );
}
