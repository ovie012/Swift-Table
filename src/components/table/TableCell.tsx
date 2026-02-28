/**
 * TableCell component.
 * Renders a single cell with proper sizing and overflow handling.
 * Memoized to prevent unnecessary re-renders during virtualization.
 */

import React from "react";

interface TableCellProps {
  width: number;
  children: React.ReactNode;
}

const TableCell: React.FC<TableCellProps> = React.memo(({ width, children }) => (
  <div
    role="cell"
    className="flex-shrink-0 px-3 py-2.5 text-sm text-foreground truncate border-r border-table-border"
    style={{ width, minWidth: width }}
  >
    {children}
  </div>
));

TableCell.displayName = "TableCell";

export default TableCell;
