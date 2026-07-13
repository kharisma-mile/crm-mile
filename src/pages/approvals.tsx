import { useState } from "react";
import { ChevronRight, Eye, Info } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { approvals as seed } from "@/data/mock";
import type { Approval } from "@/data/types";

function SourceBadge({ source }: { source: Approval["source"] }) {
  return source === "Lead" ? (
    <Badge variant="info">Lead</Badge>
  ) : (
    <Badge className="border-transparent bg-[#FCEEE8] text-[#E45C20]">
      Opportunity
    </Badge>
  );
}

function StageChange({ from, to }: { from: string; to: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
        {from}
      </span>
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
      <span className="rounded-md bg-accent px-2 py-0.5 text-xs font-semibold text-primary">
        {to}
      </span>
    </div>
  );
}

export function ApprovalsPage() {
  const [rows] = useState<Approval[]>(seed);
  const [detail, setDetail] = useState<Approval | null>(null);

  const pending = rows.filter((a) => a.status === "Pending").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Approvals"
        subtitle={`Pengajuan perubahan status/pipeline — diproses di Salesforce (read-only) · ${pending} menunggu`}
      />

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Terkait</TableHead>
              <TableHead>Perubahan Pipeline</TableHead>
              <TableHead>Diajukan Oleh</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Detail</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((a, i) => (
              <TableRow key={a.id}>
                <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                <TableCell>
                  <SourceBadge source={a.source} />
                </TableCell>
                <TableCell className="font-medium">{a.relatedTo}</TableCell>
                <TableCell>
                  <StageChange from={a.fromStage} to={a.toStage} />
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {a.requestedBy}
                </TableCell>
                <TableCell className="text-muted-foreground">{a.date}</TableCell>
                <TableCell>
                  <StatusBadge status={a.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDetail(a)}
                  >
                    <Eye /> Lihat Detail
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Detail dialog (read-only) */}
      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detail Pengajuan</DialogTitle>
          </DialogHeader>
          {detail && (
            <div className="space-y-4 px-4 pb-2">
              <div className="grid grid-cols-2 gap-4">
                <Field label="ID Pengajuan" value={detail.id} />
                <Field
                  label="Source"
                  value={<SourceBadge source={detail.source} />}
                />
                <Field
                  label="Terkait"
                  value={detail.relatedTo}
                  full
                />
                <Field label="Diajukan Oleh" value={detail.requestedBy} />
                <Field label="Tanggal" value={detail.date} />
                <Field
                  label="Status"
                  value={<StatusBadge status={detail.status} />}
                />
              </div>

              <Separator />

              <div>
                <p className="mb-2 text-sm font-semibold text-foreground">
                  Perubahan{" "}
                  {detail.source === "Lead" ? "Status Lead" : "Stage Opportunity"}
                </p>
                <div className="flex items-center gap-3 rounded-md border border-border p-3">
                  <div className="flex-1 text-center">
                    <p className="text-xs text-muted-foreground">Dari</p>
                    <p className="mt-1 rounded-md bg-muted px-2 py-1 text-sm font-medium text-muted-foreground">
                      {detail.fromStage}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-primary" />
                  <div className="flex-1 text-center">
                    <p className="text-xs text-muted-foreground">Menjadi</p>
                    <p className="mt-1 rounded-md bg-accent px-2 py-1 text-sm font-semibold text-primary">
                      {detail.toStage}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-md bg-muted p-3 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  Persetujuan diproses di <b>Salesforce</b>. Halaman ini hanya
                  menampilkan status pengajuan (read-only); tidak ada aksi
                  approve/reject di sini.
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({
  label,
  value,
  full,
}: {
  label: string;
  value: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="mt-0.5 text-sm font-medium text-foreground">{value}</div>
    </div>
  );
}
