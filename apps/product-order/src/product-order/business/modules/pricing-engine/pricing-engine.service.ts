import { Injectable } from '@nestjs/common';

import { ITEM_ACTION, TaxStatus } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { IPricingEngine } from '@commerce/pricing-engine';
import { CXReqContext } from '@commerce/request';
import { getEnvVariable } from '@commerce/tools';

import { ItemPriceInitializer } from './pricing-mapping/item-price-initializer.service';
import { OrderAlterationProcessorService } from './pricing-totalizing/order-alteration-processor.service';
import { OrderQuantityMultiplierService } from './pricing-totalizing/order-quantity-multiplier.service';
import { OrderTotalizerService } from './pricing-totalizing/order-totalizer.service';
import { TaxCalculatorService } from './tax-calculation';
import { TaxInclusivityIdentifierService } from './tax-inclusivity';
import { OrderPrice, ProductOrder } from '../../../db';

@Injectable()
export class OrderPricingEngineService implements IPricingEngine<ProductOrder> {
  private readonly logger: CommerceLogger;
  private readonly skipTaxCalculation: boolean;

  constructor(
    private readonly orderTotalizerService: OrderTotalizerService,
    private readonly itemPriceInitializer: ItemPriceInitializer,
    private readonly taxInclusivityIdentifier: TaxInclusivityIdentifierService,
    private readonly taxCalculator: TaxCalculatorService,
    private readonly orderQuantityMultiplier: OrderQuantityMultiplierService,
    private readonly orderAlterationProcessor: OrderAlterationProcessorService,
  ) {
    this.logger = createLogger(this.constructor.name);
    this.skipTaxCalculation = getEnvVariable('SKIP_TAX_CALCULATION') === 'true';
  }

  async price(
    productOrder: ProductOrder,
    cxReqContext: CXReqContext,
    taxStatus: TaxStatus = TaxStatus.QUOTE,
  ): Promise<void> {
    if (!productOrder.productOrderItem?.length) {
      return;
    }

    // Phase 0: Delete productPrice for DELETE actions
    productOrder.productOrderItem.forEach((item) => {
      if (item.action === ITEM_ACTION.DELETE && item.product?.productPrice) {
        delete item.product.productPrice;
      }
    });

    // Phase 1: Initialize itemPrice from product.productPrice
    this.itemPriceInitializer.initializeItemPrices(productOrder);

    // Phase 2: Identify tax inclusivity for each itemPrice
    await this.taxInclusivityIdentifier.identify(
      productOrder,
      cxReqContext.getAuthContext(),
    );

    // Phase 3: Apply price alterations to itemPrice
    productOrder.productOrderItem.forEach((item) => {
      if (!item.itemPrice?.length) {
        return;
      }
      item.itemPrice.forEach((orderPrice) => {
        this.orderAlterationProcessor.applyAlterations(orderPrice);
      });
    });

    // Phase 4: Apply quantity multiplier to itemPrice
    productOrder.productOrderItem.forEach((item) => {
      if (!item.itemPrice?.length) {
        return;
      }
      this.orderQuantityMultiplier.applyQuantity(item.itemPrice, item.quantity);
    });

    // Phase 5: Calculate tax for all itemPrices
    if (!this.skipTaxCalculation) {
      await this.taxCalculator.calculateTax(
        productOrder,
        cxReqContext.getAuthContext(),
        taxStatus,
      );
    }

    // Phase 6: Totalize at item level
    const allItemsTotalPrices: OrderPrice[] = [];
    productOrder.productOrderItem.forEach((item) => {
      if (!item.itemPrice?.length) {
        return;
      }
      item.itemTotalPrice = this.orderTotalizerService.totalizeItem(
        item.itemPrice,
      );
      allItemsTotalPrices.push(...item.itemPrice);
    });

    // Phase 7: Totalize at order level
    productOrder.orderTotalPrice =
      this.orderTotalizerService.totalizeOrder(allItemsTotalPrices);
  }
}
