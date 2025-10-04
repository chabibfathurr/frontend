import React from "react";
import { listCategory } from "@/api/category";
import { Category } from "@/type/Category";
import { CategoryTable } from "@/components/category/CategoryTable";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Spinner } from "@/components/ui/spinner";

function useUrlState() {
  const url = new URL(window.location.href);
  const [state, setState] = React.useState({
    page: Number(url.searchParams.get("page") ?? 1),
    limit: Number(url.searchParams.get("limit") ?? 10),
    keyword: String(url.searchParams.get("keyword") ?? ""),
    orderBy: String(url.searchParams.get("orderBy") ?? "name"),
    orderDirection: (url.searchParams.get("orderDirection") as "asc" | "desc") ?? "asc",
    createdAtFrom: String(url.searchParams.get("createdAtFrom") ?? ""),
    createdAtTo: String(url.searchParams.get("createdAtTo") ?? ""),
  });

  React.useEffect(() => {
    const params = new URLSearchParams();
    params.set("page", String(state.page));
    params.set("limit", String(state.limit));
    if (state.keyword) params.set("keyword", state.keyword);
    if (state.orderBy) params.set("orderBy", state.orderBy);
    if (state.orderDirection) params.set("orderDirection", state.orderDirection);
    if (state.createdAtFrom) params.set("createdAtFrom", state.createdAtFrom);
    if (state.createdAtTo) params.set("createdAtTo", state.createdAtTo);
    const qs = params.toString();
    const urlStr = qs ? `/category?${qs}` : "/category";
    window.history.replaceState(null, "", urlStr);
  }, [state.page, state.limit, state.keyword, state.orderBy, state.orderDirection, state.createdAtFrom, state.createdAtTo]);

  return [state, setState] as const;
}

const CategoryListPage: React.FC = () => {
  const [urlState, setUrlState] = useUrlState();
  const [rows, setRows] = React.useState<Category[]>([]);
  const [total, setTotal] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const currentRequestIdRef = React.useRef<string | null>(null);

  const fetchData = React.useCallback(async () => {
    // Generate a unique request ID to prevent duplicate requests
    const requestId = `${urlState.page}-${urlState.limit}-${urlState.keyword}-${urlState.orderBy}-${urlState.orderDirection}-${urlState.createdAtFrom}-${urlState.createdAtTo}`;
    
    // If there's already a request in progress for the same parameters, don't start a new one
    if (currentRequestIdRef.current === requestId && currentRequestIdRef.current !== null) {
      return;
    }
    
    currentRequestIdRef.current = requestId;
    setLoading(true);
    
    try {
      const res = await listCategory({
        page: urlState.page,
        limit: urlState.limit,
        keyword: urlState.keyword,
        orderBy: urlState.orderBy,
        orderDirection: urlState.orderDirection,
        createdAtFrom: urlState.createdAtFrom || undefined,
        createdAtTo: urlState.createdAtTo || undefined,
      });
      
      // Only update state if this is still the current request
      if (currentRequestIdRef.current === requestId) {
        const items = res?.data?.items ?? [];
        const totalItems = res?.data?.total_items ?? items.length;
        setRows(items);
        setTotal(Number(totalItems) || 0);
      }
    } finally {
      // Only clear loading if this is still the current request
      if (currentRequestIdRef.current === requestId) {
        setLoading(false);
        currentRequestIdRef.current = null;
      }
    }
  }, [urlState.page, urlState.limit, urlState.keyword, urlState.orderBy, urlState.orderDirection, urlState.createdAtFrom, urlState.createdAtTo]);

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Cleanup effect to cancel any pending requests when component unmounts
  React.useEffect(() => {
    return () => {
      currentRequestIdRef.current = null;
    };
  }, []);

  return (
    <ProtectedRoute>
      <div className="p-4">
        <nav className="text-sm text-muted-foreground mb-2">
          <ol className="flex items-center gap-2">
            <li>
              <Link to="/" className="hover:underline text-foreground">Dashboard</Link>
            </li>
            <li>/</li>
            <li className="text-foreground">Category</li>
          </ol>
        </nav>
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Category</h1>
        </div>
        <Separator className="my-3" />
        <CategoryTable
          data={rows}
          total={total}
          page={urlState.page}
          pageSize={urlState.limit}
          search={urlState.keyword}
          orderBy={urlState.orderBy}
          orderDirection={urlState.orderDirection}
          createdAtFrom={urlState.createdAtFrom}
          createdAtTo={urlState.createdAtTo}
          loading={loading}
          onSearchChange={(q) => setUrlState((s) => ({ ...s, page: 1, keyword: q }))}
          onOrderByChange={(v) => setUrlState((s) => ({ ...s, page: 1, orderBy: v }))}
          onOrderDirectionChange={(v) => setUrlState((s) => ({ ...s, page: 1, orderDirection: v }))}
          onPageChange={(p) => setUrlState((s) => ({ ...s, page: p }))}
          onPageSizeChange={(sz) => setUrlState((s) => ({ ...s, page: 1, limit: sz }))}
        />
      </div>
    </ProtectedRoute>
  );
};

export default CategoryListPage;
