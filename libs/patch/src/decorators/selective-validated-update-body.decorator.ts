import { createParamDecorator, ExecutionContext } from '@nestjs/common';

import { Request } from 'express';
import * as fastJsonPatch from 'fast-json-patch';
import * as Joi from 'joi';

import { validateJoi } from '@commerce/joi';

import {
  getPatchContentTypeFromString,
  PatchContentType,
} from '../utils/content-type';
import { validateJsonPatchPayload } from '../utils/validate-json-patch-payload';

/**
 * Custom parameter decorator that combines @Body() with selective validation
 * based on Content-Type header. Supports both JSON Merge Patch and JSON Patch formats.
 *
 * For JSON Merge Patch: Validates entire payload against Joi schema.
 * For JSON Patch: Applies patch to empty object, then validates result against Joi schema.
 *
 * @param schema - Joi schema for validation
 * @returns Parameter decorator that validates body based on Content-Type
 *
 * @example
 * ```typescript
 * @Patch(':id')
 * async update(
 *   @Param('id') id: string,
 *   @SelectiveValidatedUpdateBody(productOrderUpdateSchema)
 *   dto: UpdateProductOrderDto | JsonPatchOperation[],
 * ) {
 *   // dto is validated based on Content-Type header
 *   // JSON Merge Patch: entire payload validated
 *   // JSON Patch: patch applied to empty object, then result validated
 * }
 * ```
 */
export function SelectiveValidatedUpdateBody(schema: Joi.ObjectSchema) {
  return createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<Request>();
    const body = request.body;
    const contentTypeHeader = request.headers['content-type'];
    const contentType =
      typeof contentTypeHeader === 'string' ? contentTypeHeader : undefined;
    const patchContentType = getPatchContentTypeFromString(contentType);

    // Validate JSON Patch payload if needed, otherwise validate with Joi
    if (patchContentType === PatchContentType.JSON_PATCH) {
      // Validate and return the operations array if valid
      return validateJsonPatchPayload(
        body as fastJsonPatch.Operation[],
        schema,
      );
    }

    return validateJoi<unknown, unknown>(schema, body, 'body');
  })();
}
