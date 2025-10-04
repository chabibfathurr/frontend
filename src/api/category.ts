import api from "@/lib/api";
import { CategoryListResponse } from "@/type/Category";

export type CategoryListParams = {
  keyword?: string;
  page?: number;
  limit?: number;
  orderBy?: string;
  orderDirection?: "asc" | "desc";
  createdAtFrom?: string;
  createdAtTo?: string;
};

export async function listCategory(params: CategoryListParams): Promise<CategoryListResponse> {
  const response = await api.get("/category/list", {
    params: {
      keyword: params.keyword ?? "",
      page: params.page ?? 1,
      limit: params.limit ?? 10,
      orderBy: params.orderBy ?? "name",
      orderDirection: params.orderDirection ?? "asc",
      created_at_from: params.createdAtFrom ?? undefined,
      created_at_to: params.createdAtTo ?? undefined,
    },
  });
  return response.data as CategoryListResponse;
}
