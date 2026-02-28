/**
 * TableRow component.
 * Renders a single data row. Memoized for virtualization performance.
 * Uses stable row key via virtualRow index.
 */

import React from "react";
import type { ColumnDef } from "@/types/table.types";
import TableCell from "./TableCell";

interface TableRowProps<T> {
  row: T;
  columns: ColumnDef<T>[];
  columnWidths: Record<string, number>;
  index: number;
  style: React.CSSProperties;
}

function TableRowInner<T>({
  row,
  columns,
  columnWidths,
  index,
  style,
}: TableRowProps<T>) {
  const isStriped = index % 2 === 1;

  return (
    <div
      role="row"
      className={`flex border-b border-table-border transition-colors duration-100 ${
        isStriped ? "bg-table-row-stripe" : "bg-card"
      } hover:bg-table-row-hover`}
      style={style}
    >
      {columns.map((col) => {
        const width = columnWidths[col.id] ?? 150;
        const value = row[col.accessor];
        return (
          <TableCell key={col.id} width={width}>
            {col.renderCell ? col.renderCell(value, row) : String(value ?? "")}
          </TableCell>
        );
      })}
    </div>
  );
}

const TableRow = React.memo(TableRowInner) as typeof TableRowInner;

export default TableRow;
