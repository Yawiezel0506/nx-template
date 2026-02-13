import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBody,
  ApiHeader,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import * as fastJsonPatch from 'fast-json-patch';

import { ProductOrderRoles, Roles, RolesGuard } from '@commerce/auth';
import { ProductOrder, ProductOrder_Update } from '@commerce/dtos';
import {
  FieldsQueryPipe,
  IdParamPipe,
  LimitQueryPipe,
  OffsetQueryPipe,
} from '@commerce/joi';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { SelectiveValidatedUpdateBody } from '@commerce/patch';
import { CXReqContext, CXReqContextParam } from '@commerce/request';
import {
  ResponseEnrichmentInterceptor,
  setPaginationHeaders,
} from '@commerce/response';
import {
  ApiFieldsQuery,
  ApiPaginatedListResponse,
  ApiPaginationQuery,
  PRODUCT_ORDER_FULL_EXAMPLE,
  PRODUCT_ORDER_UPDATE_EXAMPLE,
  PRODUCT_ORDER_UPDATE_STATE_CHANGE_EXAMPLE,
} from '@commerce/swagger';

import { productOrderUpdateJoi } from '../contract/request';
import { AcknowledgeProductOrderUseCase } from '../use-cases/acknowledge-product-order/acknowledge-product-order.usecase';
import { CreateProductOrderFromCartUseCase } from '../use-cases/create-product-order-from-cart/create-product-order-from-cart.usecase';
import { DeleteProductOrderUseCase } from '../use-cases/delete-product-order/delete-product-order.usecase';
import { GetProductOrderByFiltersUseCase } from '../use-cases/get-product-order-by-filters/get-product-order-by-filters.usecase';
import { GetProductOrderByIdUseCase } from '../use-cases/get-product-order-by-id/get-product-order-by-id.usecase';
import { UpdateProductOrderUseCase } from '../use-cases/update-product-order/update-product-order.usecase';

import type { Response } from 'express';

@ApiTags('Product Order')
@Controller('commerce/productOrder')
@UseGuards(RolesGuard)
@UseInterceptors(ResponseEnrichmentInterceptor)
export class ProductOrderController {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly acknowledgeProductOrderUseCase: AcknowledgeProductOrderUseCase,
    private readonly createProductOrderFromCartUseCase: CreateProductOrderFromCartUseCase,
    private readonly getProductOrderByIdUseCase: GetProductOrderByIdUseCase,
    private readonly getProductOrderByFiltersUseCase: GetProductOrderByFiltersUseCase,
    private readonly updateProductOrderUseCase: UpdateProductOrderUseCase,
    private readonly deleteProductOrderUseCase: DeleteProductOrderUseCase,
  ) {
    this.logger = createLogger(ProductOrderController.name);
  }

  @Get()
  @Roles(ProductOrderRoles.VIEWER, ProductOrderRoles.ADMIN)
  @ApiOperation({
    summary: 'List all product orders',
    description:
      'Retrieve a list of product orders with optional field selection and pagination. Returns pagination header X-Result-Count. X-Total-Count header is returned only if present in the request.',
  })
  @ApiPaginationQuery('id,name,state')
  @ApiPaginatedListResponse(
    PRODUCT_ORDER_FULL_EXAMPLE,
    'List of product orders retrieved successfully',
  )
  async findAll(
    @Res() res: Response,
    @CXReqContextParam() cxReqContext: CXReqContext,
    @Query('limit', LimitQueryPipe) limit: number,
    @Query('fields') fields?: string,
    @Query('offset', OffsetQueryPipe) offset?: number,
  ): Promise<void> {
    this.logger.info('Listing product orders', {
      fields,
      offset,
      limit,
      tenantId: cxReqContext.getTenantId(),
      callerType: cxReqContext.getCallerType(),
      method: cxReqContext.getMethod(),
    });

    const result = await this.getProductOrderByFiltersUseCase.execute(
      cxReqContext.getTenantId(),
      limit,
      fields,
      offset,
      cxReqContext.hasTotalCountHeader(),
    );

    setPaginationHeaders(
      res,
      result.items.length,
      result.totalCount,
      cxReqContext.hasTotalCountHeader(),
    );

    this.logger.info('Successfully listed product orders');
    res.json(result.items);
  }

  @Get(':id')
  @Roles(ProductOrderRoles.VIEWER, ProductOrderRoles.ADMIN)
  @ApiOperation({
    summary: 'Get product order by ID',
    description:
      'Retrieve a specific product order by its ID with optional field selection.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product order identifier',
    example: 'PO-12345',
  })
  @ApiFieldsQuery('id,name,state')
  @ApiResponse({
    status: 200,
    description: 'Product order retrieved successfully',
    content: {
      'application/json': {
        example: PRODUCT_ORDER_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Product order not found',
  })
  async findOne(
    @Param('id', IdParamPipe) id: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
    @Query('fields', FieldsQueryPipe) fields?: string,
  ): Promise<ProductOrder> {
    this.logger.info('Finding product order', {
      id,
      fields,
      tenantId: cxReqContext.getTenantId(),
      callerType: cxReqContext.getCallerType(),
    });
    const result = await this.getProductOrderByIdUseCase.execute(
      id,
      fields,
      cxReqContext,
    );
    this.logger.info('Successfully retrieved product order');
    return result;
  }

  @Post('_fromCart/:cartId')
  @Roles(ProductOrderRoles.USER, ProductOrderRoles.ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create product order from shopping cart',
    description:
      'Create a product order from an existing shopping cart. Multiple orders can be created from the same cart.',
  })
  @ApiParam({
    name: 'cartId',
    description: 'Shopping cart identifier',
    example: 'SC-12345',
  })
  @ApiResponse({
    status: 201,
    description: 'Product order created',
    content: {
      'application/json': {
        example: PRODUCT_ORDER_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Shopping cart not found',
  })
  @ApiResponse({
    status: 400,
    description: 'Shopping cart has expired',
  })
  async createFromCart(
    @Param('cartId', IdParamPipe) cartId: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    this.logger.info('Creating product order from cart', {
      cartId,
      tenantId: cxReqContext.getTenantId(),
    });
    const result = await this.createProductOrderFromCartUseCase.execute(
      cxReqContext.getTenantId(),
      cartId,
      cxReqContext,
    );
    this.logger.info('Product order from cart created');
    return result;
  }

  @Post(':id/acknowledge')
  @Roles(ProductOrderRoles.USER, ProductOrderRoles.ADMIN)
  @ApiOperation({
    summary: 'Acknowledge product order',
    description: 'Acknowledge a product order by ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product order identifier',
    example: 'PO-12345',
  })
  @ApiResponse({
    status: 200,
    description: 'Product order acknowledged',
  })
  @ApiResponse({
    status: 404,
    description: 'Product order not found',
  })
  async acknowledge(
    @Param('id', IdParamPipe) id: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    return await this.acknowledgeProductOrderUseCase.execute(
      cxReqContext.getTenantId(),
      id,
    );
  }

  @Patch(':id')
  @Roles(ProductOrderRoles.USER, ProductOrderRoles.ADMIN)
  @ApiOperation({
    summary: 'Update a product order',
    description:
      'Partially update an existing product order. Supports both JSON Merge Patch (application/json) and JSON Patch (application/json-patch+json) formats.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product order identifier',
    example: 'PO-12345',
  })
  @ApiBody({
    description: 'Product order update data',
    examples: {
      'JSON Merge Patch': {
        summary: 'JSON Merge Patch',
        description: 'Standard JSON partial update',
        value: PRODUCT_ORDER_UPDATE_EXAMPLE,
      },
      'State Change': {
        summary: 'State Change Only',
        description: 'Example of changing only the order state',
        value: PRODUCT_ORDER_UPDATE_STATE_CHANGE_EXAMPLE,
      },
      'JSON Patch': {
        summary: 'JSON Patch',
        description: 'RFC 6902 JSON Patch format',
        value: [
          { op: 'replace', path: '/state', value: 'acknowledged' },
          {
            op: 'add',
            path: '/note',
            value: [{ text: 'Updated via JSON Patch' }],
          },
        ],
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Product order updated successfully',
    content: {
      'application/json': {
        example: PRODUCT_ORDER_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Product order not found',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request data',
  })
  @ApiResponse({
    status: 409,
    description:
      'Version conflict - The product order has been modified by another operation. The x-version header from the GET response should be included in the PATCH request.',
  })
  @ApiHeader({
    name: 'x-version',
    required: true,
    description:
      'Required version number from the x-version header of the GET response. Must match the current version in the database.',
    example: '5',
  })
  async update(
    @Param('id', IdParamPipe) id: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
    @SelectiveValidatedUpdateBody(productOrderUpdateJoi)
    updatePayload: ProductOrder_Update | fastJsonPatch.Operation[],
  ): Promise<ProductOrder> {
    this.logger.info('Updating product order', {
      id,
      tenantId: cxReqContext.getTenantId(),
      callerType: cxReqContext.getCallerType(),
    });

    const result = await this.updateProductOrderUseCase.execute(
      id,
      updatePayload,
      cxReqContext,
    );
    this.logger.info('Successfully updated product order');
    return result;
  }

  @Delete(':id')
  @Roles(ProductOrderRoles.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete a product order',
    description: 'Delete a product order by its ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product order identifier',
    example: 'PO-12345',
  })
  @ApiResponse({
    status: 204,
    description: 'Product order deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Product order not found',
  })
  async remove(
    @Param('id', IdParamPipe) id: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<void> {
    await this.deleteProductOrderUseCase.execute(
      cxReqContext.getTenantId(),
      id,
    );
  }
}
