import React from "react";
import { Button } from "@/components/ui/button";

export type TablePaginationProps = {
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

export function TablePagination(props: TablePaginationProps) {
  const { total, page, pageSize, onPageChange, onPageSizeChange } = props;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="flex items-center justify-between py-2">
      <div className="text-sm">
        Page {page} of {totalPages} • {total} rows
      </div>
      <div className="flex items-center gap-2">
        <select
          className="border rounded px-2 py-1 text-sm"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
        >
          {[10, 20, 30, 50, 100].map((s) => (
            <option key={s} value={s}>
              Show {s}
            </option>
          ))}
        </select>
        <Button variant="outline" onClick={() => onPageChange(1)} disabled={page === 1}>
          « First
        </Button>
        <Button
          variant="outline"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
        >
          ‹ Prev
        </Button>
        <Button
          variant="outline"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
        >
          Next ›
        </Button>
        <Button
          variant="outline"
          onClick={() => onPageChange(totalPages)}
          disabled={page >= totalPages}
        >
          Last »
        </Button>
      </div>
    </div>
  );
}
