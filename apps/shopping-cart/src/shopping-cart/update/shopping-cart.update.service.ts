import { ConflictException, Injectable } from '@nestjs/common';

import { Error as MongooseError } from 'mongoose';

import type { ShoppingCart as ShoppingCartDto } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import { isDefined, PerformanceUtil } from '@commerce/tools';

import { ShoppingCartMapper } from '../contract/response';
import { ShoppingCart } from '../shopping-cart';

import type { ShoppingCartDocument } from '../db';

@Injectable()
export class ShoppingCartUpdateService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly shoppingCart: ShoppingCart,
    private readonly shoppingCartMapper: ShoppingCartMapper,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  async update(
    existingDoc: ShoppingCartDocument,
    cxReqContext: CXReqContext,
  ): Promise<ShoppingCartDto> {
    const channelId = cxReqContext.requireChannelId();

    existingDoc._channelId = channelId;

    await this.shoppingCart.process(cxReqContext, existingDoc);

    const saveStartTime = PerformanceUtil.mark();
    try {
      await existingDoc.save();
      if (isDefined(existingDoc.__v)) {
        cxReqContext.setVersion(existingDoc.__v);
      }
    } catch (error) {
      const saveTime = PerformanceUtil.msFrom(saveStartTime);
      if (error instanceof MongooseError.VersionError) {
        this.logger.warn('Shopping cart version conflict', {
          cartId: existingDoc.id,
          saveTimeMs: saveTime,
        });
        throw new ConflictException(
          `Shopping cart ${existingDoc.id} has been modified by another operation. The x-version header from the GET response should be included in the PATCH request.`,
        );
      }

      this.logger.error('Failed to update shopping cart in database', {
        cartId: existingDoc.id,
        saveTimeMs: saveTime,
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }

    const saveTime = PerformanceUtil.msFrom(saveStartTime);

    this.logger.debug('Shopping cart updated successfully', {
      updateTimeMs: saveTime,
      cartId: existingDoc.id,
    });

    return this.shoppingCartMapper.toDTO(existingDoc);
  }
}
