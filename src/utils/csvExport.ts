/**
 * CSV export utility.
 * Converts array of objects to CSV string and triggers browser download.
 * No external library needed -- straightforward string manipulation.
 */

import type { ColumnDef } from "@/types/table.types";

function escapeCSVValue(value: unknown): string {
  const str = String(value ?? "");
  // Wrap in quotes if the value contains commas, quotes, or newlines
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function generateCSV<T>(
  data: T[],
  columns: ColumnDef<T>[]
): string {
  const headers = columns.map((col) => escapeCSVValue(col.header));
  const rows = data.map((row) =>
    columns
      .map((col) => escapeCSVValue(row[col.accessor]))
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}

export function downloadCSV(csvContent: string, filename: string): void {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
