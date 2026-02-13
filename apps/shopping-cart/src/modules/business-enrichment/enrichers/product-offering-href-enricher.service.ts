import { Injectable, InternalServerErrorException } from '@nestjs/common';

import { ProductOfferingClient } from '@commerce/connectX-gateway';
import { ITEM_ACTION } from '@commerce/dtos';
import { IRequestPayloadEnricher } from '@commerce/enrichers';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';

import { CartItem, ShoppingCart } from '../../../shopping-cart/db';

@Injectable()
export class ProductOfferingHrefEnricherService implements IRequestPayloadEnricher<ShoppingCart> {
  private readonly logger: CommerceLogger;
  constructor(private readonly productOfferingClient: ProductOfferingClient) {
    this.logger = createLogger(ProductOfferingHrefEnricherService.name);
  }

  async enrich(
    requestContext: CXReqContext,
    shoppingCart: ShoppingCart,
  ): Promise<void> {
    if (!shoppingCart.cartItem || shoppingCart.cartItem.length === 0) return;

    await Promise.all(
      shoppingCart.cartItem.map((item) =>
        this.enrichItemProductOfferingHref(requestContext, item),
      ),
    );
  }

  private async enrichItemProductOfferingHref(
    requestContext: CXReqContext,
    item: CartItem,
  ): Promise<void> {
    if (item.action !== ITEM_ACTION.ADD) return;

    const itemProductOffering =
      item.productOffering || item.product?.productOffering;
    if (!itemProductOffering || !itemProductOffering.id) return;

    // Skip if href already exists
    if (itemProductOffering.href) return;
    try {
      const productOfferingData =
        await this.productOfferingClient.getProductOfferingByRef(
          requestContext.getAuthContext(),
          itemProductOffering,
        );
      itemProductOffering.href = productOfferingData.href;
    } catch (error: unknown) {
      this.logger.error(
        `Failed to fetch product offering with id '${itemProductOffering.id}' to enrich href.`,
        { error },
      );
      throw new InternalServerErrorException(
        `Failed to fetch product offering with id '${itemProductOffering.id}'`,
      );
    }
  }
}
