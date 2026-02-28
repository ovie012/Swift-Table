/**
 * ExportButton component.
 * Exports current page data or entire dataset to CSV.
 */

import React, { useCallback, useState } from "react";
import { Download } from "lucide-react";
import type { ColumnDef } from "@/types/table.types";
import { generateCSV, downloadCSV } from "@/utils/csvExport";

interface ExportButtonProps<T> {
  currentData: T[];
  columns: ColumnDef<T>[];
  fetchAllData?: () => Promise<T[]>;
}

function ExportButtonInner<T>({
  currentData,
  columns,
  fetchAllData,
}: ExportButtonProps<T>) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportCurrentPage = useCallback(() => {
    const csv = generateCSV(currentData, columns);
    downloadCSV(csv, "table-export-page.csv");
  }, [currentData, columns]);

  const handleExportAll = useCallback(async () => {
    if (!fetchAllData) return;
    setIsExporting(true);
    try {
      const allData = await fetchAllData();
      const csv = generateCSV(allData, columns);
      downloadCSV(csv, "table-export-all.csv");
    } finally {
      setIsExporting(false);
    }
  }, [fetchAllData, columns]);

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleExportCurrentPage}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium
          bg-card border border-border rounded-md
          hover:border-primary hover:bg-accent
          focus:outline-none focus:ring-2 focus:ring-ring
          transition-colors duration-150"
      >
        <Download className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Export Page</span>
      </button>

      {fetchAllData && (
        <button
          type="button"
          onClick={handleExportAll}
          disabled={isExporting}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium
            bg-primary text-primary-foreground rounded-md
            hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed
            focus:outline-none focus:ring-2 focus:ring-ring
            transition-colors duration-150"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">
            {isExporting ? "Exporting..." : "Export All"}
          </span>
        </button>
      )}
    </div>
  );
}

const ExportButton = React.memo(ExportButtonInner) as typeof ExportButtonInner;

export default ExportButton;
