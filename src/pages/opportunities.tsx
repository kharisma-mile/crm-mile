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
  opportunities as seed,
  OPP_STAGES,
  OWNERS,
} from "@/data/mock";
import type { Opportunity, OpportunityStage } from "@/data/types";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const FIELDS: FieldConfig[] = [
  { key: "name", label: "Nama Opportunity", full: true, placeholder: "cth. Kontrak Pengiriman Reguler" },
  { key: "account", label: "Account", placeholder: "cth. PT Digital Retail" },
  { key: "stage", label: "Stage", type: "select", options: OPP_STAGES },
  { key: "probability", label: "Probability (%)", type: "number", placeholder: "0" },
  { key: "closeDate", label: "Close Date", placeholder: "2026-08-01" },
  { key: "owner", label: "Owner", type: "select", options: OWNERS },
];

export function OpportunitiesPage() {
  const [rows, setRows] = useState<Opportunity[]>(seed);
  const [selected, setSelected] = useState<Opportunity | null>(null);

  if (selected) {
    return (
      <RecordDetail
        onBack={() => setSelected(null)}
        title={selected.name}
        subtitle={selected.account}
        initials={initials(selected.name)}
        stages={OPP_STAGES}
        currentStage={selected.stage}
        infoTitle="Opportunity Information"
        actions={<Button size="sm">Edit</Button>}
        activities={allActivities.filter(
          (a) => a.relatedTo === selected.account
        )}
        fields={[
          { label: "Opportunity Owner", value: selected.owner },
          { label: "Opportunity Name", value: selected.name },
          { label: "Account", value: selected.account },
          {
            label: "Stage",
            value: <StatusBadge status={selected.stage} />,
          },
          { label: "Probability", value: `${selected.probability}%` },
          { label: "Close Date", value: selected.closeDate },
          { label: "Owner", value: selected.owner },
        ]}
      />
    );
  }

  function create(v: Record<string, string>) {
    const o: Opportunity = {
      id: `O-${Math.floor(4000 + Math.random() * 999)}`,
      name: v.name || "Opportunity Baru",
      account: v.account || "-",
      stage: (v.stage as OpportunityStage) || "Prospecting",
      amount: 0,
      probability: Number(v.probability) || 0,
      closeDate: v.closeDate || "2026-08-31",
      owner: v.owner || OWNERS[0],
    };
    setRows((r) => [o, ...r]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Opportunities"
        subtitle="Pipeline deal & tahapan penjualan"
        action={
          <RecordFormDialog
            entity="Opportunity"
            fields={FIELDS}
            onCreate={create}
          />
        }
      />

      <Tabs defaultValue="pipeline">
        <TabsList>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
          <TabsTrigger value="list">List</TabsTrigger>
        </TabsList>

        <TabsContent value="pipeline">
          <KanbanBoard
            columns={OPP_STAGES}
            items={rows}
            getColumn={(o) => o.stage}
            renderCard={(o) => (
              <Card
                onClick={() => setSelected(o)}
                className="cursor-pointer p-3 shadow-sm transition-shadow hover:shadow hover:border-primary/40"
              >
                <p className="text-sm font-semibold text-foreground">
                  {o.name}
                </p>
                <p className="text-xs text-muted-foreground">{o.account}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{o.owner.split(" ")[0]}</span>
                  <span className="font-medium text-primary">
                    {o.probability}%
                  </span>
                </div>
              </Card>
            )}
          />
        </TabsContent>

        <TabsContent value="list">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">No.</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Close Date</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((o, i) => (
                  <TableRow
                    key={o.id}
                    onClick={() => setSelected(o)}
                    className="cursor-pointer"
                  >
                    <TableCell className="text-muted-foreground">
                      {i + 1}
                    </TableCell>
                    <TableCell className="font-medium">{o.name}</TableCell>
                    <TableCell>{o.account}</TableCell>
                    <TableCell>
                      <StatusBadge status={o.stage} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {o.closeDate}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {o.owner}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <RowActions
                        onDelete={() =>
                          setRows((r) => r.filter((x) => x.id !== o.id))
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
