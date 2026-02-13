import { Injectable } from '@nestjs/common';

import { AuthContext } from '@commerce/auth';
import {
  ProductInventoryClient,
  ProductOfferingClient,
} from '@commerce/connectX-gateway';
import { CartItem } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { CartPrice } from '../../../shopping-cart/db';
import { getRelatedProductIdsOrResolveFromBillingAccount } from '../../business-validation/validators/reactivate-account/get-related-product-ids-or-from-ba.helper';
import { isReactivateAccountActionOffer } from '../../business-validation/validators/reactivate-account/reactivate-account-action-offer.helper';
import { PiToCartPriceMapper } from '../pricing-mapping/pi-to-cart-price.mapper';

@Injectable()
export class ReactivateAccountPricingService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productOfferingClient: ProductOfferingClient,
    private readonly productInventoryClient: ProductInventoryClient,
    private readonly piToCartPriceMapper: PiToCartPriceMapper,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  async getCartPrices(
    cartItem: CartItem,
    authContext: AuthContext,
  ): Promise<CartPrice[]> {
    const itemProductOffering =
      cartItem.productOffering || cartItem.product?.productOffering;
    if (!itemProductOffering) return [];

    const isReactivateAccount = await isReactivateAccountActionOffer(
      this.productOfferingClient,
      authContext,
      itemProductOffering,
    );
    if (!isReactivateAccount) return [];

    const piIds = await getRelatedProductIdsOrResolveFromBillingAccount(
      cartItem,
      authContext,
      this.productInventoryClient,
    );
    if (piIds.length === 0) return [];

    return this.fetchAndMapToCartPrices(authContext, piIds);
  }

  private async fetchAndMapToCartPrices(
    authContext: AuthContext,
    piIds: string[],
  ): Promise<CartPrice[]> {
    const products = await Promise.all(
      piIds.map((id) =>
        this.productInventoryClient.getProductById(authContext, id),
      ),
    );
    const result: CartPrice[] = [];
    products.forEach((pi, index) => {
      if (!pi) {
        this.logger.warn('PI not found during Reactivate Account pricing', {
          productId: piIds[index],
        });
        return;
      }
      result.push(...this.piToCartPriceMapper.mapPiToCartPrices(pi));
    });
    return result;
  }
}
