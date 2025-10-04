import React from "react";
import { Table } from "@tanstack/react-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FileDown, FileSpreadsheet, FileText, Columns } from "lucide-react";

export type TableToolbarProps<T> = {
  table: Table<T>;
  search: string;
  onSearchChange: (q: string) => void;
  filters?: React.ReactNode;
  getExportRows?: () => Promise<any[]>; // returns raw rows for export based on filters
};

export function TableToolbar<T>({ table, search, onSearchChange, filters, getExportRows }: TableToolbarProps<T>) {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [exportOpen, setExportOpen] = React.useState(false);
  const exportRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const getExportData = async () => {
    const columns = table.getVisibleLeafColumns();
    const headerLabels = columns.map((c) => String(c.columnDef.header ?? c.id));

    if (getExportRows) {
      const data = await getExportRows();
      const accessors = columns.map((c) => String((c.columnDef as any).accessorKey ?? c.id));
      const rows = (data ?? []).map((row: any) =>
        accessors.map((key) => {
          const v = row?.[key];
          if (v == null) return "";
          if (typeof v === "object") return JSON.stringify(v);
          return String(v);
        })
      );
      return { headerLabels, rows };
    }

    const rows = table.getRowModel().rows.map((row) =>
      row.getVisibleCells().map((cell) => {
        const v = cell.getValue();
        if (v == null) return "";
        if (typeof v === "object") return JSON.stringify(v);
        return String(v);
      })
    );
    return { headerLabels, rows };
  };

  const exportCSV = async () => {
    const { headerLabels, rows } = await getExportData();
    const escapeCell = (s: string) => {
      if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
      return s;
    };
    const lines = [headerLabels.map(escapeCell).join(",")].concat(
      rows.map((r) => r.map(escapeCell).join(","))
    );
    const csv = lines.join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const ts = new Date().toISOString().replace(/-/g, "").replace(/:/g, "").replace(/T/g, "").slice(0, 14);
    downloadBlob(blob, `export_${ts}.csv`);
  };

  const exportExcel = async () => {
    const { headerLabels, rows } = await getExportData();
    const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const thead =
      "<thead><tr>" +
      headerLabels.map((h) => `<th style="text-align:left">${escapeHtml(h)}</th>`).join("") +
      "</tr></thead>";
    const tbody =
      "<tbody>" +
      rows
        .map(
          (r) =>
            "<tr>" +
            r
              .map((c) => `<td style=\"mso-number-format:'@';\">${escapeHtml(String(c))}</td>`)
              .join("") +
            "</tr>"
        )
        .join("") +
      "</tbody>";
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8" /></head><body><table>${thead}${tbody}</table></body></html>`;
    const blob = new Blob([html], { type: "application/vnd.ms-excel" });
  const ts = new Date().toISOString().replace(/-/g, "").replace(/:/g, "").replace(/T/g, "").slice(0, 14);
    downloadBlob(blob, `export_${ts}.xls`);
  };

  return (
    <div className="flex items-center gap-2 py-2">
      <Input
        placeholder="Search..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="max-w-sm"
      />
      {filters}
      <div className="ml-auto flex items-center gap-2">
        <div className="relative" ref={exportRef}>
          <Button variant="outline" size="sm" onClick={() => setExportOpen((v) => !v)}>
            <FileDown className="w-4 h-4" />
            Export
          </Button>
          {exportOpen ? (
            <div className="absolute right-0 mt-2 w-44 rounded-md border bg-white text-foreground shadow-md p-1 z-20">
              <button className="w-full text-left px-3 py-2 text-sm hover:bg-accent rounded flex items-center gap-2" onClick={exportCSV}>
                <FileText className="w-4 h-4" />
                Export as CSV
              </button>
              <button className="w-full text-left px-3 py-2 text-sm hover:bg-accent rounded flex items-center gap-2" onClick={exportExcel}>
                <FileSpreadsheet className="w-4 h-4" />
                Export as Excel
              </button>
            </div>
          ) : null}
        </div>
        <div className="relative" ref={containerRef}>
          <Button variant="outline" size="sm" onClick={() => setOpen((v) => !v)}>
            <Columns className="w-4 h-4" />
            Columns
          </Button>
          {open ? (
            <div className="absolute right-0 mt-2 w-56 rounded-md border bg-white text-popover-foreground shadow-md p-2 space-y-1 z-20">
              {table.getAllLeafColumns().map((col) => (
                <label key={col.id} className="flex items-center gap-2 text-sm px-2 py-1 rounded hover:bg-accent">
                  <input
                    type="checkbox"
                    checked={col.getIsVisible()}
                    onChange={(e) => col.toggleVisibility(e.target.checked)}
                  />
                  <span className="capitalize truncate">{String(col.columnDef.header ?? col.id)}</span>
                </label>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
