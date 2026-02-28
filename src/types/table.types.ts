/**
 * Table type definitions.
 * Generic types allow DataTable to work with any row shape.
 */

/** Sort direction for column sorting */
export type SortDirection = "asc" | "desc";

/** Column definition for the data table */
export interface ColumnDef<T> {
  /** Unique column identifier */
  id: string;
  /** Display header text */
  header: string;
  /** Key in the row data to access the cell value */
  accessor: keyof T;
  /** Whether this column supports sorting */
  sortable?: boolean;
  /** Default width in pixels */
  width?: number;
  /** Minimum width in pixels */
  minWidth?: number;
  /** Optional cell renderer for custom formatting */
  renderCell?: (value: T[keyof T], row: T) => React.ReactNode;
}

/** Current sort state */
export interface SortState {
  columnId: string;
  direction: SortDirection;
}

/** Pagination state */
export interface PaginationState {
  page: number;
  pageSize: number;
  totalCount: number;
}

/** API response shape for paginated data */
export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

/** API request params for fetching table data */
export interface TableFetchParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortDirection?: SortDirection;
}

/** Table store state shape */
export interface TableStoreState {
  page: number;
  pageSize: number;
  totalCount: number;
  sortBy: string | null;
  sortDirection: SortDirection;
  columnWidths: Record<string, number>;
  isLoading: boolean;
  error: string | null;

  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  setTotalCount: (count: number) => void;
  setSort: (columnId: string, direction: SortDirection) => void;
  clearSort: () => void;
  setColumnWidth: (columnId: string, width: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}
