import { create } from "zustand";
import type { TableStoreState, SortDirection } from "@/types/table.types";

/**
 * Zustand store for table state.
 * Serves as the default (uncontrolled) state source.
 * When controlled props are passed to DataTable, they override these values.
 */

const initialState = {
  page: 1,
  pageSize: 20,
  totalCount: 0,
  sortBy: null as string | null,
  sortDirection: "asc" as SortDirection,
  columnWidths: {} as Record<string, number>,
  isLoading: false,
  error: null as string | null,
};

export const useTableStore = create<TableStoreState>((set) => ({
  ...initialState,

  setPage: (page: number) => set({ page }),

  setPageSize: (size: number) => set({ pageSize: size, page: 1 }),

  setTotalCount: (count: number) => set({ totalCount: count }),

  setSort: (columnId: string, direction: SortDirection) =>
    set({ sortBy: columnId, sortDirection: direction }),

  clearSort: () => set({ sortBy: null, sortDirection: "asc" }),

  setColumnWidth: (columnId: string, width: number) =>
    set((state) => ({
      columnWidths: { ...state.columnWidths, [columnId]: width },
    })),

  setLoading: (loading: boolean) => set({ isLoading: loading }),

  setError: (error: string | null) => set({ error }),

  reset: () => set(initialState),
}));
