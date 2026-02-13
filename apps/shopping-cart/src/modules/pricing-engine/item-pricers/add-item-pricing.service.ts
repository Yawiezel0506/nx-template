import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { AuthContext } from '@commerce/auth';
import {
  ProductOfferingClient,
  ProductOfferingPriceClient,
} from '@commerce/connectX-gateway';
import {
  CartItem,
  Customer,
  EnrichedProductOfferingPrice,
  ProductOffering,
} from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { IItemPricer } from './item-pricer.interface';
import { ShoppingCart } from '../../../shopping-cart/db';
import {
  EvaluatedPop,
  PopEvaluationService,
  PricingEvaluationContext,
} from '../pop-evaluation';
import { PopFilterStrategyFactory } from '../strategies';

/**
 * Pricing service for ADD action items.
 * Handles the complete pricing flow for items being added to cart.
 */
@Injectable()
export class AddItemPricingService implements IItemPricer {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productOfferingClient: ProductOfferingClient,
    private readonly popClient: ProductOfferingPriceClient,
    private readonly popEvaluationService: PopEvaluationService,
    private readonly popFilterStrategyFactory: PopFilterStrategyFactory,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  async price(
    cartItem: CartItem,
    shoppingCart: ShoppingCart,
    customer: Customer | undefined,
    authContext: AuthContext,
  ): Promise<EvaluatedPop[]> {
    this.logger.debug('Pricing ADD item', {
      cartItemId: cartItem.id,
      shoppingCartId: shoppingCart.id,
    });

    // Step 1: Get product offering reference from cart item
    const itemProductOffering =
      cartItem.productOffering || cartItem.product?.productOffering;

    if (!itemProductOffering) {
      this.logger.warn('No product offering reference found for ADD item', {
        cartItemId: cartItem.id,
        shoppingCartId: shoppingCart.id,
      });
      return [];
    }

    const itemProduct = cloneDeep(cartItem.product || {});
    itemProduct.productOffering = itemProductOffering;

    // Step 2: Fetch product offering data
    const itemProductOfferingData: ProductOffering =
      await this.productOfferingClient.getProductOfferingByRef(
        authContext,
        itemProductOffering,
      );

    if (!itemProductOfferingData) {
      this.logger.warn('Product offering not found for ADD item', {
        cartItemId: cartItem.id,
        productOfferingRef: itemProductOffering,
        shoppingCartId: shoppingCart.id,
      });
      return [];
    }

    // Step 3: Fetch all product offering prices
    const itemOfferingPricesRef =
      itemProductOfferingData.productOfferingPrice || [];
    const itemOfferingPrices: EnrichedProductOfferingPrice[] = [];

    await Promise.all(
      itemOfferingPricesRef.map(async (priceRef) => {
        const priceData = (await this.popClient.getProductOfferingPriceByRef(
          authContext,
          priceRef,
          { expand: 'constraint' },
        )) as EnrichedProductOfferingPrice;
        if (priceData) itemOfferingPrices.push(priceData);
      }),
    );

    if (itemOfferingPrices.length === 0) {
      this.logger.debug('No prices found for ADD item', {
        cartItemId: cartItem.id,
      });
      return [];
    }

    // Step 4: Filter relevant POPs using strategy
    const filterStrategy = this.popFilterStrategyFactory.getStrategy(cartItem);
    const itemRelevantPops = filterStrategy.filter(
      cartItem,
      itemOfferingPrices,
      this.logger,
    );

    if (itemRelevantPops.length === 0) {
      this.logger.debug('No relevant prices after filtering for ADD item', {
        cartItemId: cartItem.id,
      });
      return [];
    }

    // Step 5: Evaluate POPs with context
    const itemPricingEvaluationContext: PricingEvaluationContext = {
      shoppingCart,
      customer,
      cartItem,
      product: itemProduct,
      action: cartItem.action,
    };

    const evaluatedPrices: EvaluatedPop[] = [];

    await Promise.all(
      itemRelevantPops.map(async (price) => {
        const evaluatedPrice = await this.popEvaluationService.evaluate(
          price,
          itemPricingEvaluationContext,
          authContext,
        );
        if (evaluatedPrice) evaluatedPrices.push(evaluatedPrice);
      }),
    );

    this.logger.debug('ADD item pricing complete', {
      cartItemId: cartItem.id,
      evaluatedPricesCount: evaluatedPrices.length,
    });

    return evaluatedPrices;
  }
}
