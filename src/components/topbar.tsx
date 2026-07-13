import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border bg-background px-6">
      <div className="relative w-full max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Cari lead, account, contact..."
          className="pl-9"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="relative flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
        </button>
        <div className="flex items-center gap-2.5">
          <Avatar>
            <AvatarFallback>AP</AvatarFallback>
          </Avatar>
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold text-foreground">
              Andi Pratama
            </p>
            <p className="text-xs text-muted-foreground">Sales Rep</p>
          </div>
        </div>
      </div>
    </header>
  );
}
