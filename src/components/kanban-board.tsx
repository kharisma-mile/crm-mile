import type { ReactNode } from "react";

interface KanbanProps<T> {
  columns: readonly string[];
  items: T[];
  getColumn: (item: T) => string;
  renderCard: (item: T) => ReactNode;
}

export function KanbanBoard<T>({
  columns,
  items,
  getColumn,
  renderCard,
}: KanbanProps<T>) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 mile-scroll">
      {columns.map((col) => {
        const colItems = items.filter((i) => getColumn(i) === col);
        return (
          <div key={col} className="flex w-[264px] shrink-0 flex-col">
            <div className="mb-2 flex items-center justify-between rounded-md bg-muted px-3 py-2">
              <span className="text-sm font-semibold text-foreground">
                {col}
              </span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-background px-1.5 text-xs font-semibold text-muted-foreground">
                {colItems.length}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {colItems.map((item, idx) => (
                <div key={idx}>{renderCard(item)}</div>
              ))}
              {colItems.length === 0 && (
                <div className="rounded-md border border-dashed border-border py-6 text-center text-xs text-muted-foreground">
                  Tidak ada data
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
