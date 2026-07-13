import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { KanbanBoard } from "@/components/kanban-board";
import { RowActions } from "@/components/row-actions";
import {
  RecordFormDialog,
  type FieldConfig,
} from "@/components/record-form-dialog";
import { RecordDetail } from "@/components/record-detail";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  activities as allActivities,
  leads as seed,
  LEAD_SOURCES,
  LEAD_STATUSES,
  OWNERS,
} from "@/data/mock";
import type { Lead, LeadStatus } from "@/data/types";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const FIELDS: FieldConfig[] = [
  { key: "name", label: "Nama Lead", placeholder: "cth. Budi Santoso" },
  { key: "company", label: "Perusahaan", placeholder: "cth. PT Sinar Logistik" },
  { key: "email", label: "Email", type: "email", placeholder: "nama@perusahaan.co.id" },
  { key: "phone", label: "No. HP", placeholder: "0812-xxxx-xxxx" },
  { key: "source", label: "Source", type: "select", options: LEAD_SOURCES },
  { key: "status", label: "Status", type: "select", options: LEAD_STATUSES },
  { key: "owner", label: "Owner", type: "select", options: OWNERS },
];

export function LeadsPage() {
  const [rows, setRows] = useState<Lead[]>(seed);
  const [selected, setSelected] = useState<Lead | null>(null);

  if (selected) {
    return (
      <RecordDetail
        onBack={() => setSelected(null)}
        title={selected.name}
        subtitle={selected.company}
        initials={initials(selected.name)}
        stages={LEAD_STATUSES}
        currentStage={selected.status}
        infoTitle="Lead Information"
        actions={
          <>
            <Button variant="outline" size="sm">
              Convert
            </Button>
            <Button size="sm">Edit</Button>
          </>
        }
        activities={allActivities.filter(
          (a) => a.relatedTo === selected.company
        )}
        fields={[
          { label: "Lead Owner", value: selected.owner },
          { label: "Lead Name", value: selected.name },
          { label: "Company", value: selected.company },
          { label: "Title", value: "—" },
          { label: "Email", value: selected.email },
          { label: "Phone", value: selected.phone },
          { label: "Mobile", value: selected.phone },
          { label: "Lead Source", value: selected.source },
          {
            label: "Lead Status",
            value: <StatusBadge status={selected.status} />,
          },
          { label: "Industry", value: "—" },
          { label: "Created", value: selected.createdAt },
        ]}
      />
    );
  }

  function create(v: Record<string, string>) {
    const lead: Lead = {
      id: `L-${Math.floor(1000 + Math.random() * 9000)}`,
      name: v.name || "Tanpa Nama",
      company: v.company || "-",
      email: v.email || "-",
      phone: v.phone || "-",
      source: v.source || "Web",
      status: (v.status as LeadStatus) || "New",
      owner: v.owner || OWNERS[0],
      estValue: 0,
      createdAt: "2026-07-13",
    };
    setRows((r) => [lead, ...r]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leads"
        subtitle="Kelola prospek & assignment per sales rep"
        action={<RecordFormDialog entity="Lead" fields={FIELDS} onCreate={create} />}
      />

      <Tabs defaultValue="pipeline">
        <TabsList>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
          <TabsTrigger value="list">List</TabsTrigger>
        </TabsList>

        {/* Kanban */}
        <TabsContent value="pipeline">
          <KanbanBoard
            columns={LEAD_STATUSES}
            items={rows}
            getColumn={(l) => l.status}
            renderCard={(l) => (
              <Card
                onClick={() => setSelected(l)}
                className="cursor-pointer p-3 shadow-sm transition-shadow hover:shadow hover:border-primary/40"
              >
                <div className="mb-1 flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {l.name}
                  </p>
                  <Badge variant="outline">{l.source}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{l.company}</p>
                <div className="mt-3 flex items-center justify-between">
                  <StatusBadge status={l.status} />
                  <span className="text-xs text-muted-foreground">
                    {l.owner.split(" ")[0]}
                  </span>
                </div>
              </Card>
            )}
          />
        </TabsContent>

        {/* List */}
        <TabsContent value="list">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">No.</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Perusahaan</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((l, i) => (
                  <TableRow
                    key={l.id}
                    onClick={() => setSelected(l)}
                    className="cursor-pointer"
                  >
                    <TableCell className="text-muted-foreground">
                      {i + 1}
                    </TableCell>
                    <TableCell className="font-medium">{l.name}</TableCell>
                    <TableCell>{l.company}</TableCell>
                    <TableCell>{l.source}</TableCell>
                    <TableCell>
                      <StatusBadge status={l.status} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {l.owner}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <RowActions
                        onDelete={() =>
                          setRows((r) => r.filter((x) => x.id !== l.id))
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
