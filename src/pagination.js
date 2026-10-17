import { ApiError, boundedLimit } from "./http.js";

export function pageRequest(url, fallback = 20) {
  const value = url.searchParams.get("page") ?? "1";
  if (!/^[1-9]\d{0,5}$/.test(value)) throw new ApiError(400, "invalid_page");
  return { page: Number(value), limit: boundedLimit(url, fallback) };
}

export function pageWindow(request, total) {
  const total_pages = Math.max(1, Math.ceil(total / request.limit));
  return { page: Math.min(request.page, total_pages), limit: request.limit, total, total_pages };
}

export const pageOffset = ({ page, limit }) => (page - 1) * limit;
