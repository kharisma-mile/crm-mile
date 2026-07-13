import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  CalendarCheck,
  ChevronRight,
  Clock,
  FileText,
  History as HistoryIcon,
  MessageSquare,
  Send,
  type LucideIcon,
} from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { sampleFeed, sampleHistory } from "@/data/mock";
import type { Activity, FeedItem } from "@/data/types";

export interface DetailField {
  label: string;
  value: ReactNode;
}

interface RecordDetailProps {
  onBack: () => void;
  title: string;
  subtitle: string;
  initials: string;
  stages?: readonly string[];
  currentStage?: string;
  infoTitle: string;
  fields: DetailField[];
  actions?: ReactNode;
  activities?: Activity[];
  /** which left-nav sections to show; defaults to all four */
  sections?: Section[];
  lastUpdate?: string;
}

type Section = "details" | "activity" | "feed" | "history";

const NAV: { key: Section; label: string; icon: LucideIcon }[] = [
  { key: "details", label: "Details", icon: FileText },
  { key: "activity", label: "Activity", icon: CalendarCheck },
  { key: "feed", label: "Feed / Chatter", icon: MessageSquare },
  { key: "history", label: "History", icon: HistoryIcon },
];

function PipelineStepper({
  stages,
  current,
}: {
  stages: readonly string[];
  current: string;
}) {
  const currentIdx = stages.indexOf(current);
  return (
    <div className="flex items-center gap-1 overflow-x-auto mile-scroll pb-1">
      {stages.map((s, i) => {
        const done = i < currentIdx;
        const active = i === currentIdx;
        return (
          <div key={s} className="flex items-center">
            <div
              className={cn(
                "whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium",
                active && "bg-primary text-primary-foreground",
                done && "bg-accent text-accent-foreground",
                !active && !done && "bg-muted text-muted-foreground"
              )}
            >
              {s}
            </div>
            {i < stages.length - 1 && (
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            )}
          </div>
        );
      })}
    </div>
  );
}

function InfoGrid({ fields }: { fields: DetailField[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
      {fields.map((f, i) => (
        <div key={i} className="flex items-start gap-3">
          <span className="w-32 shrink-0 text-sm text-muted-foreground">
            {f.label}
          </span>
          <span className="text-sm font-medium text-foreground">
            {f.value || "—"}
          </span>
        </div>
      ))}
    </div>
  );
}

function ActivityList({ items }: { items: Activity[] }) {
  if (items.length === 0)
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        Belum ada aktivitas untuk record ini.
      </p>
    );
  return (
    <div className="divide-y divide-border">
      {items.map((a) => (
        <div key={a.id} className="flex items-center gap-3 py-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent">
            <CalendarCheck className="h-4 w-4 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {a.subject}
            </p>
            <p className="text-xs text-muted-foreground">
              {a.type} · {a.date} · {a.owner}
            </p>
          </div>
          <StatusBadge status={a.status} />
        </div>
      ))}
    </div>
  );
}

function FeedList() {
  const [feed, setFeed] = useState<FeedItem[]>(sampleFeed);
  const [draft, setDraft] = useState("");
  function post() {
    if (!draft.trim()) return;
    setFeed((f) => [
      { id: `f${Date.now()}`, author: "Andi Pratama", text: draft, time: "baru saja" },
      ...f,
    ]);
    setDraft("");
  }
  return (
    <div className="space-y-4">
      <div className="rounded-md border border-border p-3">
        <Textarea
          placeholder="Tulis catatan atau mention rekan tim..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="min-h-[64px] border-0 p-0 shadow-none focus-visible:ring-0"
        />
        <div className="flex justify-end">
          <Button size="sm" onClick={post}>
            <Send /> Post
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        {feed.map((f) => (
          <div key={f.id} className="flex gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback>
                {f.author
                  .split(" ")
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">
                  {f.author}
                </span>
                <span className="text-xs text-muted-foreground">{f.time}</span>
              </div>
              <p className="mt-0.5 text-sm text-foreground">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HistoryList() {
  return (
    <div className="relative space-y-5 pl-5">
      <span className="absolute left-[6px] top-1 h-[calc(100%-8px)] w-px bg-border" />
      {sampleHistory.map((h) => (
        <div key={h.id} className="relative">
          <span className="absolute -left-[15px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-background" />
          <p className="text-sm font-medium text-foreground">{h.action}</p>
          <p className="text-xs text-muted-foreground">
            {h.by} · {h.time}
          </p>
        </div>
      ))}
    </div>
  );
}

export function RecordDetail({
  onBack,
  title,
  subtitle,
  initials,
  stages,
  currentStage,
  infoTitle,
  fields,
  actions,
  activities = [],
  sections = ["details", "activity", "feed", "history"],
  lastUpdate = "7 hari lalu",
}: RecordDetailProps) {
  const [section, setSection] = useState<Section>("details");
  const navItems = NAV.filter((n) => sections.includes(n.key));

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Avatar className="h-11 w-11">
          <AvatarFallback className="text-sm">{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <h1 className="text-lg font-bold text-foreground">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">{actions}</div>
      </div>

      {/* Pipeline (optional — Lead/Opportunity only) */}
      {stages && currentStage && (
        <Card className="p-3">
          <PipelineStepper stages={stages} current={currentStage} />
        </Card>
      )}

      {/* Body: left nav + main panel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[220px_1fr]">
        {/* Left nav */}
        <Card className="h-fit p-2">
          {navItems.map((n) => {
            const Icon = n.icon;
            const isActive = section === n.key;
            return (
              <button
                key={n.key}
                onClick={() => setSection(n.key)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-foreground hover:bg-muted"
                )}
              >
                <Icon
                  className={cn(
                    "h-[18px] w-[18px]",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                />
                {n.label}
              </button>
            );
          })}
        </Card>

        {/* Main panel */}
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">
              {section === "details" && infoTitle}
              {section === "activity" && "Activities"}
              {section === "feed" && "Feed / Chatter"}
              {section === "history" && "History"}
            </h2>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Last update: {lastUpdate}
            </span>
          </div>
          <Separator className="mb-5" />
          {section === "details" && <InfoGrid fields={fields} />}
          {section === "activity" && <ActivityList items={activities} />}
          {section === "feed" && <FeedList />}
          {section === "history" && <HistoryList />}
        </Card>
      </div>
    </div>
  );
}
