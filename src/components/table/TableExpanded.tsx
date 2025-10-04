import { flexRender, Table } from "@tanstack/react-table";

export function ExpandedRow<T>({ table }: { table: Table<T> }) {
  const rowModel = table.getRowModel();
  const visibleRows = rowModel.rows;
  const colLen = table
    .getVisibleLeafColumns()
    .filter((col) => !col.columnDef.meta?.hidden).length;

  return (
    <>
      {visibleRows.length ? (
        visibleRows.map((row) => (
          <tr key={row.id} className="odd:bg-gray-100">
            {row.getVisibleCells().map((cell) => {
              if (cell.column.columnDef.meta?.hidden) return null;
              return (
                <td key={cell.id} className="px-3 py-2 text-sm">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              );
            })}
          </tr>
        ))
      ) : (
        <tr>
          <td
            colSpan={table.getVisibleLeafColumns().length}
            className="text-center text-sm"
          >
            No results.
          </td>
        </tr>
      )}
    </>
  );
}
