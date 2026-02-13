import { Request } from 'express';

export enum PatchContentType {
  JSON_MERGE_PATCH = 'application/json',
  JSON_PATCH = 'application/json-patch+json',
}

export function getPatchContentTypeFromRequest(
  request: Request,
): PatchContentType {
  const contentType = request.headers['content-type'] || '';

  if (contentType.includes(PatchContentType.JSON_PATCH)) {
    return PatchContentType.JSON_PATCH;
  }

  return PatchContentType.JSON_MERGE_PATCH;
}

export function getPatchContentTypeFromString(
  contentType?: string,
): PatchContentType {
  if (contentType && contentType.includes(PatchContentType.JSON_PATCH)) {
    return PatchContentType.JSON_PATCH;
  }

  return PatchContentType.JSON_MERGE_PATCH;
}
