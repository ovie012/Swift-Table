/**
 * DataTable component.
 * High-performance virtualized data table with:
 * - TanStack Virtual for row windowing
 * - Sticky headers
 * - Column resizing
 * - Controlled/uncontrolled sort and pagination
 * - Server-side data fetching
 * - CSV export
 *
 * Generic over row type T for type-safe column definitions.
 */

import React, { useRef, useMemo, useCallback } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import type {
  ColumnDef,
  SortState,
  PaginationState,
  PaginatedResponse,
  TableFetchParams,
} from "@/types/table.types";
import { useTableLogic } from "@/hooks/useTableLogic";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import Pagination from "./Pagination";
import ExportButton from "./ExportButton";
import { Loader2 } from "lucide-react";

interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  fetchData: (params: TableFetchParams) => Promise<PaginatedResponse<T>>;
  fetchAllData?: () => Promise<T[]>;

  /** Pass to make sorting controlled */
  sort?: SortState | null;
  onSortChange?: (sort: SortState | null) => void;

  /** Pass to make pagination controlled */
  pagination?: PaginationState;
  onPaginationChange?: (pagination: PaginationState) => void;

  /** Initial page size for uncontrolled mode */
  initialPageSize?: number;

  /** Estimated row height for virtualizer */
  rowHeight?: number;

  /** Height of the scrollable area */
  height?: number | string;
}

function DataTable<T>({
  columns,
  fetchData,
  fetchAllData,
  sort: controlledSort,
  onSortChange,
  pagination: controlledPagination,
  onPaginationChange,
  initialPageSize = 20,
  rowHeight = 40,
  height = 600,
}: DataTableProps<T>) {
  const {
    data,
    sort,
    pagination,
    totalPages,
    isLoading,
    error,
    columnWidths,
    handleSort,
    handlePageChange,
    handlePageSizeChange,
    setColumnWidth,
  } = useTableLogic({
    columns,
    fetchData,
    sort: controlledSort,
    onSortChange,
    pagination: controlledPagination,
    onPaginationChange,
    initialPageSize,
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Virtualizer for row windowing -- only renders visible rows
  const virtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => scrollContainerRef.current,
    estimateSize: () => rowHeight,
    overscan: 5,
  });

  // Total width for horizontal scroll support
  const totalWidth = useMemo(
    () =>
      columns.reduce(
        (sum, col) => sum + (columnWidths[col.id] ?? col.width ?? 150),
        0
      ),
    [columns, columnWidths]
  );

  const handleResize = useCallback(
    (columnId: string, width: number) => {
      setColumnWidth(columnId, width);
    },
    [setColumnWidth]
  );

  return (
    <div className="flex flex-col bg-card border border-border rounded-lg overflow-hidden shadow-sm">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-border bg-muted/50">
        <h2 className="text-sm font-semibold text-foreground">
          {pagination.totalCount.toLocaleString()} records
        </h2>
        <ExportButton
          currentData={data}
          columns={columns}
          fetchAllData={fetchAllData}
        />
      </div>

      {/* Error state */}
      {error && (
        <div className="px-4 py-3 bg-destructive/10 text-destructive text-sm border-b border-border">
          {error}
        </div>
      )}

      {/* Table area with horizontal scroll */}
      <div className="relative">
        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-card/70 z-30 flex items-center justify-center">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
          </div>
        )}

        <div
          ref={scrollContainerRef}
          className="overflow-auto"
          style={{ height }}
          role="table"
          aria-rowcount={pagination.totalCount}
        >
          <div style={{ minWidth: totalWidth }}>
            {/* Sticky header */}
            <TableHeader
              columns={columns}
              columnWidths={columnWidths}
              sort={sort}
              onSort={handleSort}
              onResize={handleResize}
            />

            {/* Virtualized rows */}
            <div
              role="rowgroup"
              style={{
                height: virtualizer.getTotalSize(),
                position: "relative",
              }}
            >
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const row = data[virtualRow.index];
                if (!row) return null;
                return (
                  <TableRow
                    key={virtualRow.index}
                    row={row}
                    columns={columns}
                    columnWidths={columnWidths}
                    index={virtualRow.index}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: virtualRow.size,
                      transform: `translateY(${virtualRow.start}px)`,
                    }}
                  />
                );
              })}
            </div>

            {/* Empty state */}
            {!isLoading && data.length === 0 && (
              <div className="flex items-center justify-center py-12 text-muted-foreground text-sm">
                No data available.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
      <Pagination
        page={pagination.page}
        pageSize={pagination.pageSize}
        totalCount={pagination.totalCount}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
}

export default DataTable;
