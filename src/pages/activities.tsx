import { useState } from "react";
import {
  CalendarCheck,
  Mail,
  Phone,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { RowActions } from "@/components/row-actions";
import {
  RecordFormDialog,
  type FieldConfig,
} from "@/components/record-form-dialog";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { activities as seed, OWNERS } from "@/data/mock";
import type { Activity, ActivityType } from "@/data/types";

const TYPE_ICON: Record<ActivityType, LucideIcon> = {
  Visit: Users,
  Call: Phone,
  Meeting: CalendarCheck,
  Email: Mail,
  // WhatsApp: on hold — dikeluarkan dari activity type
};

const FIELDS: FieldConfig[] = [
  { key: "type", label: "Tipe", type: "select", options: ["Visit", "Call", "Meeting", "Email"] },
  { key: "status", label: "Status", type: "select", options: ["Planned", "Done"] },
  { key: "subject", label: "Subjek", full: true, placeholder: "cth. Follow-up penawaran" },
  { key: "relatedTo", label: "Terkait (Account/Lead)", placeholder: "cth. PT Sinar Logistik" },
  { key: "date", label: "Tanggal", placeholder: "2026-07-13" },
  { key: "owner", label: "Owner", type: "select", options: OWNERS },
];

export function ActivitiesPage() {
  const [rows, setRows] = useState<Activity[]>(seed);

  function create(v: Record<string, string>) {
    const a: Activity = {
      id: `ACT-${Math.floor(5000 + Math.random() * 999)}`,
      type: (v.type as ActivityType) || "Visit",
      subject: v.subject || "Aktivitas Baru",
      relatedTo: v.relatedTo || "-",
      date: v.date || "2026-07-13",
      status: (v.status as Activity["status"]) || "Planned",
      owner: v.owner || OWNERS[0],
    };
    setRows((r) => [a, ...r]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Activities"
        subtitle="Visit, Call, Meeting & Email"
        action={
          <RecordFormDialog
            entity="Activity"
            fields={FIELDS}
            onCreate={create}
          />
        }
      />
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>Tipe</TableHead>
              <TableHead>Subjek</TableHead>
              <TableHead>Terkait</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((a, i) => {
              const Icon = TYPE_ICON[a.type];
              return (
                <TableRow key={a.id}>
                  <TableCell className="text-muted-foreground">
                    {i + 1}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 font-medium">
                      <Icon className="h-4 w-4 text-primary" />
                      {a.type}
                    </div>
                  </TableCell>
                  <TableCell>{a.subject}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {a.relatedTo}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {a.date}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={a.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {a.owner}
                  </TableCell>
                  <TableCell>
                    <RowActions
                      onDelete={() =>
                        setRows((r) => r.filter((x) => x.id !== a.id))
                      }
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
