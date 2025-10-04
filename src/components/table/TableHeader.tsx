import React from "react";
import { flexRender, HeaderGroup, Table } from "@tanstack/react-table";
import { ArrowUp, ArrowDown } from "lucide-react";

export type TableHeaderProps<T> = {
  table: Table<T>;
  orderBy?: string;
  orderDirection?: "asc" | "desc";
  onOrderChange?: (orderBy: string, orderDirection: "asc" | "desc") => void;
};

export function TableHeader<T>({ table, orderBy, orderDirection, onOrderChange }: TableHeaderProps<T>) {
  return (
    <thead>
      {table.getHeaderGroups().map((headerGroup: HeaderGroup<T>) => (
        <tr key={headerGroup.id}>
          {headerGroup.headers.map((header) => {
            const isHidden = header.column.columnDef.meta?.hidden;
            if (isHidden) return null;
            
            const isSortable = typeof header.column.columnDef.accessorKey === "string";
            const colKey = String(header.column.columnDef.accessorKey ?? header.id);
            const isActive = orderBy === colKey;
            const nextDirection: "asc" | "desc" = isActive && orderDirection === "asc" ? "desc" : "asc";

            return (
              <th
                key={header.id}
                className={
                  "px-3 py-2 text-left text-sm font-medium select-none bg-gray-100 text-gray-700 border-b " +
                  (isSortable ? "cursor-pointer hover:bg-accent/30" : "")
                }
                onClick={() => {
                  if (!isSortable || !onOrderChange) return;
                  onOrderChange(colKey, nextDirection);
                }}
              >
                <div className="inline-flex items-center gap-1">
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                  {isSortable && isActive ? (
                    orderDirection === "asc" ? (
                      <ArrowUp className="w-3.5 h-3.5 inline-block" />
                    ) : (
                      <ArrowDown className="w-3.5 h-3.5 inline-block" />
                    )
                  ) : null}
                </div>
              </th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
}
