import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { RowActions } from "@/components/row-actions";
import {
  RecordFormDialog,
  type FieldConfig,
} from "@/components/record-form-dialog";
import { RecordDetail } from "@/components/record-detail";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { contacts as seed, OWNERS } from "@/data/mock";
import type { Contact } from "@/data/types";

const FIELDS: FieldConfig[] = [
  { key: "name", label: "Nama Contact", placeholder: "cth. Hendra Wijaya" },
  { key: "account", label: "Account", placeholder: "cth. PT Sinar Logistik" },
  { key: "title", label: "Jabatan", placeholder: "cth. Logistics Manager" },
  { key: "email", label: "Email", type: "email", placeholder: "nama@perusahaan.co.id" },
  { key: "phone", label: "No. HP", placeholder: "0812-xxxx-xxxx" },
  { key: "owner", label: "Owner", type: "select", options: OWNERS },
];

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function ContactsPage() {
  const [rows, setRows] = useState<Contact[]>(seed);
  const [selected, setSelected] = useState<Contact | null>(null);

  if (selected) {
    return (
      <RecordDetail
        onBack={() => setSelected(null)}
        title={selected.name}
        subtitle={`${selected.title} · ${selected.account}`}
        initials={initials(selected.name)}
        infoTitle="Contact Information"
        actions={<Button size="sm">Edit</Button>}
        sections={["details", "feed", "history"]}
        fields={[
          { label: "Contact Owner", value: selected.owner },
          { label: "Contact Name", value: selected.name },
          { label: "Account", value: selected.account },
          { label: "Title", value: selected.title },
          { label: "Email", value: selected.email },
          { label: "Phone", value: selected.phone },
        ]}
      />
    );
  }

  function create(v: Record<string, string>) {
    const c: Contact = {
      id: `C-${Math.floor(3000 + Math.random() * 999)}`,
      name: v.name || "Contact Baru",
      account: v.account || "-",
      title: v.title || "-",
      email: v.email || "-",
      phone: v.phone || "-",
      owner: v.owner || OWNERS[0],
    };
    setRows((r) => [c, ...r]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contacts"
        subtitle="Kontak person di setiap account"
        action={
          <RecordFormDialog entity="Contact" fields={FIELDS} onCreate={create} />
        }
      />
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>Account</TableHead>
              <TableHead>Jabatan</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((c, i) => (
              <TableRow
                key={c.id}
                onClick={() => setSelected(c)}
                className="cursor-pointer"
              >
                <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{initials(c.name)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{c.name}</span>
                  </div>
                </TableCell>
                <TableCell>{c.account}</TableCell>
                <TableCell className="text-muted-foreground">{c.title}</TableCell>
                <TableCell className="text-muted-foreground">{c.email}</TableCell>
                <TableCell className="text-muted-foreground">{c.owner}</TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <RowActions
                    onDelete={() =>
                      setRows((r) => r.filter((x) => x.id !== c.id))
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
