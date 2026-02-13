import type { Response } from 'express';

/**
 * Sets TMF-compliant response headers for list operations
 * @param res - Express response object
 * @param resultCount - Number of items returned in the response
 * @param totalCount - Total number of items matching criteria (optional)
 * @param hasTotalCountHeader - Whether the request included X-Total-Count header
 */
export function setPaginationHeaders(
  res: Response,
  resultCount: number,
  totalCount?: number,
  hasTotalCountHeader?: boolean,
): void {
  res.setHeader('Content-Type', 'application/json;charset=utf-8');
  res.setHeader('X-Result-Count', resultCount.toString());

  if (hasTotalCountHeader && totalCount !== undefined) {
    res.setHeader('X-Total-Count', totalCount.toString());
  }
}
