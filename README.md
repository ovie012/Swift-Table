# Swift Table

<div align="center">
  <img width="250" height="250" alt="Logo for Swift Table" src="./public/logo.png" />
</div>

Swift Table is a high-performance, production-grade data table engine built with React, TypeScript, Tailwind CSS, styled-components, and Zustand. It is designed for modern SaaS dashboards, admin panels, and enterprise internal tools that require scalable data handling, clean architecture, and excellent performance.

Swift Table focuses on simplicity, clarity, and real-world production patterns. It demonstrates senior-level frontend engineering decisions without unnecessary complexity or over-engineering.

---

## Live Link

Live URL:  
https://swift-table.vercel.app/

![Design preview for Swift Table](./public/swiftTableHomepage.webp)

---

## Overview

Swift Table is a reusable and extensible data table system built to handle large datasets efficiently while maintaining readability, maintainability, and performance.

It is designed with:

- Virtualized rendering for large datasets
- Column resizing with persistent state
- Client-side and server-side sorting
- Server-driven pagination
- CSV export functionality
- Sticky headers with horizontal scroll support
- Responsive design for all screen sizes
- Clean API abstraction layer
- Strong TypeScript typing
- Predictable and minimal global state using Zustand

The architecture reflects real production thinking, optimized for clarity and long-term scalability.

---

## Core Features

### 1. Virtualized Rendering

Swift Table uses windowing via TanStack React Virtual to render only the visible rows. This ensures smooth performance even with datasets exceeding 10,000 rows.

Benefits:
- Minimal DOM nodes
- Reduced memory usage
- Consistent scrolling performance
- Optimized rendering cycle

Only visible rows are mounted in the DOM at any given time.

---

### 2. Column Resizing

Users can resize table columns using drag handles.

- Smooth resize interaction
- Persistent column widths stored in Zustand
- Stable layout behavior
- Responsive horizontal scrolling support

Column widths are maintained across re-renders and state changes.

---

### 3. Sorting

Sorting supports both client-side and server-side logic.

Client-side sorting:
- Used for smaller datasets
- Fast and straightforward

Server-side sorting:
- Controlled via API
- Suitable for large datasets
- Works seamlessly with server pagination

The table supports both controlled and uncontrolled sorting modes.

---

### 4. Server-Side Pagination

Swift Table supports server-driven pagination with:

- page
- pageSize
- totalCount

Pagination is fully responsive and adapts to:

- Mobile devices
- Tablets
- Desktop layouts

The pagination logic is abstracted from UI components to ensure separation of concerns.

---

### 5. Export to CSV

Users can export:

- Current page data
- Entire dataset (if supported by backend)

The CSV export logic is implemented via a lightweight utility function without introducing heavy dependencies.

---

### 6. Sticky Headers

The table header remains sticky during vertical scrolling. Horizontal overflow is handled gracefully for wide datasets.

- Clean scrolling behavior
- Preserves column alignment
- Supports responsive layout

---

## Architecture

Swift Table follows a clean, scalable folder structure:

src/
components/
table/
hooks/
store/
services/
types/
utils/
styles/

### Component Structure

The table is broken down into focused components:

- DataTable
- TableHeader
- TableRow
- TableCell
- ColumnResizeHandle
- Pagination
- ExportButton
- CustomDropdown

Each component has a clear responsibility, improving readability and maintainability.

---

## State Management with Zustand

Zustand is used for lightweight and predictable state management.

Managed state includes:

- Current page
- Page size
- Total count
- Sorting configuration
- Column widths
- Loading state
- Error state

Why Zustand:

- Minimal boilerplate
- No unnecessary complexity
- Simple and readable store logic
- Excellent for UI-focused state

The store remains small and focused, avoiding over-engineering.

---

## Controlled vs Uncontrolled Design

Swift Table supports both controlled and uncontrolled usage.

Controlled mode:
- Sorting state passed via props
- Pagination controlled externally
- Ideal for enterprise dashboards

Uncontrolled mode:
- Internal state managed via Zustand
- Sensible defaults
- Quick integration for simpler use cases

This dual approach makes the component flexible and production-ready.

---

## API Abstraction Layer

All API interactions are isolated within a dedicated services layer.

- apiClient.ts handles base configuration
- tableApi.ts handles table-specific requests

No data-fetching logic exists inside UI components.

Benefits:
- Clean separation of concerns
- Easier testing
- Swappable backend logic
- Improved scalability

Environment variables are used for API configuration, and `.env` is excluded from version control.

---

## Performance Strategy

Swift Table prioritizes performance through:

- Virtualized row rendering
- Stable row keys
- Targeted memoization using React.memo
- useMemo for derived configurations
- useCallback for stable handlers
- Avoidance of unnecessary re-renders

Memoization is used intentionally, not excessively.

Expensive computations are kept outside render cycles.

---

## Type Safety

Swift Table is fully typed with strict TypeScript.

The DataTable component is generic:

DataTable

Columns are strongly typed:

{
id: string
header: string
accessor: keyof T
sortable?: boolean
width?: number
}

There are no `any` types. The entire system is designed for predictable data contracts.

---

## Responsive Design

Swift Table is optimized for:

- Mobile devices
- Tablets
- Laptops
- Large desktops

Responsive considerations:

Mobile:
- Horizontal scroll enabled
- Compact pagination
- Dropdown-based page size selector

Tablet:
- Balanced spacing
- Clear interaction targets

Desktop:
- Full layout with expanded spacing
- Enhanced visibility for controls

Tailwind responsive utilities are used for:

- sm
- md
- lg
- xl

The layout does not break at any screen size.

---

## Design System

Swift Table uses a yellow primary theme paired with a dark slate complementary color.

Design principles:

- Muted yellow for highlights and actions
- Dark slate for text and structural contrast
- High readability
- No gradients
- Flat color design
- Accessible contrast ratios

styled-components is used selectively for:

- Themed wrappers
- Reusable styled primitives

Tailwind CSS handles layout and responsive utilities.

---

## Accessibility

Swift Table includes:

- Semantic table structure
- Keyboard navigable sorting
- Visible focus states
- ARIA attributes where necessary
- Accessible dropdown interactions

Accessibility is treated as a core requirement, not an afterthought.

---

## Why Swift Table

Swift Table demonstrates:

- Scalable frontend architecture
- Performance-aware engineering
- Clean code principles
- Real-world SaaS readiness
- Senior-level design decisions
- Practical state management
- Controlled and flexible component patterns

It is not a demo-level component. It is designed as a reusable table engine suitable for real production environments.

---

## Use Cases

Swift Table can be used in:

- SaaS admin dashboards
- CRM systems
- Internal enterprise tools
- Analytics dashboards
- Data-heavy applications
- Portfolio demonstrations of advanced frontend capability

---

## Conclusion

Swift Table is a clean, scalable, and high-performance data table system that balances advanced engineering concepts with simplicity and clarity.

It reflects production-level frontend thinking without unnecessary complexity.

This project demonstrates the ability to design, structure, and implement a reusable system suitable for modern web applications.
