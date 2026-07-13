import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface FieldConfig {
  key: string;
  label: string;
  type?: "text" | "email" | "number" | "select" | "textarea";
  options?: readonly string[];
  placeholder?: string;
  full?: boolean;
}

interface Props {
  entity: string; // e.g. "Lead"
  fields: FieldConfig[];
  onCreate: (values: Record<string, string>) => void;
}

export function RecordFormDialog({ entity, fields, onCreate }: Props) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  const set = (k: string, v: string) =>
    setValues((prev) => ({ ...prev, [k]: v }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onCreate(values);
    setValues({});
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus /> Buat {entity}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Buat {entity}</DialogTitle>
          <DialogDescription>
            Lengkapi data di bawah untuk menambah {entity.toLowerCase()} baru.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit}>
          <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div
                key={f.key}
                className={`flex flex-col gap-1.5 ${
                  f.full || f.type === "textarea" ? "sm:col-span-2" : ""
                }`}
              >
                <Label htmlFor={f.key}>{f.label}</Label>
                {f.type === "select" ? (
                  <Select
                    value={values[f.key] ?? ""}
                    onValueChange={(v) => set(f.key, v)}
                  >
                    <SelectTrigger id={f.key}>
                      <SelectValue placeholder={f.placeholder ?? "Pilih..."} />
                    </SelectTrigger>
                    <SelectContent>
                      {f.options?.map((o) => (
                        <SelectItem key={o} value={o}>
                          {o}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : f.type === "textarea" ? (
                  <Textarea
                    id={f.key}
                    placeholder={f.placeholder}
                    value={values[f.key] ?? ""}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                ) : (
                  <Input
                    id={f.key}
                    type={f.type ?? "text"}
                    placeholder={f.placeholder}
                    value={values[f.key] ?? ""}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setOpen(false)}
            >
              Batal
            </Button>
            <Button type="submit">Simpan</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
