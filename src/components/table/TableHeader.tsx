/**
 * TableHeader component.
 * Renders the sticky header row with sort indicators and resize handles.
 */

import React from "react";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import type { ColumnDef, SortState } from "@/types/table.types";
import ColumnResizeHandle from "./ColumnResizeHandle";

interface TableHeaderProps<T> {
  columns: ColumnDef<T>[];
  columnWidths: Record<string, number>;
  sort: SortState | null;
  onSort: (columnId: string) => void;
  onResize: (columnId: string, width: number) => void;
}

function TableHeaderInner<T>({
  columns,
  columnWidths,
  sort,
  onSort,
  onResize,
}: TableHeaderProps<T>) {
  return (
    <div
      role="row"
      className="flex bg-table-header sticky top-0 z-20"
    >
      {columns.map((col) => {
        const width = columnWidths[col.id] ?? 150;
        const isSorted = sort?.columnId === col.id;
        const direction = isSorted ? sort.direction : null;

        return (
          <div
            key={col.id}
            role="columnheader"
            aria-sort={
              isSorted
                ? direction === "asc"
                  ? "ascending"
                  : "descending"
                : "none"
            }
            className="relative flex-shrink-0 flex items-center gap-1.5 px-3 py-2.5
              text-sm font-semibold text-table-header-foreground select-none
              border-r border-foreground/10"
            style={{ width, minWidth: width }}
            tabIndex={col.sortable ? 0 : undefined}
            onClick={() => col.sortable && onSort(col.id)}
            onKeyDown={(e) => {
              if (col.sortable && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onSort(col.id);
              }
            }}
          >
            <span className="truncate">{col.header}</span>
            {col.sortable && (
              <span className="flex-shrink-0 ml-auto">
                {direction === "asc" ? (
                  <ArrowUp className="w-3.5 h-3.5 text-primary" />
                ) : direction === "desc" ? (
                  <ArrowDown className="w-3.5 h-3.5 text-primary" />
                ) : (
                  <ArrowUpDown className="w-3.5 h-3.5 opacity-40" />
                )}
              </span>
            )}
            <ColumnResizeHandle
              columnId={col.id}
              currentWidth={width}
              minWidth={col.minWidth ?? 60}
              onResize={onResize}
            />
          </div>
        );
      })}
    </div>
  );
}

// Memoize the header to avoid re-render on every row scroll
const TableHeader = React.memo(TableHeaderInner) as typeof TableHeaderInner;

export default TableHeader;
