import type { components } from "../api.js";

export type { Error, PaginationMeta, Lang, CsrfToken, Theme } from "../types.js";

export type ApiError = components["schemas"]["Error"];
export type ErrorResponse = ApiError;
export type ApiResponse<T> = {
  data: T;
  message?: string;
};
export type PaginatedResponse<T> = {
  data: T[];
  meta?: components["schemas"]["PaginationMeta"];
  nextCursor?: string | null;
};
export type PaginationQuery = {
  page?: number;
  limit?: number;
  cursor?: string;
};
export type SortOrder = "asc" | "desc";
export type SortParam = {
  field: string;
  order: SortOrder;
};
export type SearchQuery = {
  search?: string;
  q?: string;
};
export type HttpStatusCode =
  | 200
  | 201
  | 204
  | 400
  | 401
  | 403
  | 404
  | 409
  | 422
  | 429
  | 500
  | 501
  | 503;
export type Identifier = string;
export type UUID = string;
export type NotImplementedCode = "NOT_IMPLEMENTED";
export type NOT_IMPLEMENTED_CODE = NotImplementedCode;
