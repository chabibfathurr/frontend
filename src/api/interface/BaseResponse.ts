interface BaseResponse<T>{
  success?: boolean;
  statusCode?: string;
  message?: string;
  data?: T | null;
}
