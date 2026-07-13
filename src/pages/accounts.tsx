import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { RowActions } from "@/components/row-actions";
import {
  RecordFormDialog,
  type FieldConfig,
} from "@/components/record-form-dialog";
import { RecordDetail } from "@/components/record-detail";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { accounts as seed, OWNERS } from "@/data/mock";
import type { Account } from "@/data/types";

function initials(name: string) {
  return name
    .replace(/^(PT|CV|UD|Toko)\s+/i, "")
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const FIELDS: FieldConfig[] = [
  { key: "name", label: "Nama Account", full: true, placeholder: "cth. PT Sinar Logistik" },
  { key: "industry", label: "Industri", placeholder: "cth. Logistics" },
  { key: "type", label: "Tipe", type: "select", options: ["Customer", "Prospect"] },
  { key: "phone", label: "Telepon", placeholder: "021-xxxx-xxxx" },
  { key: "city", label: "Kota", placeholder: "cth. Jakarta" },
  { key: "owner", label: "Owner", type: "select", options: OWNERS },
];

export function AccountsPage() {
  const [rows, setRows] = useState<Account[]>(seed);
  const [selected, setSelected] = useState<Account | null>(null);

  if (selected) {
    return (
      <RecordDetail
        onBack={() => setSelected(null)}
        title={selected.name}
        subtitle={`${selected.industry} · ${selected.city}`}
        initials={initials(selected.name)}
        infoTitle="Account Information"
        actions={<Button size="sm">Edit</Button>}
        sections={["details", "feed", "history"]}
        fields={[
          { label: "Account Owner", value: selected.owner },
          { label: "Account Name", value: selected.name },
          { label: "Industry", value: selected.industry },
          { label: "Type", value: <StatusBadge status={selected.type} /> },
          { label: "Phone", value: selected.phone },
          { label: "City", value: selected.city },
          { label: "Contacts", value: String(selected.contacts) },
          { label: "Created", value: "—" },
        ]}
      />
    );
  }

  function create(v: Record<string, string>) {
    const a: Account = {
      id: `A-${Math.floor(2000 + Math.random() * 999)}`,
      name: v.name || "Account Baru",
      industry: v.industry || "-",
      type: (v.type as Account["type"]) || "Prospect",
      phone: v.phone || "-",
      city: v.city || "-",
      owner: v.owner || OWNERS[0],
      contacts: 0,
    };
    setRows((r) => [a, ...r]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Accounts"
        subtitle="Perusahaan pelanggan & prospek"
        action={
          <RecordFormDialog entity="Account" fields={FIELDS} onCreate={create} />
        }
      />
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>Nama Account</TableHead>
              <TableHead>Industri</TableHead>
              <TableHead>Tipe</TableHead>
              <TableHead>Kota</TableHead>
              <TableHead>Contacts</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((a, i) => (
              <TableRow
                key={a.id}
                onClick={() => setSelected(a)}
                className="cursor-pointer"
              >
                <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                <TableCell className="font-medium">{a.name}</TableCell>
                <TableCell>{a.industry}</TableCell>
                <TableCell>
                  <StatusBadge status={a.type} />
                </TableCell>
                <TableCell className="text-muted-foreground">{a.city}</TableCell>
                <TableCell className="text-muted-foreground">
                  {a.contacts}
                </TableCell>
                <TableCell className="text-muted-foreground">{a.owner}</TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <RowActions
                    onDelete={() =>
                      setRows((r) => r.filter((x) => x.id !== a.id))
                    }
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
