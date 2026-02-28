/**
 * useTableLogic hook.
 * Manages the controlled vs uncontrolled pattern for DataTable.
 *
 * If controlled props (sort, pagination) are passed, they take precedence.
 * Otherwise, internal Zustand store values are used as defaults.
 *
 * Also handles data fetching and coordinates store updates.
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { useTableStore } from "@/store/tableStore";
import type {
  ColumnDef,
  SortState,
  PaginationState,
  SortDirection,
  PaginatedResponse,
  TableFetchParams,
} from "@/types/table.types";

interface UseTableLogicOptions<T> {
  columns: ColumnDef<T>[];
  fetchData: (params: TableFetchParams) => Promise<PaginatedResponse<T>>;

  // Controlled props -- if provided, override internal store
  sort?: SortState | null;
  onSortChange?: (sort: SortState | null) => void;
  pagination?: PaginationState;
  onPaginationChange?: (pagination: PaginationState) => void;

  initialPageSize?: number;
}

export function useTableLogic<T>({
  columns,
  fetchData,
  sort: controlledSort,
  onSortChange,
  pagination: controlledPagination,
  onPaginationChange,
  initialPageSize = 20,
}: UseTableLogicOptions<T>) {
  const store = useTableStore();
  const [data, setData] = useState<T[]>([]);

  // Resolve controlled vs uncontrolled sort
  const isControlledSort = controlledSort !== undefined;
  const currentSort: SortState | null = isControlledSort
    ? controlledSort
    : store.sortBy
    ? { columnId: store.sortBy, direction: store.sortDirection }
    : null;

  // Resolve controlled vs uncontrolled pagination
  const isControlledPagination = controlledPagination !== undefined;
  const currentPagination: PaginationState = isControlledPagination
    ? controlledPagination
    : { page: store.page, pageSize: store.pageSize, totalCount: store.totalCount };

  // Initialize page size
  useEffect(() => {
    if (!isControlledPagination) {
      store.setPageSize(initialPageSize);
    }
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch data when sort or pagination changes
  useEffect(() => {
    let cancelled = false;
    store.setLoading(true);
    store.setError(null);

    const params: TableFetchParams = {
      page: currentPagination.page,
      pageSize: currentPagination.pageSize,
      sortBy: currentSort?.columnId,
      sortDirection: currentSort?.direction,
    };

    fetchData(params)
      .then((response) => {
        if (cancelled) return;
        setData(response.data);
        // Always sync totalCount to store for components that read it
        store.setTotalCount(response.totalCount);
        if (isControlledPagination && onPaginationChange) {
          onPaginationChange({
            ...currentPagination,
            totalCount: response.totalCount,
          });
        }
      })
      .catch((err) => {
        if (cancelled) return;
        store.setError(err instanceof Error ? err.message : "Fetch failed");
      })
      .finally(() => {
        if (!cancelled) store.setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    currentPagination.page,
    currentPagination.pageSize,
    currentSort?.columnId,
    currentSort?.direction,
  ]);

  // Sort handler with controlled/uncontrolled support
  const handleSort = useCallback(
    (columnId: string) => {
      const col = columns.find((c) => c.id === columnId);
      if (!col?.sortable) return;

      let newSort: SortState | null;
      if (currentSort?.columnId === columnId) {
        if (currentSort.direction === "asc") {
          newSort = { columnId, direction: "desc" };
        } else {
          // Third click clears sort
          newSort = null;
        }
      } else {
        newSort = { columnId, direction: "asc" };
      }

      if (isControlledSort && onSortChange) {
        onSortChange(newSort);
      } else {
        if (newSort) {
          store.setSort(newSort.columnId, newSort.direction);
        } else {
          store.clearSort();
        }
      }
    },
    [columns, currentSort, isControlledSort, onSortChange, store]
  );

  // Pagination handlers
  const handlePageChange = useCallback(
    (page: number) => {
      if (isControlledPagination && onPaginationChange) {
        onPaginationChange({ ...currentPagination, page });
      } else {
        store.setPage(page);
      }
    },
    [isControlledPagination, onPaginationChange, currentPagination, store]
  );

  const handlePageSizeChange = useCallback(
    (pageSize: number) => {
      if (isControlledPagination && onPaginationChange) {
        onPaginationChange({ ...currentPagination, pageSize, page: 1 });
      } else {
        store.setPageSize(pageSize);
      }
    },
    [isControlledPagination, onPaginationChange, currentPagination, store]
  );

  // Column width resolver: merge defaults with stored widths
  const resolvedColumnWidths = useMemo(() => {
    const widths: Record<string, number> = {};
    columns.forEach((col) => {
      widths[col.id] = store.columnWidths[col.id] ?? col.width ?? 150;
    });
    return widths;
  }, [columns, store.columnWidths]);

  const totalPages = Math.ceil(
    currentPagination.totalCount / currentPagination.pageSize
  );

  return {
    data,
    sort: currentSort,
    pagination: currentPagination,
    totalPages,
    isLoading: store.isLoading,
    error: store.error,
    columnWidths: resolvedColumnWidths,
    handleSort,
    handlePageChange,
    handlePageSizeChange,
    setColumnWidth: store.setColumnWidth,
  };
}
