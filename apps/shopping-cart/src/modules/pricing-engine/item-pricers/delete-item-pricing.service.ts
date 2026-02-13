import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { AuthContext } from '@commerce/auth';
import {
  ProductInventoryClient,
  ProductOfferingClient,
  ProductOfferingPriceClient,
} from '@commerce/connectX-gateway';
import {
  CartItem,
  Customer,
  EnrichedProductOfferingPrice,
  ProductOffering,
  ProductRefOrValue,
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
 * Pricing service for DELETE action items.
 * Handles the complete pricing flow for items being removed from cart,
 * including early termination fees and other deletion-related charges.
 */
@Injectable()
export class DeleteItemPricingService implements IItemPricer {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productInventoryClient: ProductInventoryClient,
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
    this.logger.debug('Pricing DELETE item', {
      cartItemId: cartItem.id,
      productId: cartItem.product?.id,
      shoppingCartId: shoppingCart.id,
    });

    const productId = cartItem.product?.id;
    if (!productId) {
      this.logger.warn('No product ID found in DELETE item', {
        cartItemId: cartItem.id,
        shoppingCartId: shoppingCart.id,
      });
      return [];
    }

    // Step 1: Fetch the full product from inventory
    const fetchedProduct = await this.productInventoryClient.getProductById(
      authContext,
      productId,
    );

    if (!fetchedProduct) {
      this.logger.warn('Product not found for DELETE item', {
        cartItemId: cartItem.id,
        productId,
        shoppingCartId: shoppingCart.id,
      });
      return [];
    }

    const itemProductOffering = fetchedProduct.productOffering;

    if (!itemProductOffering) {
      this.logger.warn(
        'No product offering in fetched product for DELETE item',
        {
          cartItemId: cartItem.id,
          productId,
          shoppingCartId: shoppingCart.id,
        },
      );
      return [];
    }

    // Use the fetched product (not cartItem.product)
    // Cast to ProductRefOrValue since Product from inventory has compatible structure
    // but different type definitions for place.role (optional vs required)
    // The POP evaluation doesn't use place property, so this is safe
    const itemProduct = cloneDeep(
      fetchedProduct,
    ) as unknown as ProductRefOrValue;

    // Step 2: Fetch product offering data
    const itemProductOfferingData: ProductOffering =
      await this.productOfferingClient.getProductOfferingByRef(
        authContext,
        itemProductOffering,
      );

    if (!itemProductOfferingData) {
      this.logger.warn('Product offering not found for DELETE item', {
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
      this.logger.debug('No prices found for DELETE item', {
        cartItemId: cartItem.id,
      });
      return [];
    }

    // Step 4: Filter relevant POPs (DELETE strategy filters for early termination)
    const filterStrategy = this.popFilterStrategyFactory.getStrategy(cartItem);
    const itemRelevantPops = filterStrategy.filter(
      cartItem,
      itemOfferingPrices,
      this.logger,
    );

    if (itemRelevantPops.length === 0) {
      this.logger.debug(
        'No relevant prices after filtering for DELETE item (no early termination fees)',
        {
          cartItemId: cartItem.id,
        },
      );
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

    this.logger.debug('DELETE item pricing complete', {
      cartItemId: cartItem.id,
      evaluatedPricesCount: evaluatedPrices.length,
    });

    return evaluatedPrices;
  }
}
