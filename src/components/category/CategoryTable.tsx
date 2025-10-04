import React from "react";
import {
  ColumnDef,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Category } from "@/type/Category";
import { TableHeader } from "@/components/table/TableHeader";
import { TableBody } from "@/components/table/TableBody";
import { TableToolbar } from "@/components/table/TableToolbar";
import { TablePagination } from "@/components/table/TablePagination";
import { CategoryFilters } from "@/components/category/CategoryFilters";
import { TableDetail } from "@/components/table/TableDetail";
import { listCategory } from "@/api/category";
import { formatIndonesianDate } from "@/lib/dateUtils";
import { Spinner } from "@/components/ui/spinner";
import { StatusBadge } from "@/lib/statusUtils";

export type CategoryTableProps = {
  data: Category[];
  total: number;
  page: number;
  pageSize: number;
  search: string;
  orderBy: string;
  orderDirection: "asc" | "desc";
  createdAtFrom?: string;
  createdAtTo?: string;
  loading?: boolean;
  onSearchChange: (q: string) => void;
  onOrderByChange: (v: string) => void;
  onOrderDirectionChange: (v: "asc" | "desc") => void;
  onPageChange: (p: number) => void;
  onPageSizeChange: (s: number) => void;
};

const columns: ColumnDef<Category, any>[] = [
  {
    header: "UUID",
    accessorKey: "uuid",
    meta: { hidden: true },
  },
  {
    header: "Name",
    accessorKey: "name",
  },
  {
    header: "Logo",
    accessorKey: "logo",
    cell: ({ getValue }) => {
      const url = getValue() as string | undefined;
      return url ? (
        <img src={url} alt="logo" className="h-8 w-8 object-cover rounded" />
      ) : (
        "-"
      );
    },
  },
  {
    header: "Status",
    accessorKey: "status",
    cell: ({ getValue }) => {
      return <StatusBadge status={getValue() as string | number | undefined} />;
    },
  },
  {
    header: "Order",
    accessorKey: "urut",
  },
  {
    header: "Slug",
    accessorKey: "slug",
  },
  {
    header: "Created At",
    accessorKey: "created_at",
    cell: ({ getValue }) => {
      return formatIndonesianDate(getValue() as string | number | Date | undefined);
    },
  },
];

export const CategoryTable: React.FC<CategoryTableProps> = (props) => {
  const [selected, setSelected] = React.useState<Category | null>(null);
  const updateQueryParam = (key: string, value: string) => {
    const u = new URL(window.location.href);
    if (value) {
      u.searchParams.set(key, value);
      u.searchParams.set("page", "1");
    } else {
      u.searchParams.delete(key);
    }
    return u.toString();
  };
  const table = useReactTable({
    data: props.data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    pageCount: Math.ceil(props.total / props.pageSize) || 1,
  });

  const getAllRowsForExport = async (): Promise<Category[]> => {
    const pageSize = 200;
    const totalPages = Math.max(1, Math.ceil((props.total || 0) / pageSize));
    const all: Category[] = [];
    for (let p = 1; p <= totalPages; p++) {
      const res = await listCategory({
        page: p,
        limit: pageSize,
        keyword: props.search,
        orderBy: props.orderBy,
        orderDirection: props.orderDirection,
        createdAtFrom: props.createdAtFrom || undefined,
        createdAtTo: props.createdAtTo || undefined,
      });
      const items = (res?.data?.items as Category[] | undefined) ?? [];
      all.push(...items);
      if (items.length < pageSize) break;
    }
    return all;
  };

  return (
    <div className="w-full">
      <TableToolbar
        table={table}
        search={props.search}
        onSearchChange={(q) => props.onSearchChange(q)}
        getExportRows={getAllRowsForExport}
        filters={
          <CategoryFilters
            orderBy={props.orderBy}
            orderDirection={props.orderDirection}
            onOrderByChange={props.onOrderByChange}
            onOrderDirectionChange={props.onOrderDirectionChange}
            createdAtFrom={props.createdAtFrom}
            createdAtTo={props.createdAtTo}
            onCreatedAtFromChange={(v) => (window.location.href = updateQueryParam("createdAtFrom", v))}
            onCreatedAtToChange={(v) => (window.location.href = updateQueryParam("createdAtTo", v))}
          />
        }
      />
      <div className="rounded-md border bg-white">
        <table className="w-full">
          <TableHeader
            table={table}
            orderBy={props.orderBy}
            orderDirection={props.orderDirection}
            onOrderChange={(key, dir) => {
              props.onOrderByChange(key);
              props.onOrderDirectionChange(dir);
            }}
          />
          {props.loading ? (
            <tbody>
              <tr>
                <td colSpan={columns.filter(col => !col.meta?.hidden).length} className="p-0">
                  <div className="flex items-center justify-center py-12">
                    <div className="flex flex-col items-center gap-3">
                      <Spinner size="lg" className="text-primary" />
                      <p className="text-sm text-muted-foreground">Loading categories...</p>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          ) : (
            <TableBody table={table} />
          )}
        </table>
      </div>
      <TablePagination
        total={props.total}
        page={props.page}
        pageSize={props.pageSize}
        onPageChange={props.onPageChange}
        onPageSizeChange={props.onPageSizeChange}
      />
      <TableDetail
        data={selected}
        title="Category Detail"
        render={(d) => (
          <div className="flex items-start gap-4">
            {d.logo ? (
              <img src={d.logo as string} alt="logo" className="h-16 w-16 object-cover rounded" />
            ) : null}
            <div>
              <div className="font-semibold">{d.name}</div>
              <div className="text-xs text-muted-foreground">{d.uuid}</div>
              <div className="text-sm mt-1">Slug: {d.slug}</div>
              <div className="text-sm">Order: {d.urut}</div>
              <div className="text-sm">Status: {d.status === 1 ? "Active" : "Inactive"}</div>
            </div>
          </div>
        )}
      />
    </div>
  );
};
