/**
 * Pagination component.
 * Responsive: compact on mobile, full controls on desktop.
 * Supports page size selection via CustomDropdown.
 */

import React, { useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import CustomDropdown from "./CustomDropdown";

interface PaginationProps {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const PAGE_SIZE_OPTIONS = [
  { label: "10", value: 10 },
  { label: "20", value: 20 },
  { label: "50", value: 50 },
  { label: "100", value: 100 },
];

const Pagination: React.FC<PaginationProps> = React.memo(
  ({ page, pageSize, totalCount, totalPages, onPageChange, onPageSizeChange }) => {
    // Generate visible page numbers with ellipsis logic
    const pageNumbers = useMemo(() => {
      const pages: (number | "ellipsis")[] = [];
      const maxVisible = 5;

      if (totalPages <= maxVisible + 2) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        if (page > 3) pages.push("ellipsis");
        const start = Math.max(2, page - 1);
        const end = Math.min(totalPages - 1, page + 1);
        for (let i = start; i <= end; i++) pages.push(i);
        if (page < totalPages - 2) pages.push("ellipsis");
        pages.push(totalPages);
      }
      return pages;
    }, [page, totalPages]);

    const startRow = (page - 1) * pageSize + 1;
    const endRow = Math.min(page * pageSize, totalCount);

    return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-3 py-3 border-t border-border">
        {/* Row count info */}
        <div className="text-xs text-muted-foreground order-2 sm:order-1">
          {startRow}-{endRow} of {totalCount.toLocaleString()} rows
        </div>

        {/* Page navigation */}
        <div className="flex items-center gap-1 order-1 sm:order-2">
          <NavButton
            onClick={() => onPageChange(1)}
            disabled={page <= 1}
            label="First page"
          >
            <ChevronsLeft className="w-4 h-4" />
          </NavButton>
          <NavButton
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </NavButton>

          {/* Page numbers -- hidden on mobile */}
          <div className="hidden md:flex items-center gap-0.5">
            {pageNumbers.map((p, i) =>
              p === "ellipsis" ? (
                <span
                  key={`ellipsis-${i}`}
                  className="px-1.5 text-muted-foreground text-sm"
                >
                  ...
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => onPageChange(p)}
                  className={`w-8 h-8 text-sm rounded-md transition-colors duration-150
                    focus:outline-none focus:ring-2 focus:ring-ring
                    ${
                      p === page
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-foreground hover:bg-accent"
                    }`}
                >
                  {p}
                </button>
              )
            )}
          </div>

          {/* Mobile page indicator */}
          <span className="md:hidden text-sm text-muted-foreground px-2">
            {page} / {totalPages}
          </span>

          <NavButton
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </NavButton>
          <NavButton
            onClick={() => onPageChange(totalPages)}
            disabled={page >= totalPages}
            label="Last page"
          >
            <ChevronsRight className="w-4 h-4" />
          </NavButton>
        </div>

        {/* Page size selector */}
        <div className="order-3">
          <CustomDropdown
            label="Rows:"
            options={PAGE_SIZE_OPTIONS}
            value={pageSize}
            onChange={(v) => onPageSizeChange(Number(v))}
          />
        </div>
      </div>
    );
  }
);

Pagination.displayName = "Pagination";

/** Small nav button helper */
function NavButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="w-8 h-8 flex items-center justify-center rounded-md
        text-foreground hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-ring
        transition-colors duration-150"
    >
      {children}
    </button>
  );
}

export default Pagination;
