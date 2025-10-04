export type CategoryFile = {
  uuid?: string;
  path?: string;
  type?: string;
};

export type Category = {
  uuid?: string;
  name?: string;
  logo?: string;
  status?: number;
  urut?: number;
  file?: CategoryFile | null;
  slug?: string;
  [key: string]: unknown;
};

export type CategoryListResponse = {
  success?: boolean;
  statusCode?: string;
  message?: string;
  data?: {
    items?: Category[];
    total_items?: number;
    page?: number;
  } | null;
};
