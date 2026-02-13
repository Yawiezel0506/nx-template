import { Injectable, NotFoundException } from '@nestjs/common';

import { FlattenMaps } from 'mongoose';

import { ShoppingCart } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import { isDefined, PerformanceUtil } from '@commerce/tools';

import { ShoppingCartMapper } from '../contract/response';
import {
  ShoppingCartDocument,
  ShoppingCartDocumentPOJO,
  ShoppingCartModelManager,
} from '../db';

// import { ShoppingCartDbDocToShoppingCartDtoMapper } from '../mappers/shopping-cart-db-doc-to-shopping-cart-dto.mapper';

@Injectable()
export class ShoppingCartReadService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly shoppingCartModelManager: ShoppingCartModelManager,
    private readonly shoppingCartMapper: ShoppingCartMapper,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  async findAll(
    tenantId: string,
    limit: number,
    fields?: string,
    offset?: number,
    includeTotalCount = false,
  ): Promise<{ items: ShoppingCart[]; totalCount?: number }> {
    const ShoppingCartModel =
      await this.shoppingCartModelManager.getShoppingCartModel(tenantId);

    const query = ShoppingCartModel.find();

    if (fields) {
      const fieldsString = fields.split(',').join(' ');
      query.select(fieldsString);
    }

    if (offset && offset > 0) {
      query.skip(offset);
    }

    if (limit && limit > 0) {
      query.limit(limit);
    }

    const startTime = PerformanceUtil.mark();
    try {
      const [carts, totalCount] = await Promise.all([
        query.lean<FlattenMaps<ShoppingCartDocumentPOJO>[]>().exec(),
        includeTotalCount ? ShoppingCartModel.countDocuments().exec() : null,
      ]);
      const queryTime = PerformanceUtil.msFrom(startTime);

      const dtoCarts = this.shoppingCartMapper.toDTOs(carts);

      this.logger.debug(
        `Shopping carts retrieved from database for tenant: ${tenantId}`,
        {
          queryTimeMs: queryTime,
          count: dtoCarts.length,
          offset,
          limit,
          ...(includeTotalCount && { totalCount }),
        },
      );

      this.logger.silly('Database response for shopping carts', {
        tenantId,
        count: dtoCarts.length,
        response: dtoCarts,
      });

      return {
        items: dtoCarts,
        ...(includeTotalCount && totalCount !== null && { totalCount }),
      };
    } catch (error) {
      const queryTime = PerformanceUtil.msFrom(startTime);
      this.logger.error('Failed to find all shopping carts in database', {
        tenantId,
        queryTimeMs: queryTime,
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  }

  async findOne(
    tenantId: string,
    id: string,
    fields: string | undefined,
    cxReqContext: CXReqContext,
  ): Promise<ShoppingCart> {
    const ShoppingCartModel =
      await this.shoppingCartModelManager.getShoppingCartModel(tenantId);
    const query = ShoppingCartModel.findOne({ id });

    if (fields) {
      const fieldsString = fields.split(',').join(' ');
      query.select(fieldsString);
    }

    const startTime = PerformanceUtil.mark();
    try {
      const cart = await query
        .lean<FlattenMaps<ShoppingCartDocumentPOJO>>()
        .exec();
      const queryTime = PerformanceUtil.msFrom(startTime);

      if (!cart) {
        this.logger.warn('Shopping cart not found', {
          tenantId,
          cartId: id,
          queryTimeMs: queryTime,
        });
        throw new NotFoundException(`Shopping cart ${id} was not found`);
      }

      if (isDefined(cart.__v)) {
        cxReqContext.setVersion(cart.__v);
      }

      const dtoCart = this.shoppingCartMapper.toDTO(cart);

      this.logger.debug(
        `Shopping cart retrieved from database for tenant: ${tenantId}`,
        { queryTimeMs: queryTime, cartId: id },
      );

      this.logger.silly('Database response for shopping cart', {
        tenantId,
        cartId: id,
        response: dtoCart,
      });

      return dtoCart;
    } catch (error) {
      const queryTime = PerformanceUtil.msFrom(startTime);
      if (error instanceof NotFoundException) {
        throw error;
      }

      this.logger.error('Failed to find shopping cart in database', {
        tenantId,
        cartId: id,
        queryTimeMs: queryTime,
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  }

  async findOneDocument(
    tenantId: string,
    id: string,
  ): Promise<ShoppingCartDocument> {
    const ShoppingCartModel =
      await this.shoppingCartModelManager.getShoppingCartModel(tenantId);

    const startTime = PerformanceUtil.mark();
    try {
      const cartDoc = await ShoppingCartModel.findOne({ id }).exec();
      const queryTime = PerformanceUtil.msFrom(startTime);

      if (!cartDoc) {
        this.logger.warn('Shopping cart document not found', {
          tenantId,
          cartId: id,
          queryTimeMs: queryTime,
        });
        throw new NotFoundException(`Shopping cart ${id} was not found`);
      }

      this.logger.debug(
        `Shopping cart document retrieved from database for tenant: ${tenantId}`,
        { queryTimeMs: queryTime, cartId: id },
      );

      return cartDoc;
    } catch (error) {
      const queryTime = PerformanceUtil.msFrom(startTime);
      if (error instanceof NotFoundException) {
        throw error;
      }

      this.logger.error('Failed to find shopping cart document in database', {
        tenantId,
        cartId: id,
        queryTimeMs: queryTime,
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  }
}
