/**
 * Table API service.
 * Provides a mock API that simulates server-side pagination and sorting.
 * Replace the mock implementation with real API calls when ready.
 */

import type {
  PaginatedResponse,
  TableFetchParams,
  SortDirection,
} from "@/types/table.types";

/** Mock data row type for demonstration */
export interface MockRow {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  salary: number;
  startDate: string;
  status: string;
  location: string;
  performance: number;
}

const DEPARTMENTS = [
  "Engineering",
  "Marketing",
  "Sales",
  "HR",
  "Finance",
  "Operations",
  "Legal",
  "Design",
];
const ROLES = [
  "Engineer",
  "Manager",
  "Director",
  "Analyst",
  "Coordinator",
  "Specialist",
  "Lead",
  "VP",
];
const STATUSES = ["Active", "On Leave", "Probation", "Inactive"];
const LOCATIONS = [
  "New York",
  "San Francisco",
  "London",
  "Berlin",
  "Tokyo",
  "Toronto",
  "Sydney",
  "Singapore",
];
const FIRST_NAMES = [
  "James",
  "Mary",
  "Robert",
  "Patricia",
  "John",
  "Jennifer",
  "Michael",
  "Linda",
  "David",
  "Elizabeth",
  "William",
  "Barbara",
  "Richard",
  "Susan",
  "Joseph",
  "Jessica",
  "Thomas",
  "Sarah",
  "Christopher",
  "Karen",
];
const LAST_NAMES = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Gonzalez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
  "Jackson",
  "Martin",
];

/** Seeded random for deterministic data generation */
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function pick<T>(arr: T[], seed: number): T {
  return arr[Math.floor(seededRandom(seed) * arr.length)];
}

/** Generate deterministic mock dataset */
function generateMockData(count: number): MockRow[] {
  const rows: MockRow[] = [];
  for (let i = 0; i < count; i++) {
    const first = pick(FIRST_NAMES, i * 7 + 1);
    const last = pick(LAST_NAMES, i * 7 + 2);
    rows.push({
      id: i + 1,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}@company.com`,
      role: pick(ROLES, i * 7 + 3),
      department: pick(DEPARTMENTS, i * 7 + 4),
      salary: 40000 + Math.floor(seededRandom(i * 7 + 5) * 160000),
      startDate: `${2018 + Math.floor(seededRandom(i * 7 + 6) * 7)}-${String(
        1 + Math.floor(seededRandom(i * 7 + 7) * 12)
      ).padStart(2, "0")}-${String(
        1 + Math.floor(seededRandom(i * 7 + 8) * 28)
      ).padStart(2, "0")}`,
      status: pick(STATUSES, i * 7 + 9),
      location: pick(LOCATIONS, i * 7 + 10),
      performance: Math.round(seededRandom(i * 7 + 11) * 50 + 50),
    });
  }
  return rows;
}

const TOTAL_ROWS = 10000;
let cachedData: MockRow[] | null = null;

function getMockData(): MockRow[] {
  if (!cachedData) {
    cachedData = generateMockData(TOTAL_ROWS);
  }
  return cachedData;
}

/**
 * Compare function for sorting mock data by any column.
 */
function compareValues(
  a: MockRow,
  b: MockRow,
  key: string,
  direction: SortDirection
): number {
  const aVal = a[key as keyof MockRow];
  const bVal = b[key as keyof MockRow];

  let result = 0;
  if (typeof aVal === "number" && typeof bVal === "number") {
    result = aVal - bVal;
  } else {
    result = String(aVal).localeCompare(String(bVal));
  }

  return direction === "desc" ? -result : result;
}

/**
 * Simulated API call with network delay.
 * Supports server-side sorting and pagination.
 */
export async function fetchTableData(
  params: TableFetchParams
): Promise<PaginatedResponse<MockRow>> {
  // Simulate network latency (150-400ms)
  await new Promise((resolve) =>
    setTimeout(resolve, 150 + Math.random() * 250)
  );

  let data = [...getMockData()];

  // Server-side sorting
  if (params.sortBy) {
    data.sort((a, b) =>
      compareValues(a, b, params.sortBy!, params.sortDirection || "asc")
    );
  }

  const totalCount = data.length;
  const start = (params.page - 1) * params.pageSize;
  const end = start + params.pageSize;
  const pageData = data.slice(start, end);

  return {
    data: pageData,
    totalCount,
    page: params.page,
    pageSize: params.pageSize,
  };
}

/**
 * Fetch all rows for CSV export (no pagination).
 */
export async function fetchAllData(
  sortBy?: string,
  sortDirection?: SortDirection
): Promise<MockRow[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  let data = [...getMockData()];
  if (sortBy) {
    data.sort((a, b) =>
      compareValues(a, b, sortBy, sortDirection || "asc")
    );
  }
  return data;
}
