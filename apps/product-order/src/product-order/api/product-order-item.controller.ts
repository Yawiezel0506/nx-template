import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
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

import { ProductOrderRoles, Roles, RolesGuard } from '@commerce/auth';
import { ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { IdParamPipe, JoiValidationPipe } from '@commerce/joi';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext, CXReqContextParam } from '@commerce/request';
import { ResponseEnrichmentInterceptor } from '@commerce/response';
import { PRODUCT_ORDER_FULL_EXAMPLE } from '@commerce/swagger';

import {
  productOrderItemJoi,
  productOrderItemUpdateJoi,
} from '../contract/request';
import { AddProductOrderItemUseCase } from '../use-cases/add-product-order-item/add-product-order-item.usecase';
import { RemoveProductOrderItemUseCase } from '../use-cases/remove-product-order-item/remove-product-order-item.usecase';
import { UpdateProductOrderItemUseCase } from '../use-cases/update-product-order-item/update-product-order-item.usecase';

@ApiTags('Product Order Items')
@Controller('commerce/productOrder/:orderId/productOrderItem')
@UseGuards(RolesGuard)
@UseInterceptors(ResponseEnrichmentInterceptor)
export class ProductOrderItemController {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly addProductOrderItemUseCase: AddProductOrderItemUseCase,
    private readonly updateProductOrderItemUseCase: UpdateProductOrderItemUseCase,
    private readonly removeProductOrderItemUseCase: RemoveProductOrderItemUseCase,
  ) {
    this.logger = createLogger(ProductOrderItemController.name);
  }

  @Post()
  @Roles(ProductOrderRoles.USER, ProductOrderRoles.ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Add a product order item to product order',
    description: 'Add a new product order item to an existing product order.',
  })
  @ApiParam({
    name: 'orderId',
    description: 'Product order identifier',
    example: 'PO-12345',
  })
  @ApiBody({
    description: 'Product order item data',
    type: ProductOrderItem,
  })
  @ApiResponse({
    status: 201,
    description: 'Product order item added successfully',
    content: {
      'application/json': {
        example: PRODUCT_ORDER_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request data',
  })
  @ApiResponse({
    status: 404,
    description: 'Product order not found',
  })
  async addItem(
    @Param('orderId', IdParamPipe) orderId: string,
    @Body(new JoiValidationPipe(productOrderItemJoi))
    itemDto: ProductOrderItem,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    this.logger.info('Adding product order item', {
      orderId,
      itemId: itemDto.id,
      tenantId: cxReqContext.getTenantId(),
    });

    const result = await this.addProductOrderItemUseCase.execute(
      cxReqContext.getTenantId(),
      orderId,
      itemDto,
      cxReqContext,
    );

    this.logger.info('Successfully added product order item');
    return result;
  }

  @Patch(':itemId')
  @Roles(ProductOrderRoles.USER, ProductOrderRoles.ADMIN)
  @ApiOperation({
    summary: 'Update a product order item',
    description: 'Update an existing product order item in the product order.',
  })
  @ApiParam({
    name: 'orderId',
    description: 'Product order identifier',
    example: 'PO-12345',
  })
  @ApiParam({
    name: 'itemId',
    description: 'Product order item identifier',
    example: '01',
  })
  @ApiBody({
    description: 'Product order item update data',
    type: ProductOrderItem,
  })
  @ApiResponse({
    status: 200,
    description: 'Product order item updated successfully',
    content: {
      'application/json': {
        example: PRODUCT_ORDER_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Product order or product order item not found',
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
  async updateItem(
    @Param('orderId', IdParamPipe) orderId: string,
    @Param('itemId', IdParamPipe) itemId: string,
    @Body(new JoiValidationPipe(productOrderItemUpdateJoi))
    updatePayload: Partial<ProductOrderItem>,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    this.logger.info('Updating product order item', {
      orderId,
      itemId,
      tenantId: cxReqContext.getTenantId(),
    });

    const result = await this.updateProductOrderItemUseCase.execute(
      cxReqContext.getTenantId(),
      orderId,
      itemId,
      updatePayload,
      cxReqContext.requireVersion(),
      cxReqContext,
    );

    this.logger.info('Successfully updated product order item');
    return result;
  }

  @Delete(':itemId')
  @Roles(ProductOrderRoles.USER, ProductOrderRoles.ADMIN)
  @ApiOperation({
    summary: 'Delete a product order item',
    description: 'Delete a product order item from the product order.',
  })
  @ApiParam({
    name: 'orderId',
    description: 'Product order identifier',
    example: 'PO-12345',
  })
  @ApiParam({
    name: 'itemId',
    description: 'Product order item identifier',
    example: '01',
  })
  @ApiResponse({
    status: 200,
    description: 'Product order item deleted successfully',
    content: {
      'application/json': {
        example: PRODUCT_ORDER_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Product order or product order item not found',
  })
  async deleteItem(
    @Param('orderId', IdParamPipe) orderId: string,
    @Param('itemId', IdParamPipe) itemId: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ProductOrder> {
    this.logger.info('Deleting product order item', {
      orderId,
      itemId,
      tenantId: cxReqContext.getTenantId(),
    });

    const result = await this.removeProductOrderItemUseCase.execute(
      cxReqContext.getTenantId(),
      orderId,
      itemId,
      cxReqContext,
    );

    this.logger.info('Successfully deleted product order item');
    return result;
  }
}
