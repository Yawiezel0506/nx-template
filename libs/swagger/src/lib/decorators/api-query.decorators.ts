import { applyDecorators } from '@nestjs/common';
import { ApiQuery, ApiResponse } from '@nestjs/swagger';

/**
 * Decorator for the `fields` query parameter used in TMF-compliant APIs.
 * Allows clients to specify which fields to include in the response.
 *
 * @param example - Optional example value for Swagger documentation (default: 'id,name,description')
 * @returns ApiQuery decorator for fields parameter
 *
 * @example
 * ```typescript
 * @Get(':id')
 * @ApiFieldsQuery('id,name,state')
 * async findOne(@Param('id') id: string) {
 *   // ...
 * }
 * ```
 */
export function ApiFieldsQuery(example = 'id,name,description') {
  return ApiQuery({
    name: 'fields',
    required: false,
    description: 'Comma-separated list of fields to include in response',
    example,
  });
}

/**
 * Decorator for the `offset` query parameter used in TMF-compliant pagination.
 * Specifies the number of items to skip.
 *
 * @returns ApiQuery decorator for offset parameter
 *
 * @example
 * ```typescript
 * @Get()
 * @ApiOffsetQuery()
 * async findAll(@Query('offset') offset?: string) {
 *   // ...
 * }
 * ```
 */
export function ApiOffsetQuery() {
  return ApiQuery({
    name: 'offset',
    required: false,
    description: 'Pagination offset (default: 0)',
    example: '0',
  });
}

/**
 * Decorator for the `limit` query parameter used in TMF-compliant pagination.
 * Specifies the maximum number of items to return.
 *
 * @returns ApiQuery decorator for limit parameter
 *
 * @example
 * ```typescript
 * @Get()
 * @ApiLimitQuery()
 * async findAll(@Query('limit') limit?: string) {
 *   // ...
 * }
 * ```
 */
export function ApiLimitQuery() {
  return ApiQuery({
    name: 'limit',
    required: false,
    description: 'Maximum number of items to return (max: 100, default: 10)',
    example: '10',
  });
}

/**
 * Composite decorator that combines fields, offset, and limit query parameters
 * for TMF-compliant list endpoints with pagination support.
 *
 * @param fieldsExample - Optional example value for fields parameter (default: 'id,name,description')
 * @returns Combined decorators for fields, offset, and limit parameters
 *
 * @example
 * ```typescript
 * @Get()
 * @ApiPaginationQuery('id,name,state')
 * async findAll(
 *   @Query('fields') fields?: string,
 *   @Query('offset') offset?: string,
 *   @Query('limit') limit?: string,
 * ) {
 *   // ...
 * }
 * ```
 */
export function ApiPaginationQuery(fieldsExample = 'id,name,description') {
  return applyDecorators(
    ApiFieldsQuery(fieldsExample),
    ApiOffsetQuery(),
    ApiLimitQuery(),
  );
}

/**
 * Decorator for paginated list responses (200 OK) with TMF-compliant pagination headers.
 * Includes X-Result-Count and X-Total-Count headers and wraps the example in an array.
 *
 * @param example - The example object to display in Swagger (will be wrapped in an array)
 * @param description - Optional description for the response (default: 'List retrieved successfully')
 * @returns ApiResponse decorator for paginated list responses
 *
 * @example
 * ```typescript
 * @Get()
 * @ApiPaginatedListResponse(PRODUCT_ORDER_FULL_EXAMPLE, 'List of product orders retrieved successfully')
 * async findAll() {
 *   // ...
 * }
 * ```
 */
export function ApiPaginatedListResponse(
  example: unknown,
  description = 'List retrieved successfully',
) {
  return ApiResponse({
    status: 200,
    description,
    headers: {
      'X-Result-Count': {
        description: 'Number of items returned',
        schema: { type: 'integer' },
      },
      'X-Total-Count': {
        description:
          'Total number of items matching criteria (only returned if present in request)',
        schema: { type: 'integer' },
      },
    },
    content: {
      'application/json': {
        example: [example],
      },
    },
  });
}
