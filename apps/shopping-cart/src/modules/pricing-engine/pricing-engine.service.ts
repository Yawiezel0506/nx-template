import { Injectable } from '@nestjs/common';

import { CartItem, Customer, ITEM_ACTION } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { IPricingEngine } from '@commerce/pricing-engine';
import { CXReqContext } from '@commerce/request';

import { ItemPricerFactory } from './item-pricers';
import { OutputCharacteristicService } from './output-characteristics';
import { EvaluatedPop } from './pop-evaluation';
import { CartPriceToProductPriceMapper } from './pricing-mapping/cart-price-to-product-price.mapper';
import { PopToCartPriceMapper } from './pricing-mapping/pop-to-cart-price.mapper';
import { ProductPriceToItemPriceMapper } from './pricing-mapping/product-price-to-item-price.mapper';
import { CartAlterationProcessorService } from './pricing-totalizing/cart-alteration-processor.service';
import { CartQuantityMultiplierService } from './pricing-totalizing/cart-quantity-multiplier.service';
import { CartTotalizerService } from './pricing-totalizing/cart-totalizer.service';
import { ReactivateAccountPricingService } from './reactivate-pricer';
import { ShoppingCart, CartPrice } from '../../shopping-cart/db';
import { RelatedPartyContextService } from '../context/related-party/related-party-context.service';

@Injectable()
export class CartPricingEngineService implements IPricingEngine<ShoppingCart> {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly itemPricerFactory: ItemPricerFactory,
    private readonly reactivateAccountPricingService: ReactivateAccountPricingService,
    private readonly popToCartPriceMapper: PopToCartPriceMapper,
    private readonly relatedPartyContextService: RelatedPartyContextService,
    private readonly cartTotalizerService: CartTotalizerService,
    private readonly cartPriceToProductPriceMapper: CartPriceToProductPriceMapper,
    private readonly productPriceToItemPriceMapper: ProductPriceToItemPriceMapper,
    private readonly outputCharacteristicService: OutputCharacteristicService,
    private readonly cartQuantityMultiplier: CartQuantityMultiplierService,
    private readonly cartAlterationProcessor: CartAlterationProcessorService,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  async price(
    shoppingCart: ShoppingCart,
    cxReqContext: CXReqContext,
  ): Promise<void> {
    if (!shoppingCart.cartItem || shoppingCart.cartItem.length === 0) return;

    const customer = await this.relatedPartyContextService.getCustomer(
      shoppingCart.relatedParty || [],
      cxReqContext.getAuthContext(),
    );

    const itemEvaluatedPricesMap = new Map<string, EvaluatedPop[]>();
    const reactivateCartPricesMap = new Map<string, CartPrice[]>();

    await Promise.all(
      (shoppingCart.cartItem || []).map(async (item) => {
        //TODO: this stage needs only for reactivation account process
        const reactivateCartPrices =
          await this.reactivateAccountPricingService.getCartPrices(
            item,
            cxReqContext.getAuthContext(),
          );
        reactivateCartPricesMap.set(item.id, reactivateCartPrices);

        const itemEvaluatedPops = await this.priceItem(
          item,
          shoppingCart,
          customer,
          cxReqContext,
        );
        itemEvaluatedPricesMap.set(item.id!, itemEvaluatedPops);
      }),
    );

    const allItemsTotalPrices: CartPrice[] = [];
    // Map evaluated POPs to Cart Prices and assign to cart items
    const cartItems = shoppingCart.cartItem?.map((item) => {
      const evaluatedPops = itemEvaluatedPricesMap.get(item.id!) || [];
      const prices = evaluatedPops.map((ep) => ep.pop);
      let cartPrices = this.popToCartPriceMapper.mapMany(prices);
      item.product = item.product || {};

      if (
        item.action === ITEM_ACTION.ADD ||
        item.action === ITEM_ACTION.MODIFY
      ) {
        //TODO: this stage needs only for reactivation account process
        if (reactivateCartPricesMap.has(item.id)) {
          cartPrices = [
            ...cartPrices,
            ...reactivateCartPricesMap.get(item.id)!,
          ];
        }
        item.product.productPrice =
          this.cartPriceToProductPriceMapper.mapMany(cartPrices);

        const outputCharacteristics = evaluatedPops.flatMap(
          (ep) => ep.outputCharacteristic || [],
        );
        if (outputCharacteristics.length > 0) {
          item.product.productCharacteristic =
            this.outputCharacteristicService.mergeCharacteristics(
              outputCharacteristics,
              item.product.productCharacteristic,
            );
        }
      } else if (item.action === ITEM_ACTION.DELETE) {
        delete item.product.productPrice;
      }
      // Step 2: Copy cartPrices to itemPrice (deep copy)
      item.itemPrice = this.productPriceToItemPriceMapper.mapMany(cartPrices);

      // Step 3: Apply alterations to itemPrice (mutates in place)
      if (item.itemPrice) {
        item.itemPrice.forEach((price) => {
          this.cartAlterationProcessor.applyAlterations(price);
        });
      }

      // Step 4: Apply quantity to itemPrice (mutates in place)
      if (item.itemPrice) {
        this.cartQuantityMultiplier.applyQuantity(
          item.itemPrice,
          item.quantity,
        );
      }

      // Step 5: Totalize using itemPrice directly
      if (item.itemPrice) {
        item.itemTotalPrice = this.cartTotalizerService.totalizeItem(
          item.itemPrice,
        );
        allItemsTotalPrices.push(...item.itemPrice);
      }

      return item;
    });

    const cartTotalPrice =
      this.cartTotalizerService.totalizeCart(allItemsTotalPrices);

    shoppingCart.cartItem = cartItems;
    shoppingCart.cartTotalPrice = cartTotalPrice;
  }

  private async priceItem(
    cartItem: CartItem,
    shoppingCart: ShoppingCart,
    customer: Customer | undefined,
    cxReqContext: CXReqContext,
  ): Promise<EvaluatedPop[]> {
    const pricer = this.itemPricerFactory.getPricer(cartItem);

    if (!pricer) {
      this.logger.debug('Pricing is not relevant for cart item', {
        cartItemId: cartItem.id,
        action: cartItem.action,
      });
      return [];
    }

    // Delegate pricing to the specialized service
    return pricer.price(
      cartItem,
      shoppingCart,
      customer,
      cxReqContext.getAuthContext(),
    );
  }
}
