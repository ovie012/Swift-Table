/**
 * Index page.
 * Demonstrates the DataTable system with 10k mock employee records.
 * Uses uncontrolled mode (Zustand manages state internally).
 */

import { useMemo } from "react";
import DataTable from "@/components/table/DataTable";
import { fetchTableData, fetchAllData } from "@/services/tableApi";
import type { MockRow } from "@/services/tableApi";
import type { ColumnDef } from "@/types/table.types";
import styled from "styled-components";

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LogoCover = styled.div`
  width: 48px;
  height: 48px;
  margin-left: 1rem;
  border: 1px solid hsl(220, 14%, 88%);
  border-radius: 50%;
  overflow: hidden;
`;

const Logo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
`

/** Column definitions for the employee table */
const columns: ColumnDef<MockRow>[] = [
  { id: "id", header: "ID", accessor: "id", sortable: true, width: 70, minWidth: 50 },
  { id: "name", header: "Name", accessor: "name", sortable: true, width: 180 },
  { id: "email", header: "Email", accessor: "email", sortable: true, width: 250 },
  { id: "role", header: "Role", accessor: "role", sortable: true, width: 130 },
  { id: "department", header: "Department", accessor: "department", sortable: true, width: 130 },
  {
    id: "salary",
    header: "Salary",
    accessor: "salary",
    sortable: true,
    width: 110,
    renderCell: (value) => `$${Number(value).toLocaleString()}`,
  },
  { id: "startDate", header: "Start Date", accessor: "startDate", sortable: true, width: 120 },
  {
    id: "status",
    header: "Status",
    accessor: "status",
    sortable: true,
    width: 100,
    renderCell: (value) => {
      const status = String(value);
      const colorClass =
        status === "Active"
          ? "bg-primary/20 text-primary-foreground"
          : status === "On Leave"
          ? "bg-accent text-accent-foreground"
          : status === "Probation"
          ? "bg-secondary text-secondary-foreground"
          : "bg-muted text-muted-foreground";
      return (
        <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-md ${colorClass}`}>
          {status}
        </span>
      );
    },
  },
  { id: "location", header: "Location", accessor: "location", sortable: true, width: 120 },
  {
    id: "performance",
    header: "Perf.",
    accessor: "performance",
    sortable: true,
    width: 80,
    renderCell: (value) => `${value}%`,
  },
];

const Index = () => {
  // Memoize fetchAllData callback to avoid re-renders
  const handleFetchAll = useMemo(
    () => () => fetchAllData(),
    []
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <LogoContainer>
          <LogoCover>
            <Logo src="/logo.png" alt="Logo" />
          </LogoCover>
          <div className="max-w-screen-2xl py-4">
            <h1 className="text-lg font-bold text-foreground tracking-tight">
              Data Table System
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              10,000 employee records with virtualization, sorting, pagination, and CSV export.
            </p>
          </div>
        </LogoContainer>
      </header>

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <DataTable<MockRow>
          columns={columns}
          fetchData={fetchTableData}
          fetchAllData={handleFetchAll}
          initialPageSize={50}
          rowHeight={40}
          height={640}
        />
      </main>
    </div>
  );
};

export default Index;
