import {
  Body,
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

import { Roles, RolesGuard, ShoppingCartRoles } from '@commerce/auth';
import { ShoppingCart } from '@commerce/dtos';
import {
  FieldsQueryPipe,
  IdParamPipe,
  JoiValidationPipe,
  LimitQueryPipe,
  OffsetQueryPipe,
} from '@commerce/joi';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  PatchMergeService,
  SelectiveValidatedUpdateBody,
  validateAndSetVersion,
} from '@commerce/patch';
import { CXReqContext, CXReqContextParam } from '@commerce/request';
import {
  ResponseEnrichmentInterceptor,
  setPaginationHeaders,
} from '@commerce/response';
import {
  ApiFieldsQuery,
  ApiPaginatedListResponse,
  ApiPaginationQuery,
  SHOPPING_CART_CREATE_EXAMPLE,
  SHOPPING_CART_CREATE_MINIMAL_EXAMPLE,
  SHOPPING_CART_FULL_EXAMPLE,
  SHOPPING_CART_UPDATE_ADD_ITEM_EXAMPLE,
  SHOPPING_CART_UPDATE_EXAMPLE,
} from '@commerce/swagger';
import { requireEnvVariable } from '@commerce/tools';
import { BusinessValidationService } from '@commerce/validators';

import {
  shoppingCartCreateJoi,
  shoppingCartUpdateJoi,
} from './contract/request';
import { ShoppingCartCreateService } from './create/shopping-cart.create.service';
import { ShoppingCart as ShoppingCartDomain } from './db';
import { ShoppingCartDeleteService } from './delete/shopping-cart.delete.service';
import { CreateShoppingCartDto } from './dto/create-shopping-cart.dto';
import { UpdateShoppingCartDto } from './dto/update-shopping-cart.dto';
import { ShoppingCartReadService } from './read/shopping-cart.read.service';
import { ShoppingCartUpdateService } from './update/shopping-cart.update.service';
import { generateCartValidity } from './utils/cart-validity.util';

import type { Response } from 'express';

@ApiTags('Shopping Cart')
@Controller('commerce/shoppingCart')
@UseGuards(RolesGuard)
@UseInterceptors(ResponseEnrichmentInterceptor)
export class ShoppingCartController {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly shoppingCartCreateService: ShoppingCartCreateService,
    private readonly shoppingCartReadService: ShoppingCartReadService,
    private readonly shoppingCartUpdateService: ShoppingCartUpdateService,
    private readonly shoppingCartRemoveService: ShoppingCartDeleteService,
    private readonly businessValidationService: BusinessValidationService,
  ) {
    this.logger = createLogger(ShoppingCartController.name);
  }

  @Get()
  @Roles(ShoppingCartRoles.VIEW, ShoppingCartRoles.OPERATIONS)
  @ApiOperation({
    summary: 'List all shopping carts',
    description:
      'Retrieve a list of shopping carts with optional field selection and pagination. Returns pagination header X-Result-Count. X-Total-Count header is returned only if present in the request.',
  })
  @ApiPaginationQuery('id,name,description')
  @ApiPaginatedListResponse(
    SHOPPING_CART_FULL_EXAMPLE,
    'List of shopping carts retrieved successfully',
  )
  async findAll(
    @Res() res: Response,
    @CXReqContextParam() cxReqContext: CXReqContext,
    @Query('limit', LimitQueryPipe) limit: number,
    @Query('fields') fields?: string,
    @Query('offset', OffsetQueryPipe) offset?: number,
  ): Promise<void> {
    this.logger.info('Listing shopping carts', {
      fields,
      offset,
      limit,
      tenantId: cxReqContext.getTenantId(),
      callerType: cxReqContext.getCallerType(),
      method: cxReqContext.getMethod(),
    });
    const result = await this.shoppingCartReadService.findAll(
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

    this.logger.info('Successfully listed shopping carts');
    res.json(result.items);
  }

  @Get(':id')
  @Roles(ShoppingCartRoles.VIEW, ShoppingCartRoles.OPERATIONS)
  @ApiOperation({
    summary: 'Get shopping cart by ID',
    description:
      'Retrieve a specific shopping cart by its ID with optional field selection.',
  })
  @ApiParam({
    name: 'id',
    description: 'Shopping cart identifier',
    example: 'SC-12345',
  })
  @ApiFieldsQuery('id,name,description')
  @ApiResponse({
    status: 200,
    description: 'Shopping cart retrieved successfully',
    content: {
      'application/json': {
        example: SHOPPING_CART_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Shopping cart not found',
  })
  async findOne(
    @Param('id', IdParamPipe) id: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
    @Query('fields', FieldsQueryPipe) fields?: string,
  ): Promise<ShoppingCart> {
    this.logger.info('Finding shopping cart by id', {
      id,
      fields,
      tenantId: cxReqContext.getTenantId(),
      callerType: cxReqContext.getCallerType(),
    });
    const result = await this.shoppingCartReadService.findOne(
      cxReqContext.getTenantId(),
      id,
      fields,
      cxReqContext,
    );
    this.logger.info('Successfully retrieved shopping cart');
    // findOne uses .lean() so result is already a plain object
    return result as ShoppingCart;
  }

  @Post()
  @Roles(ShoppingCartRoles.OPERATIONS)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new shopping cart',
    description: 'Create a new shopping cart with the provided details.',
  })
  @ApiBody({
    description: 'Shopping cart creation data',
    examples: {
      'Full Example': {
        summary: 'Complete Shopping Cart Creation',
        description:
          'A comprehensive example of creating a shopping cart with all fields',
        value: SHOPPING_CART_CREATE_EXAMPLE,
      },
      'Minimal Example': {
        summary: 'Minimal Shopping Cart',
        description: 'A minimal example with only basic fields',
        value: SHOPPING_CART_CREATE_MINIMAL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Shopping cart created successfully',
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
  async create(
    @Body(new JoiValidationPipe(shoppingCartCreateJoi))
    dto: CreateShoppingCartDto & { id: string },
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<ShoppingCart> {
    this.logger.info('Creating shopping cart', {
      tenantId: cxReqContext.getTenantId(),
      callerType: cxReqContext.getCallerType(),
      principalId: cxReqContext.getUserId(),
    });

    const env = requireEnvVariable('ENV');
    const validFor = generateCartValidity(env);
    const channelId = cxReqContext.requireChannelId();

    const shoppingCart: ShoppingCartDomain = {
      ...dto,
      _channelId: channelId,
      validFor,
      _expiresAt: new Date(validFor.endDateTime),
    };

    // Validate first
    await this.businessValidationService.validate(cxReqContext, shoppingCart);

    const result = await this.shoppingCartCreateService.create(
      cxReqContext.getTenantId(),
      shoppingCart,
      cxReqContext,
    );

    this.logger.info('Successfully created shopping cart');
    return result;
  }

  @Patch(':id')
  @Roles(ShoppingCartRoles.OPERATIONS)
  @ApiOperation({
    summary: 'Update a shopping cart',
    description:
      'Partially update an existing shopping cart. Supports both JSON Merge Patch (application/json) and JSON Patch (application/json-patch+json) formats.',
  })
  @ApiParam({
    name: 'id',
    description: 'Shopping cart identifier',
    example: 'SC-12345',
  })
  @ApiBody({
    description: 'Shopping cart update data',
    examples: {
      'JSON Merge Patch': {
        summary: 'JSON Merge Patch',
        description: 'Standard JSON partial update',
        value: SHOPPING_CART_UPDATE_EXAMPLE,
      },
      'Add Item': {
        summary: 'Add Item to Cart',
        description: 'Example of adding an item to the cart',
        value: SHOPPING_CART_UPDATE_ADD_ITEM_EXAMPLE,
      },
      'JSON Patch': {
        summary: 'JSON Patch',
        description: 'RFC 6902 JSON Patch format',
        value: [
          { op: 'replace', path: '/description', value: 'Updated cart' },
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
    description: 'Shopping cart updated successfully',
    content: {
      'application/json': {
        example: SHOPPING_CART_FULL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Shopping cart not found',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request data',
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
  async update(
    @Param('id', IdParamPipe) id: string,
    @CXReqContextParam() cxReqContext: CXReqContext,
    @SelectiveValidatedUpdateBody(shoppingCartUpdateJoi)
    updatePayload: UpdateShoppingCartDto | fastJsonPatch.Operation[],
  ): Promise<ShoppingCart> {
    this.logger.info('Updating shopping cart', {
      id,
      tenantId: cxReqContext.getTenantId(),
      callerType: cxReqContext.getCallerType(),
    });

    const existingDocument = await this.shoppingCartReadService.findOneDocument(
      cxReqContext.getTenantId(),
      id,
    );

    const clientVersion = cxReqContext.requireVersion();
    validateAndSetVersion(existingDocument, clientVersion, id, 'Shopping cart');

    PatchMergeService.mergeDocument(
      existingDocument,
      updatePayload,
      cxReqContext.getContentType(),
    );

    // Validate merged cart
    await this.businessValidationService.validate(
      cxReqContext,
      existingDocument,
    );

    const result = await this.shoppingCartUpdateService.update(
      existingDocument,
      cxReqContext,
    );

    this.logger.info('Successfully updated shopping cart');
    return result;
  }

  @Delete(':id')
  @Roles(ShoppingCartRoles.DELETE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete a shopping cart',
    description: 'Delete a shopping cart by its ID.',
  })
  @ApiParam({
    name: 'id',
    description: 'Shopping cart identifier',
    example: 'SC-12345',
  })
  @ApiResponse({
    status: 204,
    description: 'Shopping cart deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Shopping cart not found',
  })
  async remove(
    @Param('id', IdParamPipe) _id: string,
    @CXReqContextParam() _cxReqContext: CXReqContext,
  ): Promise<void> {
    await this.shoppingCartRemoveService.remove();
  }
}
