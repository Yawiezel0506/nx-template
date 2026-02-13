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

import { Roles, RolesGuard, ShoppingCartRoles } from '@commerce/auth';
import { IdParamPipe, JoiValidationPipe } from '@commerce/joi';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { validateAndSetVersion } from '@commerce/patch';
import { CXReqContext, CXReqContextParam } from '@commerce/request';
import { ResponseEnrichmentInterceptor } from '@commerce/response';
import { SHOPPING_CART_FULL_EXAMPLE } from '@commerce/swagger';
import { BusinessValidationService } from '@commerce/validators';

import { cartItemJoi, cartItemSingleUpdateJoi } from '../contract/request';
import { CartItem, ShoppingCart } from '../dto/types/cart-item.dto';
import { ShoppingCartReadService } from '../read/shopping-cart.read.service';
import { ShoppingCartUpdateService } from '../update/shopping-cart.update.service';
import { ItemMergeService } from './merge/item-merge.service';

@ApiTags('Shopping Cart Items')
@Controller('commerce/shoppingCart/:cartId/cartItem')
@UseGuards(RolesGuard)
@UseInterceptors(ResponseEnrichmentInterceptor)
export class CartItemController {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly shoppingCartReadService: ShoppingCartReadService,
    private readonly itemMergeService: ItemMergeService,
    private readonly shoppingCartUpdateService: ShoppingCartUpdateService,
    private readonly businessValidationService: BusinessValidationService,
  ) {
    this.logger = createLogger(CartItemController.name);
  }

  @Post()
  @Roles(ShoppingCartRoles.OPERATIONS)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Add a cart item to shopping cart',
    description: 'Add a new cart item to an existing shopping cart.',
  })
  @ApiParam({
    name: 'cartId',
    description: 'Shopping cart identifier',
    example: 'SC-12345',
  })
  @ApiBody({
    description: 'Cart item data',
    type: CartItem,
  })
  @ApiResponse({
    status: 201,
    description: 'Cart item added successfully',
    content: {
      'application/json': {
        example: SHOPPING_CART_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request data',
  })
  @ApiResponse({
    status: 404,
    description: 'Shopping cart not found',
  })
  async addItem(
    @Param('cartId', IdParamPipe) cartId: string,
    @Body(new JoiValidationPipe(cartItemJoi)) itemDto: CartItem,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ShoppingCart> {
    this.logger.info('Adding cart item', {
      cartId,
      itemId: itemDto.id,
      tenantId: cxReqContext.getTenantId(),
    });

    const existingDocument = await this.shoppingCartReadService.findOneDocument(
      cxReqContext.getTenantId(),
      cartId,
    );

    this.itemMergeService.addItem(existingDocument, itemDto);

    // Validate merged cart
    await this.businessValidationService.validate(
      cxReqContext,
      existingDocument,
    );

    const result = await this.shoppingCartUpdateService.update(
      existingDocument,
      cxReqContext,
    );

    this.logger.info('Successfully added cart item');
    return result;
  }

  @Patch(':itemId')
  @Roles(ShoppingCartRoles.OPERATIONS)
  @ApiOperation({
    summary: 'Update a cart item',
    description: 'Update an existing cart item in the shopping cart.',
  })
  @ApiParam({
    name: 'cartId',
    description: 'Shopping cart identifier',
    example: 'SC-12345',
  })
  @ApiParam({
    name: 'itemId',
    description: 'Cart item identifier',
    example: '01',
  })
  @ApiBody({
    description: 'Cart item update data',
    type: CartItem,
  })
  @ApiResponse({
    status: 200,
    description: 'Cart item updated successfully',
    content: {
      'application/json': {
        example: SHOPPING_CART_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Shopping cart or cart item not found',
  })
  @ApiResponse({
    status: 409,
    description:
      'Version conflict - The shopping cart has been modified by another operation. The x-version header from the GET response should be included in the PATCH request.',
  })
  @ApiHeader({
    name: 'x-version',
    required: true,
    description:
      'Required version number from the x-version header of the GET response. Must match the current version in the database.',
    example: '5',
  })
  async updateItem(
    @Param('cartId', IdParamPipe) cartId: string,
    @Param('itemId', IdParamPipe) itemId: string,
    @Body(new JoiValidationPipe(cartItemSingleUpdateJoi))
    updatePayload: Partial<CartItem>,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ShoppingCart> {
    this.logger.info('Updating cart item', {
      cartId,
      itemId,
      tenantId: cxReqContext.getTenantId(),
    });

    const existingDocument = await this.shoppingCartReadService.findOneDocument(
      cxReqContext.getTenantId(),
      cartId,
    );

    const clientVersion = cxReqContext.requireVersion();
    validateAndSetVersion(
      existingDocument,
      clientVersion,
      cartId,
      'Shopping cart',
    );

    this.itemMergeService.updateItem(existingDocument, itemId, updatePayload);

    // Validate merged cart
    await this.businessValidationService.validate(
      cxReqContext,
      existingDocument,
    );

    const result = await this.shoppingCartUpdateService.update(
      existingDocument,
      cxReqContext,
    );

    this.logger.info('Successfully updated cart item');
    return result;
  }

  @Delete(':itemId')
  @Roles(ShoppingCartRoles.OPERATIONS)
  @ApiOperation({
    summary: 'Delete a cart item',
    description: 'Delete a cart item from the shopping cart.',
  })
  @ApiParam({
    name: 'cartId',
    description: 'Shopping cart identifier',
    example: 'SC-12345',
  })
  @ApiParam({
    name: 'itemId',
    description: 'Cart item identifier',
    example: '01',
  })
  @ApiResponse({
    status: 200,
    description: 'Cart item deleted successfully',
    content: {
      'application/json': {
        example: SHOPPING_CART_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Shopping cart or cart item not found',
  })
  async deleteItem(
    @Param('cartId', IdParamPipe) cartId: string,
    @Param('itemId', IdParamPipe) itemId: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ShoppingCart> {
    this.logger.info('Deleting cart item', {
      cartId,
      itemId,
      tenantId: cxReqContext.getTenantId(),
    });

    const existingDocument = await this.shoppingCartReadService.findOneDocument(
      cxReqContext.getTenantId(),
      cartId,
    );

    this.itemMergeService.deleteItem(existingDocument, itemId);

    // Validate merged cart
    await this.businessValidationService.validate(
      cxReqContext,
      existingDocument,
    );

    const result = await this.shoppingCartUpdateService.update(
      existingDocument,
      cxReqContext,
    );

    this.logger.info('Successfully deleted cart item');
    return result;
  }
}
