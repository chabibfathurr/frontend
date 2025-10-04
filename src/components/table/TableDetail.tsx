import React from "react";

export type TableDetailProps<T> = {
  data: T | null;
  render?: (data: T) => React.ReactNode;
  title?: string;
};

export function TableDetail<T>({ data, render, title }: TableDetailProps<T>) {
  if (!data) return null;
  return (
    <div className="mt-3 rounded-md border p-3">
      {title && <div className="mb-2 text-sm font-semibold">{title}</div>}
      <div className="text-sm">
        {render ? (
          render(data)
        ) : (
          <pre className="text-xs overflow-auto">{JSON.stringify(data, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}























