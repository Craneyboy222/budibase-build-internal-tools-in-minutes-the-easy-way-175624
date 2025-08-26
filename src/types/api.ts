/* API types */

/**
 * Generic API response structure.
 */
export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

/**
 * Represents pagination metadata.
 */
export interface Pagination {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Request options for API calls.
 */
export interface ApiRequestOptions {
  headers?: Record<string, string>;
  params?: URLSearchParams;
  body?: any;
}