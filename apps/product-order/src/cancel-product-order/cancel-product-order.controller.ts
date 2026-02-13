import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  Res,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { ProductOrderRoles, Roles, RolesGuard } from '@commerce/auth';
import { CancelProductOrder } from '@commerce/dtos';
import {
  FieldsQueryPipe,
  IdParamPipe,
  JoiValidationPipe,
  LimitQueryPipe,
  OffsetQueryPipe,
} from '@commerce/joi';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext, CXReqContextParam } from '@commerce/request';
import {
  ResponseEnrichmentInterceptor,
  setPaginationHeaders,
} from '@commerce/response';
import {
  ApiFieldsQuery,
  ApiPaginatedListResponse,
  ApiPaginationQuery,
  CANCEL_PRODUCT_ORDER_CREATE_EXAMPLE,
  CANCEL_PRODUCT_ORDER_CREATE_MINIMAL_EXAMPLE,
} from '@commerce/swagger';

import { cancelProductOrderCreateJoi } from './cancel-product-order.joi';
import { CancelProductOrderCreateService } from './create/cancel-product-order.create.service';
import { CreateCancelProductOrderDto } from './dto/create-cancel-product-order.dto';
import { CancelProductOrderReadService } from './read/cancel-product-order.read.service';

import type { Response } from 'express';

@ApiTags('Cancel Product Order')
@Controller('commerce/cancelProductOrder')
@UseGuards(RolesGuard)
@UseInterceptors(ResponseEnrichmentInterceptor)
export class CancelProductOrderController {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly cancelProductOrderCreateService: CancelProductOrderCreateService,
    private readonly cancelProductOrderReadService: CancelProductOrderReadService,
  ) {
    this.logger = createLogger(CancelProductOrderController.name);
  }

  @Get()
  @Roles(ProductOrderRoles.VIEWER, ProductOrderRoles.ADMIN)
  @ApiOperation({
    summary: 'List all cancel product orders',
    description:
      'Retrieve a list of cancel product orders with optional field selection and pagination. Returns pagination header X-Result-Count. X-Total-Count header is returned only if present in the request.',
  })
  @ApiPaginationQuery('id,state')
  @ApiPaginatedListResponse(
    CANCEL_PRODUCT_ORDER_CREATE_EXAMPLE,
    'List of cancel product orders retrieved successfully',
  )
  findAll(
    @Res() res: Response,
    @CXReqContextParam() cxReqContext: CXReqContext,
    @Query('limit', LimitQueryPipe) limit: number,
    @Query('fields') fields?: string,
    @Query('offset', OffsetQueryPipe) offset?: number,
  ): void {
    this.logger.info('Listing cancel product orders', {
      fields,
      offset,
      limit,
    });
    const result = this.cancelProductOrderReadService.findAll(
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

    this.logger.info('Successfully listed cancel product orders');
    res.json(result.items);
  }

  @Get(':id')
  @Roles(ProductOrderRoles.VIEWER, ProductOrderRoles.ADMIN)
  @ApiOperation({
    summary: 'Get cancel product order by ID',
    description:
      'Retrieve a specific cancel product order by its ID with optional field selection.',
  })
  @ApiParam({
    name: 'id',
    description: 'Cancel product order identifier',
    example: 'CPO-12345',
  })
  @ApiFieldsQuery('id,state')
  @ApiResponse({
    status: 200,
    description: 'Cancel product order retrieved successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Cancel product order not found',
  })
  findOne(
    @Param('id', IdParamPipe) id: string,
    @Query('fields', FieldsQueryPipe) fields?: string,
  ): CancelProductOrder {
    this.logger.info('Finding cancel product order', { id, fields });
    const result = this.cancelProductOrderReadService.findOne(id, fields);
    this.logger.info('Successfully retrieved cancel product order');
    return result;
  }

  @Post()
  @Roles(ProductOrderRoles.USER, ProductOrderRoles.ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a cancel product order',
    description: 'Create a new cancel product order request.',
  })
  @ApiBody({
    description: 'Cancel product order creation data',
    examples: {
      'Full Example': {
        summary: 'Cancel Product Order Request',
        description:
          'A comprehensive example of creating a cancel product order request',
        value: CANCEL_PRODUCT_ORDER_CREATE_EXAMPLE,
      },
      'Minimal Example': {
        summary: 'Minimal Cancel Request',
        description: 'A minimal example with only required fields',
        value: CANCEL_PRODUCT_ORDER_CREATE_MINIMAL_EXAMPLE,
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Cancel product order created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request data',
  })
  async create(
    @Body(new JoiValidationPipe(cancelProductOrderCreateJoi))
    dto: CreateCancelProductOrderDto,
  ): Promise<CancelProductOrder> {
    this.logger.info('Creating cancel product order', {
      productOrderId: dto.productOrder?.id,
    });
    const result = await this.cancelProductOrderCreateService.create(dto);
    this.logger.info('Successfully created cancel product order');
    return result;
  }
}
