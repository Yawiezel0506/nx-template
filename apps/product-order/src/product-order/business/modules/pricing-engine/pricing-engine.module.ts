import { Module } from '@nestjs/common';

import { PricingEngineModule } from '@commerce/pricing-engine';

import { OrderPricingEngineService } from './pricing-engine.service';
import { ItemPriceInitializer } from './pricing-mapping/item-price-initializer.service';
import { ProductPriceToOrderPriceMapper } from './pricing-mapping/product-price-to-order-price.mapper';
import { OrderAlterationProcessorService } from './pricing-totalizing/order-alteration-processor.service';
import { OrderPriceTypeTotalizer } from './pricing-totalizing/order-price-type-totalizer.service';
import { OrderQuantityMultiplierService } from './pricing-totalizing/order-quantity-multiplier.service';
import { OrderTotalizerService } from './pricing-totalizing/order-totalizer.service';
import { OrderUpfrontTotalizer } from './pricing-totalizing/order-upfront-totalizer.service';
import { TaxCalculationModule } from './tax-calculation';
import { TaxInclusivityModule } from './tax-inclusivity';

@Module({
  providers: [
    OrderPricingEngineService,
    OrderTotalizerService,
    OrderPriceTypeTotalizer,
    OrderUpfrontTotalizer,
    OrderQuantityMultiplierService,
    OrderAlterationProcessorService,
    ItemPriceInitializer,
    ProductPriceToOrderPriceMapper,
  ],
  imports: [PricingEngineModule, TaxInclusivityModule, TaxCalculationModule],
  exports: [OrderPricingEngineService],
})
export class OrderPricingEngineModule {}
