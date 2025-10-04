import React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  Table,
  useReactTable,
} from "@tanstack/react-table";
import { ExpandedRow } from "./TableExpanded";

export function expandTable<U>(data: U[], columns: ColumnDef<U, any>[]) {
  return useReactTable<U>({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
}

export function TableBody<T, U>({
  table,
  expandRow,
}: {
  table: Table<T>;
  expandRow?: ColumnDef<U, any>[];
}) {
  const rowModel = table.getRowModel();
  const visibleRows = rowModel.rows;
  const colLen = table
    .getVisibleLeafColumns()
    .filter((col) => !col.columnDef.meta?.hidden).length;

  return (
    <tbody>
      {visibleRows.length ? (
        visibleRows.map((row) => (
          <React.Fragment key={row.id}>
            <tr
              key={row.id}
              data-state={row.getIsSelected() && "selected"}
              className="odd:bg-gray-50"
            >
              {row.getVisibleCells().map((cell) => {
                const isHidden = cell.column.columnDef.meta?.hidden;
                if (isHidden) return null;

                return (
                  <td key={cell.id} className="px-3 py-2 text-sm">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                );
              })}
            </tr>

            {/* Expanded Table items */}
            {row.getIsExpanded() &&
              (() => {
                /*NOTE: sub_items is pre defined. you should add it in your type (example in SetorSampahDT)*/
                const expandedData =
                  (row.original as { sub_items?: U[] }).sub_items ?? [];

                const expandedTable = expandTable<U>(
                  expandedData,
                  expandRow ?? [],
                );

                return (
                  <tr>
                    <td colSpan={row.getVisibleCells().length}>
                      <table className="w-full border-t">
                        <thead>
                          {expandedTable
                            .getHeaderGroups()
                            .map((headerGroup) => (
                              <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                  return (
                                    <th
                                      key={header.id}
                                      colSpan={header.colSpan}
                                    >
                                      {header.isPlaceholder ? null : (
                                        <div>
                                          {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext(),
                                          )}
                                        </div>
                                      )}
                                    </th>
                                  );
                                })}
                              </tr>
                            ))}
                        </thead>
                        <tbody>
                          <ExpandedRow table={expandedTable} />
                        </tbody>
                        {/*<TableBody table={useReactTable<U>({
                  data: (row.original as { sub_items?: U[] }).sub_items ?? [],
                  columns: expandedColumns!,
                  getCoreRowModel: getCoreRowModel(),
                  })} />*/}
                      </table>
                    </td>
                  </tr>
                );
              })()}
          </React.Fragment>
        ))
      ) : (
        <tr>
          <td colSpan={colLen} className="h-24 text-center text-sm">
            No results.
          </td>
        </tr>
      )}
    </tbody>
  );
}
