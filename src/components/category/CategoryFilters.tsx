import React from "react";

export type CategoryFiltersProps = {
  orderBy: string;
  orderDirection: "asc" | "desc";
  onOrderByChange: (v: string) => void;
  onOrderDirectionChange: (v: "asc" | "desc") => void;
  createdAtFrom?: string;
  createdAtTo?: string;
  onCreatedAtFromChange?: (v: string) => void;
  onCreatedAtToChange?: (v: string) => void;
};

export const CategoryFilters: React.FC<CategoryFiltersProps> = ({
  orderBy,
  orderDirection,
  onOrderByChange,
  onOrderDirectionChange,
  createdAtFrom,
  createdAtTo,
  onCreatedAtFromChange,
  onCreatedAtToChange,
}) => {
  return (
    <div className="flex items-center gap-2">
      {/* <select
        className="border rounded px-2 py-1 text-sm"
        value={orderBy}
        onChange={(e) => onOrderByChange(e.target.value)}
      >
        <option value="name">Name</option>
        <option value="urut">Order</option>
        <option value="slug">Slug</option>
        <option value="created_at">Created At</option>
      </select>
      <select
        className="border rounded px-2 py-1 text-sm"
        value={orderDirection}
        onChange={(e) => onOrderDirectionChange(e.target.value as any)}
      >
        <option value="asc">Asc</option>
        <option value="desc">Desc</option>
      </select> */}
      <div className="flex items-center gap-1">
        <input
          type="date"
          className="border rounded px-2 py-1 text-sm"
          value={createdAtFrom ?? ""}
          onChange={(e) => onCreatedAtFromChange && onCreatedAtFromChange(e.target.value)}
        />
        <span className="text-xs text-muted-foreground">to</span>
        <input
          type="date"
          className="border rounded px-2 py-1 text-sm"
          value={createdAtTo ?? ""}
          onChange={(e) => onCreatedAtToChange && onCreatedAtToChange(e.target.value)}
        />
      </div>
    </div>
  );
}

